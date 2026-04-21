const express = require('express');
const router = express.Router();
const { getMembers, getMember, createMember, updateMember, deleteMember, exportMembers } = require('../controllers/memberController');
const { protect, admin } = require('../middleware/auth');
router.use(protect, admin);
router.get('/export', exportMembers);
router.route('/').get(getMembers).post(createMember);
router.route('/:id').get(getMember).put(updateMember).delete(deleteMember);
module.exports = router;
