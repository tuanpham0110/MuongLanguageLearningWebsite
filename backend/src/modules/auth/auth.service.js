import crypto from 'node:crypto';
import bcrypt from 'bcryptjs';
import { prisma } from '../../lib/prisma.js';
import { env } from '../../config/env.js';
import { badRequest, forbidden, tooMany, unauthorized, unavailable } from '../../lib/errors.js';
import { credentialVersion, signAccess, signReset, signVerification, verifyToken } from '../../lib/jwt.js';
import { sendOtpMail } from '../../lib/mailer.js';
import { logger } from '../../lib/logger.js';
import { verifyGoogleIdToken } from '../../lib/google.js';
import { verifyMicrosoftIdToken } from '../../lib/microsoft.js';
import { isRetiredDemo } from './retiredDemo.js';

const publicUser = (u) => ({ id: u.id, name: u.name, email: u.email, role: u.role });
const normEmail = (e) => e.trim().toLowerCase();
const session = (user, remember = false) => ({ token: signAccess(user, remember), user: publicUser(user) });
const hashPassword = (password) => bcrypt.hash(password, 10);

function assertPersonalAccount(email) {
    if (isRetiredDemo(email)) {
        throw forbidden('Tài khoản dùng thử đã ngừng hoạt động. Vui lòng dùng tài khoản riêng.', { code: 'demo-retired' });
    }
}

/* ───────────── OTP ───────────── */
const hashCode = (email, purpose, code, user) => crypto.createHmac('sha256', env.JWT_SECRET)
    .update(JSON.stringify([email, purpose, code, credentialVersion(user)])).digest('hex');
const verificationExpired = () => badRequest('Phiên xác thực đăng ký không còn hợp lệ. Vui lòng đăng ký lại hoặc đăng nhập bằng mật khẩu đã chọn.', { code: 'verification-expired' });

function assertVerification(token, user, email) {
    let payload;
    try { payload = verifyToken(token, 'verify'); } catch { throw verificationExpired(); }
    if (!user || user.verified || payload.sub !== email || payload.uid !== user.id || payload.ver !== credentialVersion(user)) throw verificationExpired();
}

function otpTransaction(email, work) {
    return prisma.$transaction(async (tx) => {
        // Serialize issuance, consumption and credential changes for this identity.
        await tx.$queryRaw`SELECT "id" FROM "User" WHERE "email" = ${email} FOR UPDATE`;
        return work(tx);
    });
}

async function issueOtp(email, purpose) {
    assertMailAvailable();
    const code = await otpTransaction(email, async (tx) => {
        const user = await tx.user.findUnique({ where: { email } });
        if (!user || (purpose === 'verify' ? user.verified : !user.verified)) throw verificationExpired();
        const latest = await tx.otpCode.findFirst({ where: { email, purpose }, orderBy: { createdAt: 'desc' } });
        if (latest && Date.now() - latest.createdAt.getTime() < env.OTP_RESEND_SECONDS * 1000) {
            const wait = Math.ceil((env.OTP_RESEND_SECONDS * 1000 - (Date.now() - latest.createdAt.getTime())) / 1000);
            throw tooMany(`Vui lòng đợi ${wait} giây trước khi gửi lại mã.`, { code: 'otp-cooldown' });
        }
        const code = String(crypto.randomInt(0, 1_000_000)).padStart(6, '0');
        await tx.otpCode.updateMany({ where: { email, purpose, consumedAt: null }, data: { consumedAt: new Date() } });
        await tx.otpCode.create({
            data: { email, purpose, codeHash: hashCode(email, purpose, code, user), expiresAt: new Date(Date.now() + env.OTP_TTL_MINUTES * 60_000) },
        });
        return code;
    });
    try {
        await sendOtpMail(email, code, purpose);
    } catch (e) {
        logger.error('Send OTP mail failed:', e.code ?? e.name);
        throw unavailable('Không gửi được email xác thực. Vui lòng thử lại sau.', { code: 'mail-failed' });
    }
}

/** Sends a code unless one was sent moments ago (the learner can still use that one). */
const issueOtpQuietly = (email, purpose) =>
    issueOtp(email, purpose).catch((e) => {
        if (e.code !== 'otp-cooldown') throw e;
    });

