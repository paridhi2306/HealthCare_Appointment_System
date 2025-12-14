import { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import AuthContext from '../context/AuthContext';
import '../styles/appointments.css';

const MyAppointments = () => {
    const [appointments, setAppointments] = useState([]);
    const { user } = useContext(AuthContext);

    useEffect(() => {
        const fetchAppointments = async () => {
            try {
                const token = JSON.parse(localStorage.getItem('userInfo')).token;
                const config = { headers: { Authorization: `Bearer ${token}` } };
                const { data } = await axios.get('http://localhost:5000/api/appointments', config);
                setAppointments(data);
            } catch (error) {
                console.error(error);
            }
        };
        fetchAppointments();
    }, []);

    const updateStatus = async (id, status) => {
        try {
            const token = JSON.parse(localStorage.getItem('userInfo')).token;
            const config = { headers: { Authorization: `Bearer ${token}` } };
            await axios.put(`http://localhost:5000/api/appointments/${id}/status`, { status }, config);
            // Refresh
            const { data } = await axios.get('http://localhost:5000/api/appointments', config);
            setAppointments(data);
        } catch (error) {
            console.error('Update failed', error);
        }
    };

    return (
        <div className="appointment-container">
            <h2>{user.role === 'doctor' ? 'Patient Appointments' : 'My Appointments'}</h2>
            <div className="appointments-grid">
                {appointments.length === 0 ? <p>No appointments found.</p> : (
                    appointments.map(app => (
                        <div key={app._id} className="appointment-card-item">
                            <div className="app-header">
                                <span className={`status-badge ${app.status}`}>{app.status}</span>
                                <span className="app-date">{app.date} at {app.time}</span>
                            </div>
                            <div className="app-body">
                                {user.role === 'patient' ? (
                                    <>
                                        <h4>Dr. {app.doctorId?.name}</h4>
                                        <p>{app.doctorId?.specialization}</p>
                                    </>
                                ) : (
                                    <>
                                        <h4>Patient: {app.patientId?.name}</h4>
                                        <p>{app.patientId?.email}</p>
                                    </>
                                )}
                            </div>
                            <div className="app-actions">
                                {user.role === 'doctor' && app.status === 'scheduled' && (
                                    <>
                                        <button className="btn-sm btn-confirm" onClick={() => updateStatus(app._id, 'confirmed')}>Confirm</button>
                                        <button className="btn-sm btn-cancel" onClick={() => updateStatus(app._id, 'cancelled')}>Cancel</button>
                                    </>
                                )}
                                {user.role === 'doctor' && app.status === 'confirmed' && (
                                    <button className="btn-sm btn-complete" onClick={() => updateStatus(app._id, 'completed')}>Mark Complete</button>
                                )}
                                {user.role === 'patient' && app.status === 'scheduled' && (
                                    <button className="btn-sm btn-cancel" onClick={() => updateStatus(app._id, 'cancelled')}>Cancel</button>
                                )}
                                <Link to={`/chat/${app._id}`}>
                                    <button className="btn-sm btn-chat" disabled={app.status !== 'confirmed' && app.status !== 'scheduled'}>
                                        Chat
                                    </button>
                                </Link>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default MyAppointments;
