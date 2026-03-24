import type { Metadata } from 'next';
import { Newsreader, Outfit, JetBrains_Mono } from 'next/font/google';

const newsreader = Newsreader({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  style: ['normal', 'italic'],
  variable: '--font-newsreader',
  display: 'swap',
});

const outfit = Outfit({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-outfit',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-jetbrains',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'context.me — Your AI context layer',
  description:
    'One endpoint, every model, you in control. Store your identity, goals, and stack. Grant fine-grained access to any AI model.',
};

const css = `
:root {
  --cream: #faf8f4;
  --cream-d: #f2efe8;
  --white: #fffefa;
  --ink: #1a1814;
  --ink-s: #3d3a34;
  --ink-m: #7a7568;
  --ink-f: #b5b0a6;
  --ink-g: #d9d5cd;
  --ink-gg: #eae7e1;
  --teal: #1a6b5a;
  --teal-l: #e8f4f0;
  --teal-m: #2d8b76;
  --teal-d: #145a4a;
  --terra: #c4553a;
  --gold: #b8963e;
  --violet: #7c5cbf;
  --blue: #3b7dd8;
  --rose: #d94f73;
  --serif: var(--font-newsreader), Georgia, serif;
  --sans: var(--font-outfit), system-ui, sans-serif;
  --mono: var(--font-jetbrains), monospace;
  --sidebar: 220px;
}
* { margin: 0; padding: 0; box-sizing: border-box; }
body { background: var(--cream); color: var(--ink); font-family: var(--sans); -webkit-font-smoothing: antialiased; }
.app { display: flex; min-height: 100vh; }
.sidebar { width: var(--sidebar); min-height: 100vh; background: var(--white); border-right: 1px solid var(--ink-g); display: flex; flex-direction: column; position: fixed; top: 0; left: 0; bottom: 0; z-index: 50; }
.sb-top { padding: 20px 18px 16px; border-bottom: 1px solid var(--ink-gg); }
.sb-logo { font-family: var(--mono); font-size: 16px; font-weight: 500; color: var(--ink); letter-spacing: -0.3px; }
.sb-logo span { color: var(--ink-m); }
.sb-user { display: flex; align-items: center; gap: 10px; margin-top: 14px; }
.sb-avatar { width: 32px; height: 32px; border-radius: 50%; background: var(--teal-l); border: 1.5px solid var(--ink-g); display: flex; align-items: center; justify-content: center; font-family: var(--mono); font-size: 11px; font-weight: 500; color: var(--teal); flex-shrink: 0; }
.sb-name { font-size: 13px; font-weight: 500; color: var(--ink-s); }
.sb-plan { font-family: var(--mono); font-size: 10px; color: var(--ink-f); }
.sb-nav { flex: 1; padding: 12px 10px; overflow-y: auto; }
.sb-label { font-family: var(--mono); font-size: 9px; letter-spacing: 2px; text-transform: uppercase; color: var(--ink-f); padding: 8px 8px 4px; }
.sb-item { display: flex; align-items: center; gap: 9px; padding: 8px 10px; border-radius: 8px; font-size: 13px; font-weight: 500; color: var(--ink-m); cursor: pointer; transition: all 0.15s; margin-bottom: 1px; border: none; background: none; width: 100%; text-align: left; }
.sb-item:hover { background: var(--cream); color: var(--ink-s); }
.sb-item.active { background: var(--teal-l); color: var(--teal); }
.sb-item .ic { width: 16px; text-align: center; font-size: 14px; flex-shrink: 0; }
.sb-badge { margin-left: auto; font-family: var(--mono); font-size: 9px; background: var(--terra); color: #fff; border-radius: 100px; padding: 2px 6px; font-weight: 500; }
.sb-badge.teal { background: var(--teal); }
.sb-bottom { padding: 12px 10px; border-top: 1px solid var(--ink-gg); }
.sb-status { display: flex; align-items: center; gap: 8px; padding: 8px 10px; font-size: 12px; color: var(--teal); font-weight: 500; }
.pulse { width: 6px; height: 6px; border-radius: 50%; background: var(--teal); animation: breathe 2s ease-in-out infinite; flex-shrink: 0; }
@keyframes breathe { 0%, 100% { opacity: 1; transform: scale(1); } 50% { opacity: 0.4; transform: scale(0.8); } }
.main { margin-left: var(--sidebar); flex: 1; min-height: 100vh; }
.topbar { position: sticky; top: 0; z-index: 40; background: rgba(250,248,244,0.92); backdrop-filter: blur(20px); border-bottom: 1px solid var(--ink-g); padding: 0 32px; height: 56px; display: flex; align-items: center; justify-content: space-between; }
.topbar-title { font-family: var(--serif); font-size: 18px; font-weight: 400; letter-spacing: -0.3px; color: var(--ink); }
.topbar-r { display: flex; align-items: center; gap: 10px; }
.tb-pill { display: inline-flex; align-items: center; gap: 6px; padding: 7px 16px; border-radius: 100px; font-size: 12px; font-weight: 600; border: none; cursor: pointer; transition: all 0.2s; letter-spacing: 0.2px; }
.tb-pill.primary { background: var(--ink); color: var(--cream); }
.tb-pill.primary:hover { background: var(--teal); }
.tb-pill.ghost { background: transparent; color: var(--ink-m); border: 1px solid var(--ink-g); }
.tb-pill.ghost:hover { border-color: var(--ink-m); color: var(--ink-s); }
.content { padding: 32px; max-width: 1100px; }
.card { background: var(--white); border: 1px solid var(--ink-g); border-radius: 14px; }
.card-hd { padding: 18px 22px; border-bottom: 1px solid var(--ink-gg); display: flex; align-items: center; justify-content: space-between; }
.card-title { font-size: 13px; font-weight: 600; color: var(--ink-s); }
.card-body { padding: 18px 22px; }
.stat-row { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; margin-bottom: 24px; }
.stat-card { background: var(--white); border: 1px solid var(--ink-g); border-radius: 12px; padding: 18px 20px; }
.stat-n { font-family: var(--serif); font-size: 28px; font-weight: 400; letter-spacing: -1px; color: var(--ink); line-height: 1; margin-bottom: 4px; }
.stat-l { font-size: 12px; color: var(--ink-m); }
.stat-delta { font-family: var(--mono); font-size: 10px; color: var(--teal); margin-top: 6px; font-weight: 500; }
.grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
.grid-3 { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 16px; }
.tag { display: inline-flex; align-items: center; font-family: var(--mono); font-size: 10px; padding: 2px 8px; border-radius: 5px; font-weight: 500; }
.tag-teal { background: var(--teal-l); color: var(--teal); }
.tag-gold { background: #fef3e2; color: var(--gold); }
.tag-violet { background: #ede9fe; color: var(--violet); }
.tag-blue { background: #e8f0fc; color: var(--blue); }
.tag-terra { background: #fdf0ed; color: var(--terra); }
.tag-gray { background: var(--ink-gg); color: var(--ink-m); }
.mdot { width: 8px; height: 8px; border-radius: 50%; flex-shrink: 0; display: inline-block; }
.section-block { border: 1px solid var(--ink-g); border-radius: 10px; margin-bottom: 10px; overflow: hidden; }
.section-hd { display: flex; align-items: center; justify-content: space-between; padding: 12px 16px; background: var(--cream); cursor: pointer; transition: background 0.15s; }
.section-hd:hover { background: var(--cream-d); }
.section-hd-l { display: flex; align-items: center; gap: 10px; }
.section-hd-title { font-size: 13px; font-weight: 600; color: var(--ink-s); }
.section-hd-meta { font-family: var(--mono); font-size: 10px; color: var(--ink-f); }
.section-body { padding: 16px; background: var(--white); border-top: 1px solid var(--ink-gg); }
.section-field { margin-bottom: 12px; }
.section-field label { font-family: var(--mono); font-size: 10px; letter-spacing: 1.5px; text-transform: uppercase; color: var(--ink-f); display: block; margin-bottom: 5px; }
.section-field input, .section-field textarea { width: 100%; background: var(--cream); border: 1px solid var(--ink-g); border-radius: 7px; padding: 9px 12px; font-family: var(--sans); font-size: 13px; color: var(--ink); outline: none; transition: border-color 0.2s; resize: none; }
.section-field input:focus, .section-field textarea:focus { border-color: var(--teal); box-shadow: 0 0 0 3px rgba(26,107,90,0.08); }
.section-field textarea { min-height: 72px; line-height: 1.6; }
.matrix-table { width: 100%; border-collapse: collapse; }
.matrix-table th { font-family: var(--mono); font-size: 10px; letter-spacing: 1px; text-transform: uppercase; color: var(--ink-f); padding: 10px 14px; text-align: left; border-bottom: 1px solid var(--ink-g); }
.matrix-table th:not(:first-child) { text-align: center; }
.matrix-table td { padding: 11px 14px; border-bottom: 1px solid rgba(26,24,20,0.04); font-size: 13px; }
.matrix-table tr:last-child td { border-bottom: none; }
.matrix-table tr:hover td { background: var(--cream); }
.matrix-table td:not(:first-child) { text-align: center; }
.perm-on { color: var(--teal); font-size: 16px; cursor: pointer; }
.perm-off { color: var(--ink-g); font-size: 16px; cursor: pointer; }
.conn-row { display: flex; align-items: center; justify-content: space-between; padding: 14px 0; border-bottom: 1px solid rgba(26,24,20,0.04); }
.conn-row:last-child { border-bottom: none; }
.conn-l { display: flex; align-items: center; gap: 12px; }
.conn-ico { width: 36px; height: 36px; border-radius: 9px; background: var(--cream); border: 1px solid var(--ink-g); display: flex; align-items: center; justify-content: center; font-size: 16px; flex-shrink: 0; }
.conn-name { font-size: 13px; font-weight: 600; color: var(--ink-s); margin-bottom: 2px; }
.conn-desc { font-size: 11px; color: var(--ink-m); }
.conn-r { display: flex; align-items: center; gap: 8px; }
.toggle { width: 36px; height: 20px; border-radius: 100px; border: none; cursor: pointer; transition: background 0.2s; position: relative; flex-shrink: 0; }
.toggle.on { background: var(--teal); }
.toggle.off { background: var(--ink-g); }
.toggle::after { content: ''; position: absolute; width: 14px; height: 14px; border-radius: 50%; background: #fff; top: 3px; transition: left 0.2s; }
.toggle.on::after { left: 19px; }
.toggle.off::after { left: 3px; }
.audit-row { display: flex; align-items: flex-start; gap: 14px; padding: 13px 0; border-bottom: 1px solid rgba(26,24,20,0.04); }
.audit-row:last-child { border-bottom: none; }
.audit-main { flex: 1; }
.audit-title { font-size: 13px; font-weight: 500; color: var(--ink-s); margin-bottom: 2px; }
.audit-sub { font-size: 11px; color: var(--ink-m); }
.audit-time { font-family: var(--mono); font-size: 10px; color: var(--ink-f); white-space: nowrap; }
.sync-card { background: var(--white); border: 1px solid var(--ink-g); border-radius: 12px; padding: 16px 20px; margin-bottom: 10px; display: flex; align-items: flex-start; gap: 14px; }
.sync-dot2 { width: 8px; height: 8px; border-radius: 50%; background: var(--teal); margin-top: 5px; flex-shrink: 0; }
.sync-body { flex: 1; }
.sync-title { font-size: 13px; font-weight: 600; color: var(--ink-s); margin-bottom: 3px; }
.sync-desc { font-size: 12px; color: var(--ink-m); line-height: 1.6; margin-bottom: 10px; }
.sync-acts { display: flex; gap: 6px; }
.sync-btn { font-family: var(--mono); font-size: 10px; padding: 5px 12px; border-radius: 6px; border: 1px solid var(--ink-g); background: var(--white); color: var(--ink-m); cursor: pointer; transition: all 0.15s; font-weight: 500; }
.sync-btn.approve { border-color: var(--teal); color: var(--teal); background: var(--teal-l); }
.sync-btn.approve:hover { background: var(--teal); color: #fff; }
.sync-btn:hover { border-color: var(--ink-m); color: var(--ink-s); }
.mini-md { font-family: var(--mono); font-size: 11.5px; line-height: 1.9; color: var(--ink-m); }
.mini-md .h { color: var(--teal); font-weight: 500; }
.mini-md .k { color: var(--terra); }
.mini-md .v { color: var(--ink-s); }
.scope-sel { display: flex; gap: 5px; flex-wrap: wrap; }
.scope-opt { font-family: var(--mono); font-size: 10px; padding: 4px 10px; border-radius: 6px; border: 1px solid var(--ink-g); background: var(--cream-d); color: var(--ink-m); cursor: pointer; transition: all 0.15s; font-weight: 500; }
.scope-opt.selected { border-color: var(--teal); background: var(--teal-l); color: var(--teal); }
.page-tabs { display: flex; gap: 2px; margin-bottom: 24px; background: var(--white); border: 1px solid var(--ink-g); border-radius: 10px; padding: 4px; width: fit-content; }
.page-tab { font-size: 12px; font-weight: 500; padding: 6px 16px; border-radius: 7px; border: none; background: none; color: var(--ink-m); cursor: pointer; transition: all 0.15s; }
.page-tab.active { background: var(--cream); color: var(--ink-s); box-shadow: 0 1px 3px rgba(26,24,20,0.06); }
.prog-bar { height: 4px; background: var(--ink-gg); border-radius: 100px; overflow: hidden; }
.prog-fill { height: 100%; border-radius: 100px; background: var(--teal); }
.add-btn { display: flex; align-items: center; gap: 6px; padding: 8px 14px; border-radius: 8px; border: 1px dashed var(--ink-g); background: none; color: var(--ink-m); font-size: 12px; font-weight: 500; cursor: pointer; width: 100%; justify-content: center; transition: all 0.15s; margin-top: 8px; }
.add-btn:hover { border-color: var(--teal); color: var(--teal); background: var(--teal-l); }
.health-row { display: flex; align-items: center; gap: 12px; margin-bottom: 10px; }
.health-label { font-size: 12px; color: var(--ink-m); width: 90px; flex-shrink: 0; }
.health-bar { flex: 1; height: 6px; background: var(--ink-gg); border-radius: 100px; overflow: hidden; }
.health-fill { height: 100%; border-radius: 100px; }
.health-val { font-family: var(--mono); font-size: 11px; color: var(--ink-m); width: 32px; text-align: right; flex-shrink: 0; }
.empty { text-align: center; padding: 48px 24px; }
.empty-ico { font-size: 32px; margin-bottom: 12px; }
.empty-title { font-family: var(--serif); font-size: 18px; color: var(--ink-s); margin-bottom: 6px; }
.empty-desc { font-size: 13px; color: var(--ink-m); }
.chip { display: inline-flex; align-items: center; gap: 5px; font-size: 12px; font-weight: 500; padding: 4px 10px; border-radius: 100px; border: 1px solid var(--ink-g); color: var(--ink-m); background: var(--white); }
.chip .chip-dot { width: 6px; height: 6px; border-radius: 50%; }
.mono-row { font-family: var(--mono); font-size: 11px; display: flex; align-items: center; gap: 10px; padding: 8px 0; border-bottom: 1px solid rgba(26,24,20,0.04); color: var(--ink-m); }
.mono-row:last-child { border-bottom: none; }
.mono-row strong { color: var(--ink-s); font-weight: 500; flex: 1; }
.notif { width: 7px; height: 7px; border-radius: 50%; background: var(--terra); flex-shrink: 0; }
.timeline { position: relative; padding-left: 20px; }
.timeline::before { content: ''; position: absolute; left: 3px; top: 6px; bottom: 6px; width: 1px; background: var(--ink-gg); }
.tl-item { position: relative; margin-bottom: 16px; }
.tl-dot { position: absolute; left: -20px; top: 4px; width: 7px; height: 7px; border-radius: 50%; background: var(--teal-m); border: 1.5px solid var(--cream); }
.tl-title { font-size: 13px; font-weight: 500; color: var(--ink-s); margin-bottom: 2px; }
.tl-sub { font-size: 11px; color: var(--ink-m); }
.tl-time { font-family: var(--mono); font-size: 10px; color: var(--ink-f); margin-top: 3px; }
`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${newsreader.variable} ${outfit.variable} ${jetbrainsMono.variable}`}>
      <head>
        <style dangerouslySetInnerHTML={{ __html: css }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
