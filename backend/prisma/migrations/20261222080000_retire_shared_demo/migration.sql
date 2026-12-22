BEGIN;

-- Keep learner history and messages, but revoke all shared credentials and privileges.
UPDATE "User"
SET "role" = 'user', "verified" = FALSE, "passwordSet" = FALSE,
    "passwordHash" = '', "passwordChangedAt" = CURRENT_TIMESTAMP,
    "googleSub" = NULL, "microsoftSub" = NULL, "updatedAt" = CURRENT_TIMESTAMP
WHERE lower(btrim("email")) = 'demo@muonglab.vn';

DELETE FROM "OtpCode" WHERE lower(btrim("email")) = 'demo@muonglab.vn';

-- Also protect against an older deployment trying to seed or re-enable this identity.
ALTER TABLE "User" ADD CONSTRAINT "User_retired_demo_locked" CHECK (
    lower(btrim("email")) <> 'demo@muonglab.vn' OR
    ("role" = 'user' AND NOT "verified" AND NOT "passwordSet" AND "passwordHash" = ''
     AND "googleSub" IS NULL AND "microsoftSub" IS NULL)
);

COMMIT;
