const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const role = require('../middleware/role');
const { getModules, getModule, addModule, deleteModule } = require('../controllers/moduleController');

router.get('/', auth, getModules);
router.get('/:id', auth, getModule);
router.post('/add', auth, role(['faculty']), addModule);
router.delete('/:id', auth, role(['faculty']), deleteModule);

module.exports = router;
