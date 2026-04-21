const express = require('express');
const router = express.Router();
const { getProgress, createProgress, deleteProgress } = require('../controllers/progressController');
const { protect } = require('../middleware/auth');
router.use(protect);
router.route('/').get(getProgress).post(createProgress);
router.delete('/:id', deleteProgress);
module.exports = router;
