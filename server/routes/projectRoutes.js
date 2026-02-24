const express = require('express');
const router = express.Router();
const projectController = require('../controllers/projectController');
const auth = require('../middleware/auth');

router.get('/', auth, projectController.getAll);
router.get('/:id', auth, projectController.getOne);
router.post('/', auth, projectController.create);
router.put('/:id', auth, projectController.update);
router.delete('/:id', auth, projectController.delete);
router.patch('/:id/toggle', auth, projectController.toggleStatus);

module.exports = router;
