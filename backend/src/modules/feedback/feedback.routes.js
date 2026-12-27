import { Router } from 'express';
import { z } from 'zod';
import { ah, parse } from '../../lib/http.js';
import { requireAuth } from '../../middleware/auth.js';
import { supportLimiter } from '../../middleware/rateLimit.js';
import { feedbackService } from './feedback.service.js';

const rating = 'Hãy chọn số sao.';
const feedbackBody = z.object({
    rating: z.number({ error: rating }).int(rating).min(1, rating).max(5, rating),
    body: z.string({ error: 'Vui lòng nhập nội dung.' }).trim().min(10, 'Hãy viết ít nhất 10 ký tự.').max(500, 'Góp ý tối đa 500 ký tự.'),
});
export const moderationBody = z.object({
    status: z.enum(['pending', 'approved', 'hidden'], { error: 'Trạng thái không hợp lệ.' }),
    at: z.number().int().positive(),
});

export const feedbackRoutes = Router();
feedbackRoutes.use(requireAuth);
feedbackRoutes.get('/', ah(async (req, res) => res.json(await feedbackService.list(req.user.id))));
feedbackRoutes.put('/', supportLimiter, ah(async (req, res) => res.json(await feedbackService.save(req.user.id, parse(feedbackBody, req.body)))));
feedbackRoutes.delete('/', ah(async (req, res) => res.json(await feedbackService.remove(req.user.id))));
