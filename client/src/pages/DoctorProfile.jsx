import { useState, useContext, useEffect } from 'react';
import axios from 'axios';
import AuthContext from '../context/AuthContext';
import '../styles/profile.css'; // We will create this

const DoctorProfile = () => {
    const { user, updateUserData } = useContext(AuthContext);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        specialization: '',
        experience: '',
        feesPerConsultation: '',
        timings: {
            Monday: '',
            Tuesday: '',
            Wednesday: '',
            Thursday: '',
            Friday: '',
            Saturday: '',
            Sunday: ''
        }
    });
    const [message, setMessage] = useState(null);

    useEffect(() => {
        if (user) {
            setFormData({
                name: user.name || '',
                email: user.email || '',
                specialization: user.specialization || '',
                experience: user.experience || '',
                feesPerConsultation: user.feesPerConsultation || '',
                timings: user.timings || {
                    Monday: '', Tuesday: '', Wednesday: '', Thursday: '', Friday: '', Saturday: '', Sunday: ''
                }
            });
        }
    }, [user]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleTimingChange = (day, value) => {
        setFormData({
            ...formData,
            timings: {
                ...formData.timings,
                [day]: value
            }
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const token = JSON.parse(localStorage.getItem('userInfo')).token;
            const config = {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            };
            const { data } = await axios.put('http://localhost:5000/api/users/profile', formData, config);
            setMessage({ type: 'success', text: 'Profile Updated Successfully' });
            updateUserData(data);
        } catch (error) {
            setMessage({ type: 'error', text: error.response?.data?.message || 'Update failed' });
        }
    };

    return (
        <div className="profile-container">
            <h2>Doctor Profile & Availability</h2>
            {message && <div className={`message ${message.type}`}>{message.text}</div>}
            <form onSubmit={handleSubmit} className="profile-form">
                <div className="form-section">
                    <h3>Personal Details</h3>
                    <div className="form-group">
                        <label>Name</label>
                        <input type="text" name="name" value={formData.name} onChange={handleChange} disabled />
                    </div>
                    <div className="form-group">
                        <label>Specialization</label>
                        <input type="text" name="specialization" value={formData.specialization} onChange={handleChange} />
                    </div>
                    <div className="form-group">
                        <label>Experience (Years)</label>
                        <input type="number" name="experience" value={formData.experience} onChange={handleChange} />
                    </div>
                    <div className="form-group">
                        <label>Fees ($)</label>
                        <input type="number" name="feesPerConsultation" value={formData.feesPerConsultation} onChange={handleChange} />
                    </div>
                </div>

                <div className="form-section">
                    <h3>Availability Timings (e.g., 09:00 - 17:00)</h3>
                    {Object.keys(formData.timings).map((day) => (
                        <div key={day} className="form-group timing-group">
                            <label>{day}</label>
                            <input
                                type="text"
                                placeholder="e.g. 09:00 - 17:00 or Closed"
                                value={formData.timings[day]}
                                onChange={(e) => handleTimingChange(day, e.target.value)}
                            />
                        </div>
                    ))}
                </div>

                <button type="submit" className="btn-primary">Update Profile</button>
            </form>
        </div>
    );
};

export default DoctorProfile;
