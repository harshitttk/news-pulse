import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import Title from '../components/Title';

const Login = () => {
  const [formData, setFormData] = useState({
    username: '',
    password: ''
  });
  const [loading, setLoading] = useState(false);
  const [clicked, setClicked] = useState(false); // Clicked state for animation
  const navigate = useNavigate();

  const { username, password } = formData;

  const onChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setClicked(true); // Set clicked state to true to trigger animation
    try {
      const registeredUser = JSON.parse(localStorage.getItem('mockUser') || 'null');
      const isTestUser = username === 'test' && password === 'test123';
      const isRegisteredUser =
        registeredUser &&
        registeredUser.username === username &&
        registeredUser.password === password;

      if (!isTestUser && !isRegisteredUser) {
        toast.error('Invalid username or password');
        return;
      }

      localStorage.setItem('mockSession', JSON.stringify({ username }));
      toast.success('Login successful!');
      navigate('/preferences');
    } catch {
      toast.error('An error occurred. Please try again.');
    }finally {
      setLoading(false); // Reset loading state
      setClicked(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 relative">
      <div className='absolute top-20'>
        <Title />
      </div>
      <div className="w-full max-w-md bg-white p-8 rounded-lg shadow-md">
        <h2 className="text-2xl font-bold text-center mb-6">Login</h2>
        <form onSubmit={onSubmit} className="space-y-4">
          <input
            type="text"
            name="username"
            value={username}
            onChange={onChange}
            placeholder="Username"
            className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
          <input
            type="password"
            name="password"
            value={password}
            onChange={onChange}
            placeholder="Password"
            className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
          <button
            type="submit"
            className={`w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors ${loading ? 'opacity-50 cursor-not-allowed' : ''} ${clicked ? 'clicked' : ''}`}
            disabled={loading} // Disable button when loading
            onClick={() => setClicked(true)}
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>
          <p className="text-sm text-center mt-4">
        Not registered yet?{" "}
        <Link to={"/register"} className="underline text-blue-600">
          Create an Account
        </Link>
      </p>
        </form>
      </div>
    </div>
  );
};

export default Login;
