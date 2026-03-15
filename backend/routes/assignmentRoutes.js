const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const role = require('../middleware/role');
const { getAssignments, getAssignment, addAssignment, deleteAssignment } = require('../controllers/assignmentController');

router.get('/', auth, getAssignments);
router.get('/:id', auth, getAssignment);
router.post('/add', auth, role(['faculty']), addAssignment);
router.delete('/:id', auth, role(['faculty']), deleteAssignment);

module.exports = router;
