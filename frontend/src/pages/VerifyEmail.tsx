import { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import api from '../services/api';

const VerifyEmail = () => {
  const [params] = useSearchParams();
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading');
  const [message, setMessage] = useState('Verifying your email address...');
  const token = params.get('token');

  useEffect(() => {
    const verify = async () => {
      try {
        await api.get(`/auth/verify-email/${token}`);
        setStatus('success');
        setMessage('✅ Your email has been verified successfully.');
      } catch (err: any) {
        setStatus('error');
        setMessage('❌ Verification failed. The link might be invalid or expired.');
      }
    };
    if (token) verify();
    else {
      setStatus('error');
      setMessage('❌ Missing verification token.');
    }
  }, [token]);

  return (
    <div className="w-full text-center">
      <h2 className="text-xl sm:text-2xl font-bold mb-6">Email Verification</h2>
      
      <div className={`p-6 rounded-xl border font-medium ${
        status === 'loading' ? 'bg-indigo-50 text-indigo-700 border-indigo-100' :
        status === 'success' ? 'bg-green-50 text-green-700 border-green-100' :
        'bg-red-50 text-red-700 border-red-100'
      }`}>
        {status === 'loading' && (
          <div className="flex flex-col items-center gap-4">
            <svg className="animate-spin h-8 w-8 text-indigo-600" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
            </svg>
            <p>{message}</p>
          </div>
        )}
        {status !== 'loading' && <p>{message}</p>}
      </div>

      <div className="mt-8">
        <Link 
          to="/login" 
          className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-semibold rounded-lg shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 transition-all"
        >
          {status === 'success' ? 'Go to Login' : 'Back to Login'}
        </Link>
      </div>
    </div>
  );
};

export default VerifyEmail;
