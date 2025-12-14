import { useState, useEffect, useContext, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import io from 'socket.io-client';
import AuthContext from '../context/AuthContext';
import '../styles/chat.css';

const ENDPOINT = 'http://localhost:5000';

const ChatRoom = () => {
    const { id: appointmentId } = useParams();
    const navigate = useNavigate();
    const { user } = useContext(AuthContext);
    const [messages, setMessages] = useState([]);
    const [newMessage, setNewMessage] = useState('');
    const [socketConnected, setSocketConnected] = useState(false);
    const [appointment, setAppointment] = useState(null);
    const messagesEndRef = useRef(null);
    const socket = useRef(null);

    useEffect(() => {
        fetchMessages();
        fetchAppointmentDetails();
    }, [appointmentId]);

    useEffect(() => {
        // Only connect if appointment is loaded and status is valid
        if (appointment && (appointment.status === 'scheduled' || appointment.status === 'confirmed')) {
            socket.current = io(ENDPOINT);
            socket.current.emit('setup', user);
            socket.current.on('connected', () => setSocketConnected(true));
            socket.current.emit('join chat', appointmentId);

            socket.current.on('message received', (newMessageReceived) => {
                if (newMessageReceived.appointmentId === appointmentId) {
                    setMessages(prev => [...prev, newMessageReceived]);
                }
            });
        }

        return () => {
            if (socket.current) {
                socket.current.disconnect();
                socket.current = null;
                setSocketConnected(false);
            }
        };
    }, [user, appointmentId, appointment?.status]);

    const fetchMessages = async () => {
        try {
            const token = JSON.parse(localStorage.getItem('userInfo')).token;
            const config = { headers: { Authorization: `Bearer ${token}` } };
            const { data } = await axios.get(`http://localhost:5000/api/chat/${appointmentId}`, config);
            setMessages(data);
        } catch (error) {
            console.error(error);
        }
    };

    const fetchAppointmentDetails = async () => {
        try {
            const token = JSON.parse(localStorage.getItem('userInfo')).token;
            const config = { headers: { Authorization: `Bearer ${token}` } };
            const { data } = await axios.get(`http://localhost:5000/api/appointments/${appointmentId}`, config);
            setAppointment(data);
        } catch (error) {
            console.error(error);
        }
    };

    const endAppointment = async () => {
        if (window.confirm('Are you sure you want to end this appointment?')) {
            try {
                // Disconnect socket immediately
                if (socket.current) {
                    socket.current.disconnect();
                }

                const token = JSON.parse(localStorage.getItem('userInfo')).token;
                const config = { headers: { Authorization: `Bearer ${token}` } };
                await axios.put(`http://localhost:5000/api/appointments/${appointmentId}/status`, { status: 'completed' }, config);
                navigate('/doctor-appointments');
            } catch (error) {
                console.error(error);
                alert('Failed to end appointment');
            }
        }
    };

    const sendMessage = (e) => {
        e.preventDefault();
        if (newMessage.trim() && socketConnected) {
            const messageData = {
                appointmentId,
                senderId: user._id,
                message: newMessage
            };

            // Optimistic update
            setMessages([...messages, messageData]);
            socket.current.emit('new message', messageData);
            setNewMessage('');
        }
    };

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    return (
        <div className="chat-container">
            <div className="chat-box">
                <div className="chat-header">
                    <div className="header-info">
                        <h3>
                            {appointment ? (
                                user.role === 'doctor'
                                    ? `Chat with ${appointment.patientId?.name}`
                                    : `Chat with Dr. ${appointment.doctorId?.name}`
                            ) : 'Appointment Chat'}
                        </h3>
                        {socketConnected ? <span className="online-indicator">Connected</span> : <span>Connecting...</span>}
                    </div>
                    {user.role === 'doctor' && (
                        <button className="btn-sm btn-danger" onClick={endAppointment} style={{ marginLeft: 'auto' }}>
                            End Appointment
                        </button>
                    )}
                </div>
                <div className="messages-list">
                    {messages.map((msg, index) => (
                        <div
                            key={index}
                            className={`message-item ${msg.senderId._id === user._id || msg.senderId === user._id ? 'my-message' : 'other-message'}`}
                        >
                            <div className="message-content">
                                {msg.message}
                            </div>
                        </div>
                    ))}
                    <div ref={messagesEndRef} />
                </div>
                <form className="chat-input" onSubmit={sendMessage}>
                    <input
                        type="text"
                        placeholder="Type a message..."
                        value={newMessage}
                        onChange={(e) => setNewMessage(e.target.value)}
                        disabled={!socketConnected}
                    />
                    <button type="submit" className="btn-primary" disabled={!socketConnected}>Send</button>
                </form>
            </div>
        </div>
    );
};

export default ChatRoom;
