import express from 'express';
import {
  createComment,
  getCommentsByPlace,
  updateComment,
  deleteComment,
} from '../controllers/commentController.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

router.get('/place/:placeId', getCommentsByPlace);
router.post('/place/:placeId', authenticate, createComment);
router.put('/:commentId', authenticate, updateComment);
router.delete('/:commentId', authenticate, deleteComment);

export default router;
