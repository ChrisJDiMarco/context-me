import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';

export default async function Home() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  // Logged-in users go straight to dashboard
  if (user) redirect('/dashboard');

  // Everyone else hits the landing page
  return (
    <div style={{ minHeight: '100vh', background: 'var(--cream)', display: 'flex', flexDirection: 'column' }}>
      {/* Nav */}
      <nav style={{ padding: '20px 40px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid var(--ink-g)', background: 'var(--white)' }}>
        <div style={{ fontFamily: 'var(--mono)', fontSize: 16, fontWeight: 500 }}>
          context<span style={{ color: 'var(--ink-m)' }}>.me</span>
        </div>
        <div style={{ display: 'flex', gap: 12 }}>
          <a href="/login" style={{ fontSize: 13, color: 'var(--ink-m)', textDecoration: 'none', padding: '7px 16px', fontWeight: 500 }}>Sign in</a>
          <a href="/signup" style={{ fontSize: 13, background: 'var(--ink)', color: 'var(--cream)', textDecoration: 'none', padding: '7px 16px', borderRadius: 100, fontWeight: 600 }}>Get started free</a>
        </div>
      </nav>

      {/* Hero */}
      <main style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '80px 24px', textAlign: 'center' }}>
        <div style={{ marginBottom: 16 }}>
          <span style={{ fontFamily: 'var(--mono)', fontSize: 11, background: 'var(--teal-l)', color: 'var(--teal)', padding: '4px 12px', borderRadius: 100, fontWeight: 500 }}>
            Open source · MIT licensed
          </span>
        </div>

        <h1 style={{ fontFamily: 'var(--serif)', fontSize: 'clamp(36px, 6vw, 72px)', fontWeight: 400, letterSpacing: '-2px', lineHeight: 1.1, maxWidth: 800, marginBottom: 24 }}>
          One context file.<br />Every AI model.
        </h1>

        <p style={{ fontSize: 17, color: 'var(--ink-m)', maxWidth: 520, lineHeight: 1.7, marginBottom: 40 }}>
          Store who you are, what you&apos;re working on, and what tools you&apos;ve authorized.
          Any AI model can read your context via a single MCP endpoint. You control every permission.
        </p>

        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', justifyContent: 'center' }}>
          <a href="/signup" style={{ fontSize: 14, background: 'var(--ink)', color: 'var(--cream)', textDecoration: 'none', padding: '12px 28px', borderRadius: 100, fontWeight: 600 }}>
            Create your context
          </a>
          <a href="https://github.com/ChrisJDiMarco/context-me" target="_blank" rel="noreferrer"
            style={{ fontSize: 14, color: 'var(--ink-m)', textDecoration: 'none', padding: '12px 28px', borderRadius: 100, fontWeight: 500, border: '1px solid var(--ink-g)' }}>
            View on GitHub
          </a>
        </div>
      </main>

      {/* Feature strip */}
      <section style={{ borderTop: '1px solid var(--ink-g)', background: 'var(--white)', padding: '40px 24px' }}>
        <div style={{ maxWidth: 900, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 32, textAlign: 'left' }}>
          {[
            { icon: '◉', title: 'Identity & Goals', desc: 'Who you are, what you\'re working toward' },
            { icon: '◫', title: 'Per-model scopes', desc: 'Claude gets full access. Cursor gets code only.' },
            { icon: '⬡', title: 'Tool connections', desc: 'Calendar, GitHub, Notion — all proxied safely' },
            { icon: '◳', title: 'Full audit log', desc: 'Every read, every model, timestamped' },
          ].map((f) => (
            <div key={f.title}>
              <div style={{ fontFamily: 'var(--mono)', fontSize: 18, marginBottom: 8, color: 'var(--teal)' }}>{f.icon}</div>
              <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--ink-s)', marginBottom: 4 }}>{f.title}</div>
              <div style={{ fontSize: 13, color: 'var(--ink-m)', lineHeight: 1.5 }}>{f.desc}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
