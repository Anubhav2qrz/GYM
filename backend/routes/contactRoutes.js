const express = require('express');
const router = express.Router();
const { submitContact, getContacts, subscribeNewsletter } = require('../controllers/contactController');
const { protect, admin } = require('../middleware/auth');
router.post('/contact', submitContact);
router.get('/contact', protect, admin, getContacts);
router.post('/newsletter', subscribeNewsletter);
module.exports = router;
