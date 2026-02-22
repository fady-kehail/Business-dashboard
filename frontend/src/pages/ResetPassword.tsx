import { useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import api from '../services/api';

const ResetPassword = () => {
  const [params] = useSearchParams();
  const token = params.get('token');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post(`/auth/reset-password/${token}`, { password });
      setMessage('✅ Password updated successfully. You can now login with your new password.');
    } catch {
      setMessage('❌ Invalid or expired token. Please request a new reset link.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full">
      <h2 className="text-xl sm:text-2xl font-bold text-center mb-6">New Password</h2>
      <p className="text-sm text-slate-500 text-center mb-6">
        Please enter a secure new password for your account.
      </p>

      <form onSubmit={submit} className="space-y-6">
        <div>
          <label className="block text-sm font-semibold text-slate-700">New Password</label>
          <input
            type="password"
            required
            placeholder="••••••••"
            className="w-full mt-1.5 px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all outline-none bg-slate-50"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <button 
          disabled={loading}
          className="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold shadow-sm hover:bg-indigo-700 active:transform active:scale-[0.98] transition-all disabled:opacity-50"
        >
          {loading ? 'Updating...' : 'Reset Password'}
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

export default ResetPassword;
