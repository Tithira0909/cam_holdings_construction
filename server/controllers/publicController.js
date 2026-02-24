const { Project, ProjectImage } = require('../models');
const { Op } = require('sequelize');

exports.getPublicProjects = async (req, res) => {
  try {
    const { page = 1, limit = 100, search, category } = req.query; // Default limit higher for public page
    const offset = (page - 1) * limit;

    const where = {
      status: { [Op.ne]: 'inactive' } // Exclude inactive
    };

    if (search) {
      where[Op.or] = [
        { title: { [Op.like]: `%${search}%` } },
        { location: { [Op.like]: `%${search}%` } },
      ];
    }
    if (category && category !== 'All') where.category = category;

    const projects = await Project.findAndCountAll({
      where,
      limit: parseInt(limit),
      offset: parseInt(offset),
      order: [
        ['featured', 'DESC'], // Featured first
        ['sort_order', 'ASC'], // Custom sort order
        ['createdAt', 'DESC']
      ],
      include: [{ model: ProjectImage, as: 'images' }],
    });

    res.send({
      data: projects.rows,
      meta: {
        total: projects.count,
        page: parseInt(page),
        limit: parseInt(limit),
      },
    });
  } catch (error) {
    res.status(500).send(error);
  }
};
