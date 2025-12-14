const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },
    role: {
        type: String,
        enum: ['patient', 'doctor', 'admin'],
        default: 'patient'
    },
    // Doctor specific fields (optional for patients/admins)
    specialization: { type: String },
    experience: { type: Number },
    feesPerConsultation: { type: Number },
    timings: {
        Monday: { type: String },
        Tuesday: { type: String },
        Wednesday: { type: String },
        Thursday: { type: String },
        Friday: { type: String },
        Saturday: { type: String },
        Sunday: { type: String }
    },
    status: {
        type: String,
        default: 'active' // active, pending (for doctors approval), blocked
    },
    profilePic: {
        type: String,
        default: 'https://icon-library.com/images/anonymous-avatar-icon/anonymous-avatar-icon-25.jpg'
    }
}, {
    timestamps: true
});

// Encrypt password before saving
userSchema.pre('save', async function (next) { // Keep next for compatibility but handle logic carefully
    if (!this.isModified('password')) {
        return next();
    }

    try {
        const salt = await bcrypt.genSalt(10);
        this.password = await bcrypt.hash(this.password, salt);
        next();
    } catch (error) {
        next(error);
    }
});

// Match password
userSchema.methods.matchPassword = async function (enteredPassword) {
    return await bcrypt.compare(enteredPassword, this.password);
};

const User = mongoose.model('User', userSchema);
module.exports = User;
