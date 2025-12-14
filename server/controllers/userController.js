const User = require('../models/userModel');

// @desc    Get all doctors
// @route   GET /api/users/doctors
// @access  Private (Patient/Admin)
const getAllDoctors = async (req, res) => {
    try {
        const doctors = await User.find({ role: 'doctor', status: 'active' }).select('-password');
        res.json(doctors);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Update user profile (Doctor updates availability/details)
// @route   PUT /api/users/profile
// @access  Private
const updateUserProfile = async (req, res) => {
    try {
        const user = await User.findById(req.user._id);

        if (user) {
            user.name = req.body.name || user.name;
            user.email = req.body.email || user.email;

            // Doctor specific updates
            if (user.role === 'doctor') {
                user.specialization = req.body.specialization || user.specialization;
                user.experience = req.body.experience || user.experience;
                user.feesPerConsultation = req.body.feesPerConsultation || user.feesPerConsultation;
                if (req.body.timings) {
                    user.timings = req.body.timings;
                    user.markModified('timings');
                }
            }

            if (req.body.password) {
                user.password = req.body.password;
            }

            const updatedUser = await user.save();

            res.json({
                _id: updatedUser._id,
                name: updatedUser.name,
                email: updatedUser.email,
                role: updatedUser.role,
                token: req.headers.authorization.split(' ')[1], // Return current token
                specialization: updatedUser.specialization,
                experience: updatedUser.experience,
                feesPerConsultation: updatedUser.feesPerConsultation,
                timings: updatedUser.timings
            });
        } else {
            res.status(404).json({ message: 'User not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get all users (Admin)
// @route   GET /api/users
// @access  Private (Admin)
const getUsers = async (req, res) => {
    try {
        const users = await User.find({});
        res.json(users);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Update user status (Admin)
// @route   PUT /api/users/:id/status
// @access  Private (Admin)
const updateUserStatus = async (req, res) => {
    try {
        const user = await User.findById(req.params.id);
        if (user) {
            user.status = req.body.status;
            const updatedUser = await user.save();
            res.json(updatedUser);
        } else {
            res.status(404).json({ message: 'User not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { getAllDoctors, updateUserProfile, getUsers, updateUserStatus };
