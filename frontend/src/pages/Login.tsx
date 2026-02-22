import React, { useState } from 'react';
import api from '../services/api';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const DEMO_EMAIL = 'demo@dashboard.com';
const DEMO_PASSWORD = 'Demo123!';

const Login: React.FC = () => {
  const { login } = useAuth();
  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [demoLoading, setDemoLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const endpoint = isRegister ? '/auth/register' : '/auth/login';
      const payload = isRegister ? { name, email, password } : { email, password };
      const res = await api.post(endpoint, payload);

      if (isRegister) {
        setIsRegister(false);
      } else {
        const { token, user } = res.data;
        login(user, token);
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'Authentication failed');
    } finally {
      setLoading(false);
    }
  };

  const handleDemoLogin = async () => {
    setDemoLoading(true);
    setError('');
    try {
      const res = await api.post('/auth/login', {
        email: DEMO_EMAIL,
        password: DEMO_PASSWORD,
      });
      const { token, user } = res.data;
      login(user, token);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Demo login failed');
    } finally {
      setDemoLoading(false);
    }
  };

  return (
    <div className="w-full">
      <h2 className="text-xl sm:text-2xl font-bold text-center mb-4 sm:mb-6">
        {isRegister ? 'Create Account' : 'Sign In'}
      </h2>

      {error && (
        <div className="mb-3 sm:mb-4 text-red-600 text-sm text-center font-medium bg-red-50 py-2 rounded-lg border border-red-100">{error}</div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        {isRegister && (
          <div>
            <label className="block text-sm font-semibold text-slate-700">Full Name</label>
            <input
              type="text"
              required
              placeholder="John Doe"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full mt-1.5 px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all outline-none bg-slate-50"
            />
          </div>
        )}

        <div>
          <label className="block text-sm font-semibold text-slate-700">Email Address</label>
          <input
            type="email"
            required
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full mt-1.5 px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all outline-none bg-slate-50"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700">Password</label>
          <input
            type="password"
            required
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full mt-1.5 px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all outline-none bg-slate-50"
          />
        </div>

        <button
          type="submit"
          disabled={loading || demoLoading}
          className="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold shadow-sm hover:bg-indigo-700 active:transform active:scale-[0.98] transition-all disabled:opacity-50"
        >
          {loading ? (
            <div className="flex items-center justify-center gap-2">
              <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
              Processing...
            </div>
          ) : isRegister ? 'Register' : 'Login'}
        </button>
      </form>

      {!isRegister && (
        <div className="mt-6">
          <div className="relative flex items-center">
            <div className="flex-grow border-t border-slate-200" />
            <span className="mx-3 text-xs text-slate-400 font-medium uppercase tracking-wider">or try a demo</span>
            <div className="flex-grow border-t border-slate-200" />
          </div>

          <button
            type="button"
            onClick={handleDemoLogin}
            disabled={loading || demoLoading}
            className="mt-4 w-full flex items-center justify-center gap-2 border-2 border-indigo-500 text-indigo-600 font-bold py-3 rounded-lg hover:bg-indigo-50 active:transform active:scale-[0.98] transition-all disabled:opacity-50 group"
          >
            {demoLoading ? (
              <>
                <svg className="animate-spin h-5 w-5 text-indigo-600" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                Connecting…
              </>
            ) : (
              <>
                <svg className="h-5 w-5 group-hover:animate-pulse" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                </svg>
                Use Demo Account
              </>
            )}
          </button>
          <p className="mt-2 text-center text-xs text-slate-500 font-medium">
            Read-only access · Instant setup
          </p>
        </div>
      )}

      <div className="text-center text-sm mt-6 space-y-3">
        {isRegister ? (
          <p className="text-slate-600">
            Already have an account?{' '}
            <button type="button" onClick={() => setIsRegister(false)} className="text-indigo-600 font-bold hover:underline">
              Sign in
            </button>
          </p>
        ) : (
          <>
            <p className="text-slate-600">
              Don't have an account?{' '}
              <button type="button" onClick={() => setIsRegister(true)} className="text-indigo-600 font-bold hover:underline">
                Create one
              </button>
            </p>
            <p className="block pt-2">
              <Link to="/forgot-password" opacity-70 className="font-semibold text-indigo-600 hover:text-indigo-700 transition-colors">
                Forgot your password?
              </Link>
            </p>
          </>
        )}
      </div>
    </div>
  );
};

export default Login;
