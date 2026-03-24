'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError('');
    const supabase = createClient();
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
      setError(error.message);
      setLoading(false);
    } else {
      router.push('/dashboard');
      router.refresh();
    }
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--cream)' }}>
      <div style={{ width: 380 }}>
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <div style={{ fontFamily: 'var(--mono)', fontSize: 20, fontWeight: 500, marginBottom: 8 }}>
            context<span style={{ color: 'var(--ink-m)' }}>.me</span>
          </div>
          <div style={{ fontSize: 13, color: 'var(--ink-m)' }}>Sign in to your context layer</div>
        </div>

        <div className="card">
          <div className="card-body">
            <form onSubmit={handleLogin}>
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
                  placeholder="••••••••"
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
                {loading ? 'Signing in…' : 'Sign in'}
              </button>
            </form>

            <div style={{ textAlign: 'center', marginTop: 16, fontSize: 13, color: 'var(--ink-m)' }}>
              No account?{' '}
              <a href="/signup" style={{ color: 'var(--teal)', textDecoration: 'none', fontWeight: 500 }}>
                Sign up free
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