async function consumeOtp(email, purpose, code, verificationToken) {
    const result = await otpTransaction(email, async (tx) => {
        const user = await tx.user.findUnique({ where: { email } });
        if (purpose === 'verify') assertVerification(verificationToken, user, email);
        if (!user || (purpose === 'reset' && !user.verified)) throw badRequest('Mã xác thực đã hết hạn. Vui lòng gửi lại mã mới.', { field: 'code', code: 'otp-expired' });
        const otp = await tx.otpCode.findFirst({ where: { email, purpose, consumedAt: null }, orderBy: { createdAt: 'desc' } });
        if (!otp || otp.expiresAt < new Date()) throw badRequest('Mã xác thực đã hết hạn. Vui lòng gửi lại mã mới.', { field: 'code', code: 'otp-expired' });
        if (otp.attempts >= env.OTP_MAX_ATTEMPTS) throw tooMany('Bạn đã nhập sai quá nhiều lần. Vui lòng gửi lại mã mới.', { field: 'code', code: 'otp-locked' });
        const expected = hashCode(email, purpose, code, user);
        const ok = otp.codeHash.length === expected.length && crypto.timingSafeEqual(Buffer.from(otp.codeHash), Buffer.from(expected));
        if (!ok) {
            await tx.otpCode.updateMany({ where: { id: otp.id, consumedAt: null, attempts: { lt: env.OTP_MAX_ATTEMPTS } }, data: { attempts: { increment: 1 } } });
            // Return the error so the failed-attempt increment commits rather than being rolled back.
            return { error: badRequest('Mã xác thực không đúng hoặc đăng ký đã thay đổi. Vui lòng gửi lại mã mới.', { field: 'code', code: 'otp-wrong' }) };
        }
        const consumed = await tx.otpCode.updateMany({
            where: { id: otp.id, consumedAt: null, expiresAt: { gt: new Date() }, attempts: { lt: env.OTP_MAX_ATTEMPTS } },
            data: { consumedAt: new Date() },
        });
        if (!consumed.count) throw badRequest('Mã xác thực đã hết hạn. Vui lòng gửi lại mã mới.', { field: 'code', code: 'otp-expired' });
        if (purpose === 'verify') {
            const confirmed = await tx.user.updateMany({
                where: { id: user.id, verified: false, passwordHash: user.passwordHash, passwordChangedAt: user.passwordChangedAt },
                data: { verified: true },
            });
            if (!confirmed.count) throw verificationExpired();
        }
        return { user: purpose === 'verify' ? { ...user, verified: true } : user };
    });
    if (result.error) throw result.error;
    return result.user;
}

/* ───────────── Public API ───────────── */
function assertMailAvailable() {
    if (env.isProd && !env.mailEnabled) throw unavailable('Máy chủ chưa bật gửi email xác thực. Vui lòng thử lại sau hoặc đăng nhập bằng tài khoản Google/Microsoft.', { code: 'mail-disabled' });
}

