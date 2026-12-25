import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Mail, Shield, LogOut, Package, MapPin } from 'lucide-react';
import PageHeader from '../components/layout/PageHeader.jsx';
import Reveal from '../components/motion/Reveal.jsx';
import { useAuth } from '../contexts/AuthContext.jsx';
import { useToast } from '../contexts/ToastContext.jsx';

export default function Account() {
  const { user, isSignedIn, signIn, signOut } = useAuth();
  const toast = useToast();

  if (isSignedIn) return <SignedIn user={user} onSignOut={() => { signOut(); toast('Signed out'); }} />;

  return <SignInFlow onSignedIn={(email) => { signIn({ email }); toast('Welcome back'); }} />;
}

/* ----------------------- Sign-in OTP flow ------------------------ */

function SignInFlow({ onSignedIn }) {
  const [step, setStep] = useState('email');
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');

  const sendOtp = (e) => {
    e?.preventDefault();
    setError('');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Enter a valid email address.');
      return;
    }
    setSending(true);
    // Fake network delay to feel real
    setTimeout(() => {
      setSending(false);
      setStep('code');
    }, 700);
  };

  const verify = (e) => {
    e?.preventDefault();
    setError('');
    if (!/^\d{6}$/.test(code)) {
      setError('Enter the 6-digit code.');
      return;
    }
    setSending(true);
    setTimeout(() => {
      setSending(false);
      onSignedIn(email);
    }, 500);
  };

  return (
    <>
      <PageHeader
        eyebrow={step === 'email' ? 'Account · Sign in' : `Verify · ${email}`}
        title={step === 'email' ? 'Welcome back.' : 'Check your email.'}
        lead={
          step === 'email'
            ? "Sign in with your email — we'll send you a one-time code. No passwords to remember."
            : `We sent a 6-digit code to ${email}. It expires in 10 minutes.`
        }
      />

      <section className="mp-section" style={{ padding: 'var(--sp-7) 0 var(--sp-11)' }}>
        <div className="container" style={{ maxWidth: 440 }}>
          <Reveal>
            {step === 'email' ? (
              <form onSubmit={sendOtp} style={{ display: 'grid', gap: 'var(--sp-4)' }}>
                <label style={{ display: 'grid', gap: 'var(--sp-2)' }}>
                  <span className="caption">Email</span>
                  <div style={{ position: 'relative' }}>
                    <Mail
                      size={16}
                      strokeWidth={1.5}
                      color="var(--fg-dim)"
                      style={{ position: 'absolute', top: '50%', left: 'var(--sp-4)', transform: 'translateY(-50%)' }}
                    />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@email.com"
                      autoFocus
                      style={{
                        width: '100%',
                        padding: 'var(--sp-4) var(--sp-4) var(--sp-4) calc(var(--sp-4) * 2 + 16px)',
                        background: 'transparent',
                        border: '1px solid var(--border-strong)',
                        borderRadius: '2px',
                        color: 'var(--fg)',
                        fontFamily: 'inherit',
                        fontSize: 'var(--fs-body)',
                      }}
                    />
                  </div>
                </label>
                {error ? <ErrorNote>{error}</ErrorNote> : null}
                <button type="submit" className="btn btn-primary" disabled={sending} style={{ justifyContent: 'center' }}>
                  {sending ? 'Sending…' : (<>Send one-time code <ArrowUpRight size={18} strokeWidth={1.5} /></>)}
                </button>
                <DemoNote>
                  Demo mode · no email is actually sent. Any 6-digit code will verify.
                </DemoNote>
              </form>
            ) : (
              <form onSubmit={verify} style={{ display: 'grid', gap: 'var(--sp-4)' }}>
                <OtpInput value={code} onChange={setCode} />
                {error ? <ErrorNote>{error}</ErrorNote> : null}
                <button type="submit" className="btn btn-primary" disabled={sending || code.length < 6} style={{ justifyContent: 'center' }}>
                  {sending ? 'Verifying…' : (<>Verify & sign in <ArrowUpRight size={18} strokeWidth={1.5} /></>)}
                </button>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <button
                    type="button"
                    className="caption"
                    onClick={() => { setStep('email'); setCode(''); setError(''); }}
                    style={{ color: 'var(--fg-muted)' }}
                  >
                    ← Different email
                  </button>
                  <button
                    type="button"
                    className="caption"
                    onClick={() => sendOtp()}
                    style={{ color: 'var(--accent)' }}
                  >
                    Resend code
                  </button>
                </div>
                <DemoNote>
                  Demo mode · enter any 6 digits (e.g. 123456) to sign in.
                </DemoNote>
              </form>
            )}
          </Reveal>
        </div>
      </section>
    </>
  );
}

/* ----------------------- Signed-in dashboard ------------------------ */

