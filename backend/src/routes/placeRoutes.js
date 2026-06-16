import express from 'express';
import {
  createPlace,
  getPlaces,
  getPlaceById,
  updatePlace,
  deletePlace,
} from '../controllers/placeController.js';
import { authenticate, authorize } from '../middleware/auth.js';

const router = express.Router();

router.get('/', getPlaces);
router.get('/:id', getPlaceById);
router.post('/', authenticate, authorize(['guide']), createPlace);
router.put('/:id', authenticate, authorize(['guide']), updatePlace);
router.delete('/:id', authenticate, authorize(['guide']), deletePlace);

export default router;
