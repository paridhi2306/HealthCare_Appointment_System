import { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthContext from '../context/AuthContext';
import '../styles/navbar.css';

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className="navbar">
            <div className="navbar-logo">
                <Link to="/">HealthCare</Link>
            </div>
            <div className="navbar-links">
                {user ? (
                    <>
                        <span>Welcome, {user.name} ({user.role})</span>
                        {user.role === 'patient' && <Link to="/patient-dashboard">Dashboard</Link>}
                        {user.role === 'doctor' && <Link to="/doctor-dashboard">Dashboard</Link>}
                        {user.role === 'admin' && <Link to="/admin-dashboard">Dashboard</Link>}
                        <button onClick={handleLogout} className="btn-logout">Logout</button>
                    </>
                ) : (
                    <>
                        <Link to="/login">Login</Link>
                        <Link to="/register">Register</Link>
                    </>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
