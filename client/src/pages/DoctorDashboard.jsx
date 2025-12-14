import React from 'react';
import { Link } from 'react-router-dom';

const DoctorDashboard = () => {
    return (
        <div style={{ padding: '20px' }}>
            <h1>Doctor Dashboard</h1>
            <div className="dashboard-grid">
                <div className="card">
                    <h3>My Appointments</h3>
                    <p>Manage your upcoming appointments here.</p>
                    <Link to="/doctor-appointments" className="btn-primary" style={{ display: 'inline-block', marginTop: '10px' }}>View Appointments</Link>
                </div>
                <div className="card">
                    <h3>Availability & Profile</h3>
                    <p>Update your schedule and profile details.</p>
                    <Link to="/doctor-profile" className="btn-primary" style={{ display: 'inline-block', marginTop: '10px' }}>Manage Profile</Link>
                </div>
                <div className="card">
                    <h3>Patient History</h3>
                    <p>View past consultations.</p>
                </div>
            </div>
        </div>
    );
};

export default DoctorDashboard;
