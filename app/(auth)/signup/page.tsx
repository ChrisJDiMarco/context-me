'use client';

import { useState } from 'react';
import { createClient } from '@/lib/supabase/client';

export default function SignupPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  async function handleSignup(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError('');
    const supabase = createClient();
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: { emailRedirectTo: `${window.location.origin}/dashboard` },
    });
    if (error) {
      setError(error.message);
      setLoading(false);
    } else {
      setDone(true);
    }
  }

  if (done) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--cream)' }}>
        <div style={{ width: 380, textAlign: 'center' }}>
          <div className="card">
            <div className="card-body" style={{ textAlign: 'center', padding: '32px 24px' }}>
              <div style={{ fontSize: 28, marginBottom: 12 }}>✉️</div>
              <div style={{ fontFamily: 'var(--serif)', fontSize: 20, marginBottom: 8 }}>Check your email</div>
              <div style={{ fontSize: 13, color: 'var(--ink-m)', lineHeight: 1.6 }}>
                We sent a confirmation link to <strong>{email}</strong>.<br />
                Click it to activate your account.
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--cream)' }}>
      <div style={{ width: 380 }}>
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <div style={{ fontFamily: 'var(--mono)', fontSize: 20, fontWeight: 500, marginBottom: 8 }}>
            context<span style={{ color: 'var(--ink-m)' }}>.me</span>
          </div>
          <div style={{ fontSize: 13, color: 'var(--ink-m)' }}>Create your personal context layer</div>
        </div>

        <div className="card">
          <div className="card-body">
            <form onSubmit={handleSignup}>
              <div className="section-field">
                <label>EMAIL</label>
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  required
                />
              </div>
              <div className="section-field">
                <label>PASSWORD</label>
                <input
                  type="password"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="min. 8 characters"
                  minLength={8}
                  required
                />
              </div>

              {error && (
                <div style={{ fontSize: 12, color: 'var(--terra)', marginBottom: 12, padding: '8px 12px', background: '#fdf0ed', borderRadius: 7 }}>
                  {error}
                </div>
              )}

              <button
                type="submit"
                className="tb-pill primary"
                disabled={loading}
                style={{ width: '100%', justifyContent: 'center', fontFamily: 'var(--sans)', marginTop: 4 }}
              >
                {loading ? 'Creating account…' : 'Create account'}
              </button>
            </form>

            <div style={{ textAlign: 'center', marginTop: 16, fontSize: 13, color: 'var(--ink-m)' }}>
              Already have an account?{' '}
              <a href="/login" style={{ color: 'var(--teal)', textDecoration: 'none', fontWeight: 500 }}>
                Sign in
              </a>
            </div>
          </div>
        </div>

        <div style={{ textAlign: 'center', marginTop: 16, fontSize: 11, color: 'var(--ink-f)' }}>
          Your context is yours. MIT licensed. Self-hostable.
        </div>
      </div>
    </div>
  );
}
