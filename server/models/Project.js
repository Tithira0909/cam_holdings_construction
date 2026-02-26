const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Project = sequelize.define('Project', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  title: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  slug: {
    type: DataTypes.STRING,
    unique: true,
    allowNull: false,
  },
  location: {
    type: DataTypes.STRING,
  },
  category: {
    type: DataTypes.STRING, // e.g., 'Residential', 'Commercial'
    allowNull: false,
  },
  status: {
    type: DataTypes.ENUM('active', 'inactive', 'ongoing', 'completed'),
    defaultValue: 'active',
  },
  short_description: {
    type: DataTypes.TEXT,
  },
  full_description: {
    type: DataTypes.TEXT,
  },
  tags: {
    type: DataTypes.JSON, // Array of strings
    defaultValue: [],
  },
  start_date: {
    type: DataTypes.DATEONLY,
  },
  end_date: {
    type: DataTypes.DATEONLY,
  },
  featured: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
  },
  sort_order: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
  },
  client: {
    type: DataTypes.STRING,
  },
  area: {
    type: DataTypes.STRING,
  },
  // Legacy support for mock data 'year' -> derived from start_date in UI usually, but we can store it or use virtual
  year: {
    type: DataTypes.STRING,
  },
  // Main image (thumbnail)
  image: {
    type: DataTypes.STRING,
  }
}, {
  timestamps: true,
});

module.exports = Project;
