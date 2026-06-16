import Comment from '../models/Comment.js';
import Place from '../models/Place.js';
import User from '../models/User.js';

export const createComment = async (req, res) => {
  try {
    const { content, rating } = req.body;
    const { placeId } = req.params;

    if (!content) {
      return res.status(400).json({ message: 'Content is required' });
    }

    if (rating && (rating < 1 || rating > 5)) {
      return res.status(400).json({ message: 'Rating must be between 1 and 5' });
    }

    const place = await Place.findByPk(placeId);
    if (!place) {
      return res.status(404).json({ message: 'Place not found' });
    }

    const comment = await Comment.create({
      content,
      rating,
      placeId,
      userId: req.user.id,
    });

    res.status(201).json({
      message: 'Comment created successfully',
      comment,
    });
  } catch (error) {
    res.status(500).json({ message: 'Error creating comment', error: error.message });
  }
};

export const getCommentsByPlace = async (req, res) => {
  try {
    const { placeId } = req.params;
    const { limit = 10, offset = 0 } = req.query;

    const comments = await Comment.findAndCountAll({
      where: { placeId },
      include: [{ model: User, as: 'user', attributes: ['id', 'username', 'avatar'] }],
      limit: parseInt(limit),
      offset: parseInt(offset),
      order: [['createdAt', 'DESC']],
    });

    res.json({
      total: comments.count,
      limit: parseInt(limit),
      offset: parseInt(offset),
      comments: comments.rows,
    });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching comments', error: error.message });
  }
};

export const updateComment = async (req, res) => {
  try {
    const comment = await Comment.findByPk(req.params.commentId);

    if (!comment) {
      return res.status(404).json({ message: 'Comment not found' });
    }

    if (comment.userId !== req.user.id) {
      return res.status(403).json({ message: 'Unauthorized' });
    }

    await comment.update(req.body);

    res.json({
      message: 'Comment updated successfully',
      comment,
    });
  } catch (error) {
    res.status(500).json({ message: 'Error updating comment', error: error.message });
  }
};

export const deleteComment = async (req, res) => {
  try {
    const comment = await Comment.findByPk(req.params.commentId);

    if (!comment) {
      return res.status(404).json({ message: 'Comment not found' });
    }

    if (comment.userId !== req.user.id) {
      return res.status(403).json({ message: 'Unauthorized' });
    }

    await comment.destroy();

    res.json({ message: 'Comment deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting comment', error: error.message });
  }
};
