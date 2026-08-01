import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../services/api';
import { auth } from '../services/auth';

export const AuthPage = () => {
  const [mode, setMode] = useState<'login' | 'signup' | 'verify'>('login');
  const [loginForm, setLoginForm] = useState({ rollNumber: '', password: '' });
  const [signupForm, setSignupForm] = useState({ rollNumber: '', name: '', email: '', password: '' });
  const [otpForm, setOtpForm] = useState({ email: '', code: '' });
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (auth.getUser()) {
      navigate('/dashboard');
    }
  }, [navigate]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const result = await api.login(loginForm.rollNumber, loginForm.password);
      auth.setToken(result.token);
      auth.setUser(result.user);
      if (result.user.role === 'admin') {
        navigate('/admin');
      } else {
        navigate('/student');
      }
    } catch (err: any) {
      setMessage(err.message || 'Authentication failed');
    } finally {
      setLoading(false);
    }
  };

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.sendOtp({ email: signupForm.email, rollNumber: signupForm.rollNumber, name: signupForm.name });
      setOtpForm({ ...otpForm, email: signupForm.email });
      setMessage('OTP sent to your IIT Bhilai email. Enter it below to complete signup.');
      setMode('verify');
    } catch (err: any) {
      setMessage(err.message || 'Unable to send OTP');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const result = await api.verifyOtp({
        email: otpForm.email,
        code: otpForm.code,
        rollNumber: signupForm.rollNumber,
        name: signupForm.name,
        password: signupForm.password,
      });
      auth.setToken(result.token);
      auth.setUser(result.user);
      navigate('/student');
    } catch (err: any) {
      setMessage(err.message || 'OTP verification failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-cream px-4 py-24">
      <div className="w-full max-w-md rounded-3xl border border-ink/20 bg-white/90 p-8 shadow-xl">
        <div className="mb-6 flex items-center justify-between gap-2">
          <button onClick={() => setMode('login')} className={`w-1/2 rounded-full px-4 py-2 text-sm font-semibold ${mode === 'login' ? 'bg-maroon text-cream' : 'bg-cream text-ink'}`}>
            Login
          </button>
          <button onClick={() => setMode('signup')} className={`w-1/2 rounded-full px-4 py-2 text-sm font-semibold ${mode === 'signup' ? 'bg-maroon text-cream' : 'bg-cream text-ink'}`}>
            Signup
          </button>
        </div>
        {mode === 'login' && (
          <>
            <h1 className="display text-3xl mb-4">Login</h1>
            <p className="text-ink/70 mb-6">Enter your admin or student credentials.</p>
            {message ? <div className="mb-4 rounded bg-maroon/10 p-3 text-maroon">{message}</div> : null}
            <form onSubmit={handleLogin} className="grid gap-4">
              <input className="rounded border border-ink/20 p-3" placeholder="Roll number e.g. B23CS001" value={loginForm.rollNumber} onChange={(e) => setLoginForm({ ...loginForm, rollNumber: e.target.value })} required />
              <input className="rounded border border-ink/20 p-3" type="password" placeholder="Password" value={loginForm.password} onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })} required />
              <button className="btn-maroon py-3" type="submit" disabled={loading}>{loading ? 'Logging in…' : 'Login'}</button>
            </form>
          </>
        )}

        {mode === 'signup' && (
          <>
            <h1 className="display text-3xl mb-4">Student Signup</h1>
            <p className="text-ink/70 mb-6">Register with your IIT Bhilai email to get an OTP.</p>
            {message ? <div className="mb-4 rounded bg-maroon/10 p-3 text-maroon">{message}</div> : null}
            <form onSubmit={handleSendOtp} className="grid gap-4">
              <input className="rounded border border-ink/20 p-3" placeholder="Roll number e.g. B23CS001" value={signupForm.rollNumber} onChange={(e) => setSignupForm({ ...signupForm, rollNumber: e.target.value })} required />
              <input className="rounded border border-ink/20 p-3" placeholder="Full name" value={signupForm.name} onChange={(e) => setSignupForm({ ...signupForm, name: e.target.value })} required />
              <input className="rounded border border-ink/20 p-3" type="email" placeholder="IIT Bhilai email" value={signupForm.email} onChange={(e) => setSignupForm({ ...signupForm, email: e.target.value })} required />
              <input className="rounded border border-ink/20 p-3" type="password" placeholder="Password" value={signupForm.password} onChange={(e) => setSignupForm({ ...signupForm, password: e.target.value })} required />
              <button className="btn-maroon py-3" type="submit" disabled={loading}>{loading ? 'Sending OTP…' : 'Send OTP'}</button>
            </form>
          </>
        )}

        {mode === 'verify' && (
          <>
            <h1 className="display text-3xl mb-4">Verify OTP</h1>
            <p className="text-ink/70 mb-6">Enter the code sent to your IIT Bhilai email.</p>
            {message ? <div className="mb-4 rounded bg-maroon/10 p-3 text-maroon">{message}</div> : null}
            <form onSubmit={handleVerifyOtp} className="grid gap-4">
              <input className="rounded border border-ink/20 p-3" type="email" placeholder="Email" value={otpForm.email} disabled />
              <input className="rounded border border-ink/20 p-3" placeholder="OTP code" value={otpForm.code} onChange={(e) => setOtpForm({ ...otpForm, code: e.target.value })} required />
              <button className="btn-maroon py-3" type="submit" disabled={loading}>{loading ? 'Verifying…' : 'Verify OTP & Signup'}</button>
            </form>
          </>
        )}
      </div>
    </div>
  );
};
