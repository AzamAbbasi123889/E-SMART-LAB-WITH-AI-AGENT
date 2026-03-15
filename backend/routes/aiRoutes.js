const express = require('express');
const router = express.Router();
const aiController = require('../controllers/aiController');
const auth = require('../middleware/auth');

// Allow all authenticated users to ask AI for hints
router.post('/hint', auth, aiController.getHint);

module.exports = router;
