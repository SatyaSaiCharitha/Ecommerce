import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { useAuth } from '../../hooks/useAuth';
import { login } from '../../services/authApi';
import { setCredentials } from '../../store/slices/authSlice';
import toast from 'react-hot-toast';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { search } = useLocation();
  const { isAuthenticated } = useAuth();

  const redirect = new URLSearchParams(search).get('redirect') || '/';

  useEffect(() => {
    if (isAuthenticated) navigate(redirect);
  }, [isAuthenticated, navigate, redirect]);

  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const res = await login({ email, password });
      dispatch(setCredentials(res));
      toast.success('Login successful!');
      navigate(redirect);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Invalid credentials');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 bg-white p-8 border border-gray-100 rounded-xl shadow-lg">
      <h1 className="text-2xl font-bold mb-6 text-center text-gray-800">Sign In</h1>
      <form onSubmit={submitHandler} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">Email</label>
          <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary p-2 border" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Password</label>
          <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary p-2 border" />
        </div>
        <button disabled={loading} type="submit" className="w-full bg-primary text-white py-2 px-4 rounded-md hover:bg-blue-700 disabled:bg-gray-400">
          {loading ? 'Signing In...' : 'Sign In'}
        </button>
      </form>
      <div className="mt-4 text-sm text-center">
        New Customer? <Link to={redirect ? `/register?redirect=${redirect}` : '/register'} className="text-primary hover:underline">Register</Link>
      </div>
    </div>
  );
};

export default Login;