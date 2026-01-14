import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import axios from 'axios';

export default function Verify() {
  const loc = useLocation();
  const email = loc.state?.email || '';
  const [otp, setOtp] = useState('');
  const [msg, setMsg] = useState('');

  async function handleVerify(e) {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:5000/api/auth/verify-otp', { email, otp });
      setMsg(res.data.message);
    } catch (err) {
      setMsg(err.response?.data?.message || 'Error verifying');
    }
  }

  return (
    <div style={{ textAlign: 'center', marginTop: 50 }}>
      <h2>Verify OTP</h2>
      <p>Email: {email}</p>
      <form onSubmit={handleVerify}>
        <input
          type="text"
          placeholder="Enter OTP"
          value={otp}
          onChange={e => setOtp(e.target.value)}
          required
        />
        <button type="submit">Verify</button>
      </form>
      <p>{msg}</p>
    </div>
  );
}
