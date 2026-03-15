const express = require('express');
const router = express.Router();
const submitController = require('../controllers/submitController');
const auth = require('../middleware/auth');

// Allow authenticated users to submit code
router.post('/', auth, submitController.submitCode);

module.exports = router;
