import { Link } from 'react-router-dom';

const AdminDashboard = () => {
    return (
        <div style={{ padding: '20px' }}>
            <h1>Admin Dashboard</h1>
            <div className="dashboard-grid">
                <div className="card">
                    <h3>User Management</h3>
                    <p>View and manage all users.</p>
                    <Link to="/admin-users" className="btn-primary" style={{ display: 'inline-block', marginTop: '10px' }}>Manage Users</Link>
                </div>
                <div className="card">
                    <h3>All Appointments</h3>
                    <p>View all system appointments.</p>
                    <Link to="/admin-appointments" className="btn-primary" style={{ display: 'inline-block', marginTop: '10px' }}>View Appointments</Link>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
