import express from 'express';
import {
  createDog,
  getMyDogs,
  getDogById,
  updateDog,
  deleteDog,
  getDiscoverDogs,
  swipeDog
} from '../controllers/dogController.js';
import { protect } from '../middleware/auth.js';
import { upload } from '../middleware/upload.js';

const router = express.Router();

router.post('/', protect, upload.array('photos', 5), createDog);
router.get('/my-dogs', protect, getMyDogs);
router.get('/discover/:dogId', protect, getDiscoverDogs);
router.post('/:dogId/swipe', protect, swipeDog);
router.get('/:id', protect, getDogById);
router.put('/:id', protect, upload.array('photos', 5), updateDog);
router.delete('/:id', protect, deleteDog);

export default router;

