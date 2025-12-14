const express = require('express');
const router = express.Router();
const { getAllDoctors, updateUserProfile, getUsers, updateUserStatus } = require('../controllers/userController');
const { protect, admin } = require('../middleware/authMiddleware');

router.get('/doctors', protect, getAllDoctors);
router.put('/profile', protect, updateUserProfile);
router.get('/', protect, admin, getUsers);
router.put('/:id/status', protect, admin, updateUserStatus);

module.exports = router;
