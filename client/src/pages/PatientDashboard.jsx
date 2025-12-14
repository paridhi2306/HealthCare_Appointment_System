import React from 'react';
import { Link } from 'react-router-dom';

const PatientDashboard = () => {
    return (
        <div style={{ padding: '20px' }}>
            <h1>Patient Dashboard</h1>
            <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
                <div className="card" style={{ border: '1px solid #ccc', padding: '1rem', borderRadius: '8px', minWidth: '200px' }}>
                    <h3>Book Appointment</h3>
                    <p>Find a doctor and book a slot.</p>
                    <Link to="/book-appointment" className="btn-primary" style={{ display: 'inline-block', marginTop: '10px' }}>Find a Doctor</Link>
                </div>
                <div className="card" style={{ border: '1px solid #ccc', padding: '1rem', borderRadius: '8px', minWidth: '200px' }}>
                    <h3>My Appointments</h3>
                    <p>View your upcoming schedule.</p>
                    <Link to="/my-appointments" className="btn-primary" style={{ display: 'inline-block', marginTop: '10px' }}>View Schedule</Link>
                </div>
            </div>
        </div>
    );
};

export default PatientDashboard;
