import { Router } from 'express';
import { z } from 'zod';
import { ah, parse } from '../../lib/http.js';
import { PAPER_COUNT, SECTIONS, SKILLS } from './papers.js';
import { examService as svc } from './exam.service.js';

const message = 'Đề không hợp lệ.';
const startBody = z.object({
    key: z.coerce.number({ error: message }).int(message).min(1, message).max(PAPER_COUNT, message),
    sections: z.array(z.enum(SECTIONS, { error: 'Phần luyện không hợp lệ.' })).min(1, 'Hãy chọn ít nhất một phần.').max(SECTIONS.length).optional().default(SKILLS),
});
const submitBody = z.object({
    token: z.string().min(1).max(16_000),
    answers: z.record(z.string().max(150), z.union([z.string().max(1500), z.array(z.string().max(200)).max(30)])),
    durationSec: z.number().int().min(0).max(86_400).optional(),
});

/** Mounted under /api/me, which already requires a signed-in learner. */
export const examRoutes = Router();
examRoutes.get('/', ah(async (req, res) => res.json(await svc.list(req.user.id))));
examRoutes.get('/history', ah(async (req, res) => res.json(await svc.history(req.user.id))));
examRoutes.get('/history/:id', ah(async (req, res) => res.json(await svc.result(req.user.id, parse(z.uuid('Mã bài luyện không hợp lệ.'), req.params.id)))));
examRoutes.post('/', ah(async (req, res) => {
    const { key, sections } = parse(startBody, req.body);
    res.status(201).json(await svc.start(req.user.id, key, sections));
}));
examRoutes.post('/submit', ah(async (req, res) => {
    const { token, answers, durationSec } = parse(submitBody, req.body);
    res.json(await svc.submit(req.user.id, token, answers, durationSec));
}));
