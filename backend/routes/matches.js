import express from 'express';
import { getDogMatches, getMatchById, unmatch } from '../controllers/matchController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.get('/:dogId', protect, getDogMatches);
router.get('/match/:matchId', protect, getMatchById);
router.delete('/:matchId', protect, unmatch);

export default router;

