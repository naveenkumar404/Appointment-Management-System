import React, { useState } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';

function Booking() {
  const { userId } = useParams();
  const [clientName, setClientName] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [date, setDate] = useState('');
  const [type, setType] = useState('Consultation');
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  const handleBook = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`/api/appointments/book/${userId}`, { clientName, clientEmail, date, type });
      setSuccess('Appointment booked!');
      setError('');
    } catch (err) {
      setError('Booking failed');
      setSuccess('');
    }
  };

  return (
    <div className="app-container">
      <div className="site-header">Appointment Scheduler</div>
      <div className="form-container">
        <h2>Book Appointment</h2>
        <form onSubmit={handleBook}>
          <input type="text" placeholder="Your Name" value={clientName} onChange={e => setClientName(e.target.value)} required />
          <input type="email" placeholder="Your Email" value={clientEmail} onChange={e => setClientEmail(e.target.value)} required />
          <input type="datetime-local" value={date} onChange={e => setDate(e.target.value)} required />
          <select value={type} onChange={e => setType(e.target.value)} required>
            <option value="Consultation">Consultation</option>
            <option value="Demo">Demo</option>
            <option value="Support">Support</option>
          </select>
          <button type="submit">Book</button>
        </form>
        {error && <p style={{color:'red'}}>{error}</p>}
        {success && <p style={{color:'green'}}>{success}</p>}
      </div>
    </div>
  );
}

export default Booking;
