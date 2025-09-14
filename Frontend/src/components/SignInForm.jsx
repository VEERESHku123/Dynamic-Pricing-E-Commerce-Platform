import React, { useState } from 'react';

const SignInForm = ({ onClose, onSwitchToSignUp, theme }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Please fill in all fields');
      return;
    }
    // Add your authentication logic here
    console.log('Signing in with:', email, password);
    onClose();
  };

  return (
    <div className="p-4">
      <h2 className="text-center mb-4" style={{ color: theme === 'dark-theme' ? 'white' : 'black' }}>
        Sign In
      </h2>
      
      {error && (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label 
            htmlFor="email" 
            className="form-label"
            style={{ color: theme === 'dark-theme' ? 'white' : 'black' }}
          >
            Email
          </label>
          <input
            type="email"
            className="form-control"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{
              backgroundColor: theme === 'dark-theme' ? '#3a3a3a' : 'white',
              color: theme === 'dark-theme' ? 'white' : 'black',
              border: theme === 'dark-theme' ? '1px solid #444' : '1px solid #ced4da'
            }}
            required
          />
        </div>
        
        <div className="mb-4">
          <label 
            htmlFor="password" 
            className="form-label"
            style={{ color: theme === 'dark-theme' ? 'white' : 'black' }}
          >
            Password
          </label>
          <input
            type="password"
            className="form-control"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{
              backgroundColor: theme === 'dark-theme' ? '#3a3a3a' : 'white',
              color: theme === 'dark-theme' ? 'white' : 'black',
              border: theme === 'dark-theme' ? '1px solid #444' : '1px solid #ced4da'
            }}
            required
          />
        </div>

        <button 
          type="submit" 
          className="btn w-100 mb-3"
          style={{
            backgroundColor: theme === 'dark-theme' ? '#4431D1' : '#0d6efd',
            color: 'white',
            padding: '10px',
            borderRadius: '5px'
          }}
        >
          Sign In
        </button>

        <div className="text-center mt-3">
          <p style={{ color: theme === 'dark-theme' ? '#aaa' : '#666' }}>
            Don't have an account?{' '}
            <button 
              type="button" 
              className="btn btn-link p-0"
              onClick={onSwitchToSignUp}
              style={{
                color: theme === 'dark-theme' ? '#7d9cff' : '#0d6efd',
                textDecoration: 'none'
              }}
            >
              Sign Up
            </button>
          </p>
        </div>
      </form>
    </div>
  );
};

export default SignInForm;