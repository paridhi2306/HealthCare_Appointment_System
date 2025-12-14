import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import AuthContext from '../context/AuthContext';
import '../styles/appointments.css';

const BookAppointment = () => {
    const [doctors, setDoctors] = useState([]);
    const [selectedDoctor, setSelectedDoctor] = useState(null);
    const [date, setDate] = useState('');
    const [time, setTime] = useState('');
    const [message, setMessage] = useState('');
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchDoctors = async () => {
            try {
                const token = JSON.parse(localStorage.getItem('userInfo')).token;
                const config = { headers: { Authorization: `Bearer ${token}` } };
                const { data } = await axios.get('http://localhost:5000/api/users/doctors', config);
                setDoctors(data);
            } catch (error) {
                console.error(error);
            }
        };
        fetchDoctors();
    }, []);

    const handleBook = async (e) => {
        e.preventDefault();
        if (!selectedDoctor || !date || !time) {
            setMessage({ type: 'error', text: 'Please fill all fields' });
            return;
        }

        try {
            const token = JSON.parse(localStorage.getItem('userInfo')).token;
            const config = { headers: { Authorization: `Bearer ${token}` } };
            await axios.post('http://localhost:5000/api/appointments', {
                doctorId: selectedDoctor,
                date,
                time
            }, config);

            setMessage({ type: 'success', text: 'Appointment Booked Successfully!' });
            setTimeout(() => navigate('/my-appointments'), 2000);
        } catch (error) {
            setMessage({ type: 'error', text: error.response?.data?.message || 'Booking Failed' });
        }
    };

    return (
        <div className="appointment-container">
            <h2>Book an Appointment</h2>
            {message && <div className={`message ${message.type}`}>{message.text}</div>}

            <div className="booking-layout">
                <div className="doctors-list">
                    <h3>Select a Doctor</h3>
                    {doctors.length === 0 ? <p>No doctors available.</p> : (
                        doctors.map(doc => (
                            <div
                                key={doc._id}
                                className={`doctor-card ${selectedDoctor === doc._id ? 'selected' : ''}`}
                                onClick={() => setSelectedDoctor(doc._id)}
                            >
                                <h4>{doc.name}</h4>
                                <p>{doc.specialization}</p>
                                <p>Fees: ${doc.feesPerConsultation}</p>
                            </div>
                        ))
                    )}
                </div>

                <div className="booking-form">
                    <h3>Selected Details</h3>
                    <form onSubmit={handleBook}>
                        <div className="form-group">
                            <label>Date</label>
                            <input
                                type="date"
                                value={date}
                                onChange={(e) => setDate(e.target.value)}
                                min={new Date().toISOString().split('T')[0]}
                            />
                        </div>
                        <div className="form-group">
                            <label>Time</label>
                            <input
                                type="time"
                                value={time}
                                onChange={(e) => setTime(e.target.value)}
                            />
                        </div>
                        <button type="submit" className="btn-primary" disabled={!selectedDoctor}>
                            Confirm Booking
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default BookAppointment;
