import Place from '../models/Place.js';
import PlaceImage from '../models/PlaceImage.js';
import User from '../models/User.js';
import Comment from '../models/Comment.js';

export const createPlace = async (req, res) => {
  try {
    const { name, description, location, latitude, longitude, category } = req.body;

    if (!name || !description || !location || !category) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    const place = await Place.create({
      name,
      description,
      location,
      latitude,
      longitude,
      category,
      guideId: req.user.id,
    });

    res.status(201).json({
      message: 'Place created successfully',
      place,
    });
  } catch (error) {
    res.status(500).json({ message: 'Error creating place', error: error.message });
  }
};

export const getPlaces = async (req, res) => {
  try {
    const { search, category, limit = 10, offset = 0 } = req.query;

    let where = {};
    if (search) {
      where.name = { [require('sequelize').Op.iLike]: `%${search}%` };
    }
    if (category) {
      where.category = category;
    }

    const places = await Place.findAndCountAll({
      where,
      include: [{ model: User, as: 'guide', attributes: ['id', 'username', 'avatar'] }],
      limit: parseInt(limit),
      offset: parseInt(offset),
      order: [['createdAt', 'DESC']],
    });

    res.json({
      total: places.count,
      limit: parseInt(limit),
      offset: parseInt(offset),
      places: places.rows,
    });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching places', error: error.message });
  }
};

export const getPlaceById = async (req, res) => {
  try {
    const place = await Place.findByPk(req.params.id, {
      include: [
        { model: User, as: 'guide', attributes: ['id', 'username', 'avatar', 'bio'] },
        { model: PlaceImage, as: 'images' },
      ],
    });

    if (!place) {
      return res.status(404).json({ message: 'Place not found' });
    }

    res.json(place);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching place', error: error.message });
  }
};

export const updatePlace = async (req, res) => {
  try {
    const place = await Place.findByPk(req.params.id);

    if (!place) {
      return res.status(404).json({ message: 'Place not found' });
    }

    if (place.guideId !== req.user.id) {
      return res.status(403).json({ message: 'Unauthorized' });
    }

    await place.update(req.body);

    res.json({
      message: 'Place updated successfully',
      place,
    });
  } catch (error) {
    res.status(500).json({ message: 'Error updating place', error: error.message });
  }
};

export const deletePlace = async (req, res) => {
  try {
    const place = await Place.findByPk(req.params.id);

    if (!place) {
      return res.status(404).json({ message: 'Place not found' });
    }

    if (place.guideId !== req.user.id) {
      return res.status(403).json({ message: 'Unauthorized' });
    }

    await place.destroy();

    res.json({ message: 'Place deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting place', error: error.message });
  }
};
