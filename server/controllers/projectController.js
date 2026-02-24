const { Project, ProjectImage } = require('../models');
const { Op } = require('sequelize');

exports.getAll = async (req, res) => {
  try {
    const { page = 1, limit = 10, search, category, status } = req.query;
    const offset = (page - 1) * limit;

    const where = {};
    if (search) {
      where[Op.or] = [
        { title: { [Op.like]: `%${search}%` } },
        { location: { [Op.like]: `%${search}%` } },
      ];
    }
    if (category && category !== 'All') where.category = category;
    if (status && status !== 'All') where.status = status;

    const projects = await Project.findAndCountAll({
      where,
      limit: parseInt(limit),
      offset: parseInt(offset),
      order: [['createdAt', 'DESC']],
      include: [{ model: ProjectImage, as: 'images' }],
    });

    res.send({
      data: projects.rows,
      meta: {
        total: projects.count,
        page: parseInt(page),
        limit: parseInt(limit),
        pages: Math.ceil(projects.count / limit),
      },
    });
  } catch (error) {
    res.status(500).send(error);
  }
};

exports.getOne = async (req, res) => {
  try {
    const project = await Project.findByPk(req.params.id, {
      include: [{ model: ProjectImage, as: 'images' }],
    });
    if (!project) return res.status(404).send();
    res.send(project);
  } catch (error) {
    res.status(500).send(error);
  }
};

exports.create = async (req, res) => {
  try {
    const project = await Project.create(req.body);
    if (req.body.images && req.body.images.length > 0) {
      const imagePromises = req.body.images.map((img, index) =>
        ProjectImage.create({ ...img, projectId: project.id, sort_order: index })
      );
      await Promise.all(imagePromises);
    }
    res.status(201).send(project);
  } catch (error) {
    res.status(400).send(error);
  }
};

exports.update = async (req, res) => {
  try {
    const project = await Project.findByPk(req.params.id);
    if (!project) return res.status(404).send();

    await project.update(req.body);

    // Handle images update logic if needed, usually simpler to add/remove via separate endpoints or full sync
    // For simplicity here, we assume images are managed separately or via a dedicated gallery endpoint

    res.send(project);
  } catch (error) {
    res.status(400).send(error);
  }
};

exports.delete = async (req, res) => {
  try {
    const project = await Project.findByPk(req.params.id);
    if (!project) return res.status(404).send();
    await project.destroy();
    res.send(project);
  } catch (error) {
    res.status(500).send(error);
  }
};

exports.toggleStatus = async (req, res) => {
  try {
    const project = await Project.findByPk(req.params.id);
    if (!project) return res.status(404).send();

    // Toggle logic: If active/ongoing/completed -> inactive? Or just toggle active/inactive?
    // The prompt says "Toggle Active/Inactive status instantly".
    // Current status ENUM: 'active', 'inactive', 'ongoing', 'completed'
    // Let's assume 'inactive' is the "off" state, and others are "on".
    // Or we toggle between 'active' and 'inactive'.

    const newStatus = project.status === 'inactive' ? 'active' : 'inactive';
    await project.update({ status: newStatus });
    res.send(project);
  } catch (error) {
    res.status(400).send(error);
  }
};
