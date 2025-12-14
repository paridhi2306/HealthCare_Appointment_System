const Appointment = require('../models/appointmentModel');
const User = require('../models/userModel');

// @desc    Book an appointment
// @route   POST /api/appointments
// @access  Private (Patient)
const bookAppointment = async (req, res) => {
    const { doctorId, date, time } = req.body;

    // Simple validation: check if doctor is available (basic check for existing booking)
    const existingAppointment = await Appointment.findOne({ doctorId, date, time });

    if (existingAppointment) {
        return res.status(400).json({ message: 'Doctor is already booked at this time' });
    }

    try {
        const appointment = await Appointment.create({
            patientId: req.user._id,
            doctorId,
            date,
            time,
            status: 'scheduled'
        });

        res.status(201).json(appointment);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get appointments for logged in user
// @route   GET /api/appointments
// @access  Private
const getAppointments = async (req, res) => {
    try {
        let query = {};
        if (req.user.role === 'patient') {
            query = { patientId: req.user._id };
        } else if (req.user.role === 'doctor') {
            query = { doctorId: req.user._id };
        } else if (req.user.role === 'admin') {
            // Admin sees all
        }

        const appointments = await Appointment.find(query)
            .populate('patientId', 'name email')
            .populate('doctorId', 'name specialization')
            .sort({ date: 1, time: 1 });

        res.json(appointments);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Update appointment status
// @route   PUT /api/appointments/:id/status
// @access  Private (Doctor/Admin)
const updateAppointmentStatus = async (req, res) => {
    const { status } = req.body;

    try {
        const appointment = await Appointment.findById(req.params.id);

        if (!appointment) {
            return res.status(404).json({ message: 'Appointment not found' });
        }

        // Logic to restrict who can update what could go here

        appointment.status = status;
        const updatedAppointment = await appointment.save();

        res.json(updatedAppointment);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get appointment by ID
// @route   GET /api/appointments/:id
// @access  Private
const getAppointmentById = async (req, res) => {
    try {
        const appointment = await Appointment.findById(req.params.id)
            .populate('patientId', 'name email')
            .populate('doctorId', 'name specialization');

        if (!appointment) {
            return res.status(404).json({ message: 'Appointment not found' });
        }

        // Verify user is part of the appointment (or admin)
        if (
            appointment.patientId._id.toString() !== req.user._id.toString() &&
            appointment.doctorId._id.toString() !== req.user._id.toString() &&
            req.user.role !== 'admin'
        ) {
            return res.status(401).json({ message: 'Not authorized to view this appointment' });
        }

        res.json(appointment);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { bookAppointment, getAppointments, updateAppointmentStatus, getAppointmentById };
