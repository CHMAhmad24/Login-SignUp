import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post('http://localhost:8000/api/users/l', {
        email,
        password,
      });

      if (res.data.success) {
        // Successful login -> redirect to dummy page
        navigate('/dummy');
      } else {
        alert(res.data.message || 'Login failed');
      }
    } catch (error) {
      const errMsg =
        error.response?.data?.message || 'Error connecting to server';
      alert(errMsg);
    }
  };

  return (
    <div className="form_box Login">
      <form onSubmit={handleSubmit}>
        <h1>Login</h1>
        <div className="input_box">
          <input
            type="text"
            placeholder="Email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div className="input_box">
          <input
            type="password"
            placeholder="Password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        <div className="forgot_link">
          <a href="#">Forgot Password</a>
        </div>
        <button type="submit" className="BTN">Login</button>
        <p>or Login With Social Platforms</p>
      </form>
    </div>
  );
}

export default Login;
