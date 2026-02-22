import { useState } from 'react';
import api from '../services/api';
import { Link } from 'react-router-dom';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post('/auth/forgot-password', { email });
      setMessage('✅ If that email exists, a reset link was sent.');
    } catch {
      setMessage('❌ Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full">
      <h2 className="text-xl sm:text-2xl font-bold text-center mb-6">Reset Password</h2>
      <p className="text-sm text-slate-500 text-center mb-6">
        Enter your email address and we'll send you a link to reset your password.
      </p>
      
      <form onSubmit={submit} className="space-y-6">
        <div>
          <label className="block text-sm font-semibold text-slate-700">Email Address</label>
          <input
            type="email"
            required
            placeholder="you@example.com"
            className="w-full mt-1.5 px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all outline-none bg-slate-50"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <button 
          disabled={loading}
          className="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold shadow-sm hover:bg-indigo-700 active:transform active:scale-[0.98] transition-all disabled:opacity-50"
        >
          {loading ? 'Sending...' : 'Send reset link'}
        </button>
      </form>

      {message && (
        <div className={`mt-6 p-4 rounded-lg text-sm text-center font-medium ${message.startsWith('✅') ? 'bg-green-50 text-green-700 border border-green-100' : 'bg-red-50 text-red-700 border border-red-100'}`}>
          {message}
        </div>
      )}

      <div className="mt-8 text-center">
        <Link to="/login" className="text-sm font-bold text-indigo-600 hover:underline">
          Back to Sign In
        </Link>
      </div>
    </div>
  );
};

export default ForgotPassword;
