import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';
import Place from './Place.js';
import User from './User.js';

const Comment = sequelize.define('Comment', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  content: {
    type: DataTypes.TEXT,
    allowNull: false,
  },
  rating: {
    type: DataTypes.INTEGER,
    validate: {
      min: 1,
      max: 5,
    },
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
  userId: {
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
  updatedAt: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
  },
}, {
  timestamps: true,
  tableName: 'comments',
});

Comment.belongsTo(Place, { foreignKey: 'placeId', as: 'place' });
Comment.belongsTo(User, { foreignKey: 'userId', as: 'user' });

export default Comment;
