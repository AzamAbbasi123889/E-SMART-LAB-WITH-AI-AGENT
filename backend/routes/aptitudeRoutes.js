const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const role = require('../middleware/role');
const { getQuestions, getTopics, addQuestion, bulkAddQuestions, deleteQuestion } = require('../controllers/aptitudeController');

router.get('/', auth, getQuestions);
router.get('/topics', auth, getTopics);
router.post('/add', auth, role(['faculty']), addQuestion);
router.post('/bulk', auth, role(['faculty']), bulkAddQuestions);
router.delete('/:id', auth, role(['faculty']), deleteQuestion);

module.exports = router;
