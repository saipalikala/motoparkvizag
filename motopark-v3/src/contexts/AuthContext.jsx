import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

const KEY = 'motopark_v3_session';
const AuthContext = createContext(null);

function init() {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.sessionStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(init);

  useEffect(() => {
    try {
      if (user) window.sessionStorage.setItem(KEY, JSON.stringify(user));
      else window.sessionStorage.removeItem(KEY);
    } catch {
      /* ignore */
    }
  }, [user]);

  // Demo-mode: no real OTP is sent. Accept any 6-digit code.
  const signIn = useCallback(({ email, name }) => {
    setUser({
      email,
      name: name || email.split('@')[0],
      signedInAt: Date.now(),
    });
  }, []);

  const signOut = useCallback(() => setUser(null), []);

  const value = useMemo(() => ({
    user,
    isSignedIn: !!user,
    signIn,
    signOut,
  }), [user, signIn, signOut]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>');
  return ctx;
}
