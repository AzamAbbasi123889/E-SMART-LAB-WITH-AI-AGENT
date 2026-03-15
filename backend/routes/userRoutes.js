const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const role = require('../middleware/role');
const { getProfile, studentDashboard, facultyDashboard, getAllSubmissions } = require('../controllers/userController');

router.get('/profile', auth, getProfile);
router.get('/student/dashboard', auth, role(['student']), studentDashboard);
router.get('/faculty/dashboard', auth, role(['faculty']), facultyDashboard);
router.get('/submissions', auth, role(['faculty']), getAllSubmissions);

module.exports = router;