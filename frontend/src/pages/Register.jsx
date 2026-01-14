import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function Register() {
  const [email, setEmail] = useState('');
  const [msg, setMsg] = useState('');
  const navigate = useNavigate();

  async function handleSendOTP(e) {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:5000/api/auth/send-otp', { email });
      setMsg(res.data.message);
      navigate('/verify', { state: { email } });
    } catch (err) {
      setMsg(err.response?.data?.message || 'Error sending OTP');
    }
  }

  return (
    <div style={{ textAlign: 'center', marginTop: 50 }}>
      <h2>Email OTP Verification</h2>
      <form onSubmit={handleSendOTP}>
        <input
          type="email"
          placeholder="Enter email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          required
        />
        <button type="submit">Send OTP</button>
      </form>
      <p>{msg}</p>
    </div>
  );
}
