const express = require('express');
const router = express.Router();
const uploadController = require('../controllers/uploadController');
const auth = require('../middleware/auth');

router.post('/', auth, uploadController.upload.array('images', 10), uploadController.uploadImages);

module.exports = router;