function SignedIn({ user, onSignOut }) {
  return (
    <>
      <PageHeader
        eyebrow="Account"
        title={`Hey ${user.name}.`}
        lead={`Signed in as ${user.email}.`}
      />
      <section className="mp-section" style={{ padding: 'var(--sp-7) 0 var(--sp-11)' }}>
        <div
          className="container"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: 'var(--sp-5)',
          }}
        >
          <AccountTile icon={<Package size={20} strokeWidth={1.5} />} title="Orders" body="No orders yet — your first one will show up here." to="/store" ctaLabel="Start shopping" />
          <AccountTile icon={<MapPin size={20} strokeWidth={1.5} />} title="Addresses" body="Save delivery addresses so checkout is one tap." />
          <AccountTile icon={<Shield size={20} strokeWidth={1.5} />} title="Security" body="Passwordless sign-in with email OTP. No stored passwords on your account." />
          <AccountTile
            icon={<LogOut size={20} strokeWidth={1.5} />}
            title="Session"
            body={`Signed in via email. Your session lives in this browser only.`}
            action={<button onClick={onSignOut} className="btn btn-ghost">Sign out</button>}
          />
        </div>
      </section>
    </>
  );
}

function AccountTile({ icon, title, body, to, ctaLabel, action }) {
  return (
    <Reveal>
      <div
        style={{
          padding: 'var(--sp-5)',
          border: '1px solid var(--border)',
          borderRadius: '2px',
          display: 'grid',
          gap: 'var(--sp-3)',
          minHeight: 180,
          alignContent: 'start',
        }}
      >
        <span style={{ color: 'var(--accent)' }}>{icon}</span>
        <div style={{ fontSize: 'var(--fs-heading)', fontWeight: 500, letterSpacing: 'var(--tr-heading)' }}>
          {title}
        </div>
        <div style={{ color: 'var(--fg-muted)', fontSize: 'var(--fs-body)' }}>{body}</div>
        <div style={{ marginTop: 'auto' }}>
          {action
            ?? (to && ctaLabel
              ? <Link to={to} className="caption" style={{ color: 'var(--accent)' }}>{ctaLabel} →</Link>
              : null)}
        </div>
      </div>
    </Reveal>
  );
}

/* ----------------------- Bits ------------------------ */

function OtpInput({ value, onChange }) {
  const refs = useRef([]);

  useEffect(() => {
    refs.current[0]?.focus();
  }, []);

  const setDigit = (i, d) => {
    const next = value.split('');
    next[i] = d;
    onChange(next.join('').slice(0, 6));
    if (d && i < 5) refs.current[i + 1]?.focus();
  };

  return (
    <div>
      <div className="caption" style={{ marginBottom: 'var(--sp-3)' }}>6-digit code</div>
      <div style={{ display: 'flex', gap: 'var(--sp-2)', justifyContent: 'space-between' }}>
        {Array.from({ length: 6 }).map((_, i) => (
          <input
            key={i}
            ref={(el) => (refs.current[i] = el)}
            inputMode="numeric"
            pattern="\d*"
            maxLength={1}
            value={value[i] ?? ''}
            onChange={(e) => {
              const d = e.target.value.replace(/\D/g, '').slice(0, 1);
              setDigit(i, d);
            }}
            onKeyDown={(e) => {
              if (e.key === 'Backspace' && !value[i] && i > 0) refs.current[i - 1]?.focus();
            }}
            onPaste={(e) => {
              const text = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
              if (text.length) {
                e.preventDefault();
                onChange(text);
                refs.current[Math.min(5, text.length - 1)]?.focus();
              }
            }}
            style={{
              flex: '1 1 0',
              minWidth: 0,
              aspectRatio: '1',
              textAlign: 'center',
              fontSize: 'var(--fs-display-m)',
              fontWeight: 500,
              letterSpacing: 'var(--tr-display-m)',
              background: 'transparent',
              color: 'var(--fg)',
              border: '1px solid var(--border-strong)',
              borderRadius: '2px',
              fontFamily: 'inherit',
              outline: 'none',
            }}
          />
        ))}
      </div>
    </div>
  );
}

function ErrorNote({ children }) {
  return (
    <div
      role="alert"
      style={{
        padding: 'var(--sp-3) var(--sp-4)',
        background: 'rgba(255, 75, 31, 0.08)',
        border: '1px solid var(--accent-dim)',
        color: 'var(--accent)',
        borderRadius: '2px',
        fontSize: 'var(--fs-body)',
      }}
    >
      {children}
    </div>
  );
}

function DemoNote({ children }) {
  return (
    <div
      className="micro"
      style={{
        padding: 'var(--sp-3) var(--sp-4)',
        background: 'var(--bg-elev)',
        border: '1px dashed var(--border)',
        color: 'var(--fg-dim)',
        borderRadius: '2px',
        textAlign: 'center',
      }}
    >
      {children}
    </div>
  );
}
