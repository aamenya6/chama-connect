const express = require('express');
const router = express.Router();
const { createChama, getChamas } = require('../controllers/chamaController');
const { protect } = require('../middleware/authMiddleware');

router.post('/', protect, createChama);
router.get('/', protect, getChamas);

module.exports = router;
