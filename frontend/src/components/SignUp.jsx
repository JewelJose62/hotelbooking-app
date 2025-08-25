



import React, { useState } from 'react';
import { FaTimes } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
// import { GoogleLogin } from '@react-oauth/google';
// import * as jwt_decode from 'jwt-decode';

export default function SignUp({ onClose }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  // Regular signup
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch('http://localhost:4000/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password }),
      });

      const data = await res.json();

      if (res.ok) {
        alert('Account created successfully!');
        localStorage.setItem('token', data.token);
        navigate('/login');
      } else {
        alert(data.message || 'Signup failed');
      }
    } catch (err) {
      console.error(err);
      alert('Something went wrong');
    }
  };

  // Google signup/login
//   const handleGoogleLogin = async (credentialResponse) => {
//     try {
//      const decoded = jwt_decode(credentialResponse.credential);
// console.log('Google User Info:', decoded);


//       const res = await fetch('http://localhost:4000/api/auth/google', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({ token: credentialResponse.credential }),
//       });

//       const data = await res.json();

//       if (res.ok) {
//         localStorage.setItem('token', data.token);
//         alert('Logged in with Google!');
//         navigate('/'); // redirect after login
//       } else {
//         alert(data.message || 'Google login failed');
//       }
//     } catch (err) {
//       console.error(err);
//       alert('Something went wrong with Google login');
//     }
//   };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="relative w-full max-w-sm rounded-lg bg-white border border-gray-200 p-6 shadow-md">
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-400 hover:text-gray-700 text-xl"
        >
          <FaTimes />
        </button>

        <h1 className="mb-6 text-center text-2xl font-semibold">Create New Account</h1>

        <form onSubmit={handleSubmit}>
          {/* Name Input */}
          <div className="mb-4">
            <label htmlFor="name" className="mb-1 block text-sm text-gray-500">Name</label>
            <input
              type="text"
              id="name"
              placeholder="Your Name"
              className="py-2 w-full rounded border border-gray-300 bg-gray-50 px-3 text-gray-700 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          {/* Email Input */}
          <div className="mb-4">
            <label htmlFor="email" className="mb-1 block text-sm text-gray-500">Email</label>
            <input
              type="email"
              id="email"
              placeholder="name@example.com"
              autoComplete="email"
              className="py-2 w-full rounded border border-gray-300 bg-gray-50 px-3 text-gray-700 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          {/* Password Input */}
          <div className="mb-4">
            <label htmlFor="password" className="mb-1 block text-sm text-gray-500">Password</label>
            <input
              type="password"
              id="password"
              placeholder="Password"
              autoComplete="new-password"
              className="py-2 w-full rounded border border-gray-300 bg-gray-50 px-3 text-gray-700 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button
            type="submit"
            className="py-2.5 w-full rounded bg-indigo-600 text-white font-medium hover:bg-indigo-700 transition"
          >
            Create Account
          </button>
        </form>

        {/* Social login section */}
        {/* <div className="relative my-6 text-center">
          <span className="relative z-10 bg-white px-3 text-gray-400 text-sm">Or continue with</span>
          <div className="absolute top-1/2 left-0 h-px w-full bg-gray-300 -z-0"></div>
        </div>

        <div className="flex justify-center">
          <GoogleLogin
            onSuccess={handleGoogleLogin}
            onError={() => alert('Google login failed')}
          />
        </div> */}

        {/* <p className="mt-6 text-center text-sm text-gray-500">
          By signing up, you agree to our{' '}
          <a href="#" className="underline text-indigo-500">Terms</a> and{' '}
          <a href="#" className="underline text-indigo-500">Privacy Policy</a>.
        </p> */}
      </div>
    </div>
  );
}
