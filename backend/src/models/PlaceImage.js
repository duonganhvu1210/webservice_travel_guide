import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';
import Place from './Place.js';
import User from './User.js';

const PlaceImage = sequelize.define('PlaceImage', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  imageUrl: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  description: {
    type: DataTypes.TEXT,
  },
  placeId: {
    type: DataTypes.UUID,
    allowNull: false,
    references: {
      model: Place,
      key: 'id',
    },
    onDelete: 'CASCADE',
  },
  uploadedBy: {
    type: DataTypes.UUID,
    allowNull: false,
    references: {
      model: User,
      key: 'id',
    },
    onDelete: 'CASCADE',
  },
  createdAt: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
  },
}, {
  timestamps: false,
  tableName: 'place_images',
});

PlaceImage.belongsTo(Place, { foreignKey: 'placeId', as: 'place' });
PlaceImage.belongsTo(User, { foreignKey: 'uploadedBy', as: 'uploader' });

export default PlaceImage;
