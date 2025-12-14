import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import AuthContext from '../context/AuthContext';
import '../styles/appointments.css'; // Reusing table/list styles

const UserManagement = () => {
    const [users, setUsers] = useState([]);
    const { user } = useContext(AuthContext);

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        try {
            const token = JSON.parse(localStorage.getItem('userInfo')).token;
            const config = { headers: { Authorization: `Bearer ${token}` } };
            const { data } = await axios.get('http://localhost:5000/api/users', config);
            setUsers(data);
        } catch (error) {
            console.error(error);
        }
    };

    const toggleStatus = async (id, currentStatus) => {
        try {
            const newStatus = currentStatus === 'active' ? 'blocked' : 'active';
            const token = JSON.parse(localStorage.getItem('userInfo')).token;
            const config = { headers: { Authorization: `Bearer ${token}` } };
            await axios.put(`http://localhost:5000/api/users/${id}/status`, { status: newStatus }, config);
            fetchUsers();
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <div className="appointment-container">
            <h2>User Management</h2>
            <div className="appointments-grid">
                {users.map(u => (
                    <div key={u._id} className="appointment-card-item" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div>
                            <h4>{u.name} ({u.role})</h4>
                            <p>{u.email}</p>
                            <span className={`status-badge ${u.status === 'active' ? 'confirmed' : 'cancelled'}`}>{u.status}</span>
                        </div>
                        <div>
                            {u.role !== 'admin' && (
                                <button
                                    className={`btn-sm ${u.status === 'active' ? 'btn-cancel' : 'btn-confirm'}`}
                                    onClick={() => toggleStatus(u._id, u.status)}
                                >
                                    {u.status === 'active' ? 'Block' : 'Activate'}
                                </button>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default UserManagement;
