const express = require('express');
const router = express.Router();
const { bookAppointment, getAppointments, updateAppointmentStatus, getAppointmentById } = require('../controllers/appointmentController');
const { protect } = require('../middleware/authMiddleware');

router.route('/')
    .post(protect, bookAppointment)
    .get(protect, getAppointments);

router.route('/:id')
    .get(protect, getAppointmentById);

router.route('/:id/status')
    .put(protect, updateAppointmentStatus);

module.exports = router;
