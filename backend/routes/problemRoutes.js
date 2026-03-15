const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const role = require('../middleware/role');
const { addProblem, getProblems, getProblem, deleteProblem } = require('../controllers/problemController');

router.post('/add', auth, role(['faculty']), addProblem);
router.get('/', auth, getProblems);
router.get('/:id', auth, getProblem);
router.delete('/:id', auth, role(['faculty']), deleteProblem);

module.exports = router;