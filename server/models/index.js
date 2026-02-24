const sequelize = require('../config/database');
const User = require('./User');
const Project = require('./Project');
const ProjectImage = require('./ProjectImage');

// Associations
Project.hasMany(ProjectImage, {
  foreignKey: 'projectId',
  as: 'images',
  onDelete: 'CASCADE',
});
ProjectImage.belongsTo(Project, {
  foreignKey: 'projectId',
  as: 'project',
});

module.exports = {
  sequelize,
  User,
  Project,
  ProjectImage,
};
