import express from 'express';
import { getMessages, sendMessage, markAsRead } from '../controllers/chatController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.get('/:matchId', protect, getMessages);
router.post('/:matchId', protect, sendMessage);
router.put('/:matchId/read', protect, markAsRead);

export default router;

