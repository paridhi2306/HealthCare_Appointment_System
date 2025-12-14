const Chat = require('../models/chatModel');
const Appointment = require('../models/appointmentModel');

// @desc    Get chat history for an appointment
// @route   GET /api/chat/:appointmentId
// @access  Private (Participants only)
const getChatHistory = async (req, res) => {
    const { appointmentId } = req.params;

    try {
        // Verify user is part of the appointment
        const appointment = await Appointment.findById(appointmentId);
        if (!appointment) {
            return res.status(404).json({ message: 'Appointment not found' });
        }

        if (appointment.patientId.toString() !== req.user._id.toString() &&
            appointment.doctorId.toString() !== req.user._id.toString() &&
            req.user.role !== 'admin') {
            return res.status(401).json({ message: 'Not authorized to view this chat' });
        }

        const messages = await Chat.find({ appointmentId })
            .populate('senderId', 'name')
            .sort({ createdAt: 1 });

        res.json(messages);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { getChatHistory };