export const authService = {
    /** Creates a pending account; only its email owner can confirm the chosen credentials. */
    async register({ name, email, password }) {
        email = normEmail(email);
        assertPersonalAccount(email);
        assertMailAvailable();
        const existing = await prisma.user.findUnique({ where: { email } });
        if (existing?.verified) throw badRequest('Email này đã được đăng ký.', { field: 'email', code: 'email-taken' });
        const data = { name: name.trim(), passwordHash: await hashPassword(password), passwordSet: true, verified: false };
        // A pending registration can be replaced only while it is still the one we read.
        // In particular, a slow bcrypt call must not overwrite a concurrent Google/email verification.
        let user;
        if (existing) {
            const updated = await prisma.user.updateMany({
                where: { id: existing.id, verified: false, passwordHash: existing.passwordHash },
                data,
            });
            if (!updated.count) throw badRequest('Email này đã được đăng ký hoặc vừa được cập nhật. Vui lòng đăng nhập hoặc thử lại.', { field: 'email', code: 'email-taken' });
            // Sign only the credential state this request successfully wrote, not a later password change.
            user = { ...existing, ...data };
        } else {
            user = await prisma.user.create({ data: { ...data, email } });
        }
        await issueOtpQuietly(email, 'verify');
        return { email, purpose: 'verify', verificationToken: signVerification(user) };
    },

    async login({ email, password, remember }) {
        email = normEmail(email);
        assertPersonalAccount(email);
        const user = await prisma.user.findUnique({ where: { email } });
        const ok = user && (await bcrypt.compare(password, user.passwordHash));
        if (!ok) throw unauthorized('Email hoặc mật khẩu không đúng. Vui lòng thử lại.', { code: 'bad-credentials' });
        if (!user.verified) {
            await issueOtpQuietly(email, 'verify');
            throw forbidden('Tài khoản chưa được xác thực. Mã xác thực đã được gửi tới email của bạn.', { field: 'unverified', code: 'unverified', verificationToken: signVerification(user) });
        }
        return session(user, remember);
    },

    /** "Đăng nhập bằng Google": signs in, or creates the account on first use. Google has already verified the email. */
    async googleLogin({ credential }) {
        if (!env.googleEnabled) throw unavailable('Đăng nhập bằng Google chưa được bật trên máy chủ.', { code: 'google-disabled' });
        let g;
        try {
            g = await verifyGoogleIdToken(credential, env.GOOGLE_CLIENT_ID);
        } catch (e) {
            logger.warn('Google sign-in rejected:', e.message);
            throw unauthorized('Không xác minh được tài khoản Google. Vui lòng thử lại.', { code: 'google-invalid' });
        }
        assertPersonalAccount(g.email);
        for (let attempt = 0; attempt < 3; attempt++) {
            const existing = (await prisma.user.findUnique({ where: { googleSub: g.sub } })) ?? (await prisma.user.findUnique({ where: { email: g.email } }));
            if (existing) assertPersonalAccount(existing.email);
            if (!existing) {
                try {
                    const user = await prisma.user.create({
                        data: { name: g.name, email: g.email, googleSub: g.sub, verified: true, passwordSet: false, passwordHash: await hashPassword(crypto.randomBytes(32).toString('hex')) },
                    });
                    return session(user, true);
                } catch (e) {
                    if (e.code === 'P2002') continue; // another sign-in/registration created it while hashing
                    throw e;
                }
            }
            const data = {
                googleSub: g.sub,
                verified: true,
                // A pending registration's password has never been confirmed by this email owner.
                ...(!existing.verified ? {
                    passwordHash: await hashPassword(crypto.randomBytes(32).toString('hex')),
                    passwordSet: false,
                    passwordChangedAt: new Date(),
                    name: g.name,
                } : {}),
            };
            const updated = await prisma.user.updateMany({
                where: { id: existing.id, verified: existing.verified, passwordHash: existing.passwordHash },
                data,
            });
            if (!updated.count) continue; // re-read instead of erasing concurrently confirmed credentials
            const user = await prisma.user.findUnique({ where: { id: existing.id } });
            if (user?.verified && user.googleSub === g.sub) return session(user, true);
        }
        throw badRequest('Tài khoản vừa được cập nhật. Vui lòng đăng nhập lại bằng Google.', { code: 'account-changed' });
    },

    /**
     * "Đăng nhập bằng Microsoft". Unlike Google, Microsoft does not guarantee that the email in the
     * token was verified, so an existing password account is never taken over through it: the
     * Microsoft identity is only linked to accounts it created itself.
     */
    async microsoftLogin({ idToken }) {
        if (!env.microsoftEnabled) throw unavailable('Đăng nhập bằng Microsoft chưa được bật trên máy chủ.', { code: 'microsoft-disabled' });
        let m;
        try {
            m = await verifyMicrosoftIdToken(idToken, env.MICROSOFT_CLIENT_ID);
        } catch (e) {
            logger.warn('Microsoft sign-in rejected:', e.message);
            throw unauthorized('Không xác minh được tài khoản Microsoft. Vui lòng thử lại.', { code: 'microsoft-invalid' });
        }
        assertPersonalAccount(m.email);
        let user = await prisma.user.findUnique({ where: { microsoftSub: m.sub } });
        if (user) assertPersonalAccount(user.email);
        if (!user) {
            if (await prisma.user.findUnique({ where: { email: m.email } })) {
                throw badRequest('Email này đã có tài khoản MUONGLAB. Hãy đăng nhập bằng mật khẩu (hoặc Google) của tài khoản đó.', { code: 'email-taken' });
            }
            user = await prisma.user.create({
                data: { name: m.name, email: m.email, microsoftSub: m.sub, verified: true, passwordSet: false, passwordHash: await hashPassword(crypto.randomBytes(32).toString('hex')) },
            });
        }
        return session(user, true);
    },

    /** Always answers the same way so the endpoint can't be used to probe which emails exist. */
    async forgotPassword({ email }) {
        if (!env.mailEnabled && env.isProd) {
            throw unavailable('Máy chủ chưa bật gửi email nên chưa thể đặt lại mật khẩu. Vui lòng liên hệ quản trị viên.', { code: 'mail-disabled' });
        }
        email = normEmail(email);
        const user = await prisma.user.findUnique({ where: { email } });
        if (user?.verified && !isRetiredDemo(email)) await issueOtp(email, 'reset');
        return { email, purpose: 'reset' };
    },

    async resendOtp({ email, purpose, verificationToken }) {
        email = normEmail(email);
        if (isRetiredDemo(email)) return { ok: true };
        const user = await prisma.user.findUnique({ where: { email } });
        if (purpose === 'verify') assertVerification(verificationToken, user, email);
        if (user && (purpose === 'reset' ? user.verified : !user.verified)) await issueOtp(email, purpose);
        return { ok: true };
    },

    /** verify → the account is confirmed and signed in; reset → a short-lived token for the new-password form. */
    async verifyOtp({ email, purpose, code, verificationToken }) {
        email = normEmail(email);
        assertPersonalAccount(email);
        const user = await consumeOtp(email, purpose, code, verificationToken);
        if (purpose === 'verify') {
            return { verified: true, ...session(user, true) };
        }
        return { resetToken: signReset(user) };
    },

    async resetPassword({ resetToken, password }) {
        const expired = () => badRequest('Phiên đặt lại mật khẩu đã hết hạn. Vui lòng thực hiện lại.', { code: 'reset-expired' });
        let payload;
        try {
            payload = verifyToken(resetToken, 'reset');
        } catch {
            throw expired();
        }
        if (isRetiredDemo(payload.sub)) throw expired();
        const user = await prisma.user.findUnique({ where: { email: payload.sub } });
        if (!user || payload.uid !== user.id || payload.ver !== credentialVersion(user)) throw expired();
        // Compare-and-set makes the credential-bound token single-use across simultaneous requests.
        const updated = await prisma.user.updateMany({
            where: { id: user.id, passwordHash: user.passwordHash, passwordChangedAt: user.passwordChangedAt },
            data: { passwordHash: await hashPassword(password), passwordSet: true, passwordChangedAt: new Date() },
        });
        if (!updated.count) throw expired();
        return { ok: true };
    },

    /* ───── Signed-in account ───── */
    async me(userId) {
        const u = await prisma.user.findUniqueOrThrow({ where: { id: userId } });
        return { ...publicUser(u), createdAt: u.createdAt.getTime(), hasPassword: u.passwordSet, google: !!u.googleSub, microsoft: !!u.microsoftSub, verified: u.verified, dailyGoal: u.dailyGoal };
    },

    async updateProfile(userId, { name }) {
        return publicUser(await prisma.user.update({ where: { id: userId }, data: { name: name.trim() } }));
    },

    /** Changes (or, for Google-only accounts, sets) the password. Other devices are signed out; this one gets a fresh token. */
    async changePassword(userId, { currentPassword, newPassword }) {
        const user = await prisma.user.findUniqueOrThrow({ where: { id: userId } });
        if (user.passwordSet) {
            const ok = currentPassword && (await bcrypt.compare(currentPassword, user.passwordHash));
            if (!ok) throw badRequest('Mật khẩu hiện tại không đúng.', { field: 'currentPassword', code: 'bad-password' });
            if (currentPassword === newPassword) throw badRequest('Mật khẩu mới cần khác mật khẩu hiện tại.', { field: 'newPassword', code: 'same-password' });
        }
        const passwordHash = await hashPassword(newPassword);
        const passwordChangedAt = new Date();
        const changed = await prisma.user.updateMany({
            where: { id: userId, passwordHash: user.passwordHash, passwordChangedAt: user.passwordChangedAt },
            data: { passwordHash, passwordSet: true, passwordChangedAt },
        });
        if (!changed.count) throw badRequest('Mật khẩu vừa được thay đổi. Vui lòng đăng nhập lại.', { code: 'password-changed' });
        return session({ ...user, passwordHash, passwordSet: true, passwordChangedAt }, true);
    },

    /**
     * Signs out every other device: tokens are bound to the credential version (see jwt.js), so moving
     * passwordChangedAt invalidates all of them at once. This device gets a fresh token.
     */
    async revokeOtherSessions(userId) {
        const user = await prisma.user.findUniqueOrThrow({ where: { id: userId } });
        const passwordChangedAt = new Date();
        const moved = await prisma.user.updateMany({
            where: { id: userId, passwordHash: user.passwordHash, passwordChangedAt: user.passwordChangedAt },
            data: { passwordChangedAt },
        });
        if (!moved.count) throw badRequest('Thông tin đăng nhập vừa thay đổi. Vui lòng đăng nhập lại.', { code: 'password-changed' });
        return session({ ...user, passwordChangedAt }, true);
    },

    /** Permanently deletes the account and everything the learner stored (cascades in the schema). */
    async deleteAccount(userId, { password, confirmEmail }) {
        const user = await prisma.user.findUniqueOrThrow({ where: { id: userId } });
        if (user.passwordSet) {
            const ok = password && (await bcrypt.compare(password, user.passwordHash));
            if (!ok) throw badRequest('Mật khẩu không đúng.', { field: 'password', code: 'bad-password' });
        } else if (normEmail(confirmEmail ?? '') !== user.email) {
            throw badRequest('Email xác nhận không khớp.', { field: 'confirmEmail', code: 'bad-confirm' });
        }
        await prisma.$transaction([prisma.otpCode.deleteMany({ where: { email: user.email } }), prisma.user.delete({ where: { id: userId } })]);
        return { ok: true };
    },
};
