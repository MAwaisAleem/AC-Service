import React, { useState } from 'react';
import './Login.css';

const Login = ({ onLoginSuccess }) => {
  const [emailOrPhone, setEmailOrPhone] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    const trimmedEmail = emailOrPhone.trim();
    const trimmedPassword = password.trim();

    if (!trimmedEmail || !trimmedPassword) {
      alert('Please enter both email/phone and password!');
      return;
    }

    // On successful validation, call the callback to update login status
    if (onLoginSuccess) {
      onLoginSuccess();
    }
    // Here you could also call an API for authentication
  };

  const handleCreateAccount = (e) => {
    e.preventDefault();
    alert('Redirecting to account creation...');
  };

  return (
    <div className="login-wrapper">
      <div className="login-content">
        <div className="login-flex-div">
          <div className="login-name-content">
            <h1 className="login-logo">Client Login</h1>
            <p>Access your service dashboard</p>
          </div>
          <form onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Email or Phone Number"
              value={emailOrPhone}
              onChange={(e) => setEmailOrPhone(e.target.value)}
              required
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <button type="submit" className="login-btn">Log In</button>
            <a href="#" onClick={(e) => e.preventDefault()}>Forgot Password ?</a>
            <hr />
            <button
              type="button"
              className="create-account-btn"
              onClick={handleCreateAccount}
            >
              Create New Account
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;

