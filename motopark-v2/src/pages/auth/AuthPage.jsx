import { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Mail, ArrowLeft, ShieldCheck, KeyRound, UserPlus } from 'lucide-react';
import Button from '@/components/ui/Button.jsx';
import Field from '@/components/ui/Field.jsx';
import GoogleSignIn from '@/features/auth/GoogleSignIn.jsx';
import { useAuth } from '@/contexts/AuthContext.jsx';
import logoBadge from '@/assets/images/logo-badge.png';
import styles from './AuthPage.module.css';

const GOOGLE_ENABLED = Boolean(import.meta.env.VITE_GOOGLE_CLIENT_ID);

/**
 * AuthPage `/login` — Supports Google Sign-In, One-Time Email Code (OTP),
 * Email/Password Sign-In, and Account Creation against real backend endpoints.
 */
export default function AuthPage() {
  const { isAuthed, sendOtp, verifyOtp, login, register, loginWithGoogle } = useAuth();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const redirectTo = params.get('redirect') || '/account';

  const [mode, setMode] = useState('otp'); // 'otp' | 'password' | 'register'
  const [otpStep, setOtpStep] = useState('email'); // 'email' | 'code'
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [info, setInfo] = useState('');

  useEffect(() => {
    if (isAuthed) navigate(redirectTo, { replace: true });
  }, [isAuthed, navigate, redirectTo]);

  const switchMode = (next) => {
    setMode(next);
    setError('');
    setInfo('');
  };

  const fail = (e) => setError(e?.message || 'Something went wrong. Please try again.');

  const handleGoogle = useCallback(
    async (credential) => {
      setError('');
      setLoading(true);
      try {
        await loginWithGoogle(credential);
        navigate(redirectTo, { replace: true });
      } catch (err) {
        setError(err?.message || 'Google sign-in failed. Please try again.');
      } finally {
        setLoading(false);
      }
    },
    [loginWithGoogle, navigate, redirectTo],
  );

  const googleError = useCallback((msg) => setError(msg), []);

  const requestCode = async (e) => {
    e.preventDefault();
    setError('');
    setInfo('');
    setLoading(true);
    try {
      await sendOtp(email.trim());
      setOtpStep('code');
      setInfo(`We emailed a 6-digit login code to ${email.trim()}.`);
    } catch (err) {
      fail(err);
    } finally {
      setLoading(false);
    }
  };

  const confirmCode = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await verifyOtp({ email: email.trim(), otp: otp.trim() });
      navigate(redirectTo, { replace: true });
    } catch (err) {
      fail(err);
    } finally {
      setLoading(false);
    }
  };

  const handlePasswordLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login({ email: email.trim(), password });
      navigate(redirectTo, { replace: true });
    } catch (err) {
      fail(err);
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setError('');
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    setLoading(true);
    try {
      await register({ name: name.trim(), email: email.trim(), password });
      navigate(redirectTo, { replace: true });
    } catch (err) {
      fail(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`container section ${styles.wrap}`}>
      <Helmet>
        <title>Sign In — MotoPark</title>
        <meta name="robots" content="noindex" />
      </Helmet>

      <div className={styles.card}>
        <div className={styles.cardHead}>
          <Link to="/" className={styles.brand} aria-label="MotoPark Home">
            <img src={logoBadge} alt="" width="40" height="40" />
          </Link>
          <p className={styles.eyebrow}>Rider Account</p>
          <h1 className={styles.title}>
            {mode === 'register' ? 'Create Your Account' : 'Sign In to MotoPark'}
          </h1>
          <p className={styles.sub}>
            Track orders, manage saved delivery addresses, and sync your gear wishlist.
          </p>
        </div>

        <div className={styles.tabs} role="tablist" aria-label="Sign in method">
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'otp'}
            className={`${styles.tab} ${mode === 'otp' ? styles.tabActive : ''}`}
            onClick={() => switchMode('otp')}
          >
            Email Code
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'password'}
            className={`${styles.tab} ${mode === 'password' ? styles.tabActive : ''}`}
            onClick={() => switchMode('password')}
          >
            Password
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'register'}
            className={`${styles.tab} ${mode === 'register' ? styles.tabActive : ''}`}
            onClick={() => switchMode('register')}
          >
            Register
          </button>
        </div>

        {error && (
          <p className={styles.error} role="alert">
            {error}
          </p>
        )}
        {info && !error && (
          <p className={styles.info} role="status">
            {info}
          </p>
        )}

        {GOOGLE_ENABLED && (
          <>
            <GoogleSignIn onCredential={handleGoogle} onError={googleError} />
            <div className={styles.divider}>
              <span>or continue with email</span>
            </div>
          </>
        )}

        {mode === 'otp' &&
          (otpStep === 'email' ? (
            <form onSubmit={requestCode} className={styles.form}>
              <Field
                id="otp-email"
                label="Email Address"
                type="email"
                placeholder="you@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                required
              />
              <Button type="submit" variant="primary" size="lg" className={styles.submit} disabled={loading}>
                <Mail size={16} strokeWidth={2} aria-hidden="true" />
                {loading ? 'Sending Code…' : 'Email Me a Login Code'}
              </Button>
            </form>
          ) : (
            <form onSubmit={confirmCode} className={styles.form}>
              <button
                type="button"
                className={styles.back}
                onClick={() => {
                  setOtpStep('email');
                  setInfo('');
                  setOtp('');
                }}
              >
                <ArrowLeft size={14} strokeWidth={2} aria-hidden="true" /> Use a different email
              </button>
              <Field
                id="otp-code"
                label="Enter 6-Digit Code"
                type="text"
                inputMode="numeric"
                autoComplete="one-time-code"
                maxLength={6}
                controlClassName={styles.code}
                placeholder="••••••"
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                required
              />
              <Button
                type="submit"
                variant="primary"
                size="lg"
                className={styles.submit}
                disabled={loading || otp.length < 6}
              >
                {loading ? 'Verifying…' : 'Verify & Sign In'}
              </Button>
            </form>
          ))}

        {mode === 'password' && (
          <form onSubmit={handlePasswordLogin} className={styles.form}>
            <Field
              id="login-email"
              label="Email Address"
              type="email"
              placeholder="you@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              required
            />
            <Field
              id="login-password"
              label="Password"
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              required
            />
            <Button type="submit" variant="primary" size="lg" className={styles.submit} disabled={loading}>
              <KeyRound size={16} strokeWidth={2} aria-hidden="true" />
              {loading ? 'Signing In…' : 'Sign In'}
            </Button>
          </form>
        )}

        {mode === 'register' && (
          <form onSubmit={handleRegister} className={styles.form}>
            <Field
              id="reg-name"
              label="Full Name"
              type="text"
              placeholder="Rider name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              autoComplete="name"
              required
            />
            <Field
              id="reg-email"
              label="Email Address"
              type="email"
              placeholder="you@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              required
            />
            <Field
              id="reg-password"
              label="Password (min 6 chars)"
              type="password"
              placeholder="Create a password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="new-password"
              minLength={6}
              required
            />
            <Button type="submit" variant="primary" size="lg" className={styles.submit} disabled={loading}>
              <UserPlus size={16} strokeWidth={2} aria-hidden="true" />
              {loading ? 'Creating Account…' : 'Create Account'}
            </Button>
          </form>
        )}

        <p className={styles.assurance}>
          <ShieldCheck size={14} strokeWidth={2} aria-hidden="true" />
          Encrypted session · No spam, ever
        </p>

        <p className={styles.legal}>
          By continuing you agree to our <Link to="/terms">Terms</Link> and{' '}
          <Link to="/privacy-policy">Privacy Policy</Link>.
        </p>
      </div>
    </div>
  );
}
