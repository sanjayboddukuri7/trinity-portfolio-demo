import type { ReactNode } from 'react';
import type { ArtKind } from './people';

/* Project cover illustrations drawn in HTML/CSS: a stylised screen, phone, brand board or chart per project type. */

export function ProjectArt({ kind, colors, title, className = '' }: { kind: ArtKind; colors: [string, string]; title: string; className?: string }) {
  const [a, b] = colors;
  return (
    <div className={`relative overflow-hidden ${className}`} style={{ background: `linear-gradient(135deg, ${a}, ${b})` }} role="img" aria-label={`${title} cover illustration`}>
      <div className="absolute -right-10 -top-10 w-40 h-40 rounded-full bg-white/15" />
      <div className="absolute -left-8 -bottom-12 w-44 h-44 rounded-full bg-black/10" />
      <div className="absolute inset-0 grid place-items-center p-6">{ART[kind](a, b)}</div>
    </div>
  );
}

const bar = (w: string, op = 0.9, h = 'h-2') => <div className={`${h} rounded-full bg-white`} style={{ width: w, opacity: op }} />;

const Browser = ({ children }: { children: ReactNode }) => (
  <div className="w-[82%] max-w-[340px] rounded-xl bg-white/95 shadow-2xl overflow-hidden">
    <div className="h-5 bg-black/5 flex items-center gap-1 px-2">{[0, 1, 2].map(i => <span key={i} className="w-1.5 h-1.5 rounded-full bg-black/20" />)}</div>
    <div className="p-3">{children}</div>
  </div>
);

const ART: Record<ArtKind, (a: string, b: string) => ReactNode> = {
  dashboard: (a, b) => (
    <Browser>
      <div className="grid grid-cols-3 gap-1.5">
        {[a, b, a].map((c, i) => <div key={i} className="h-8 rounded-md" style={{ background: c, opacity: 0.85 - i * 0.15 }} />)}
      </div>
      <div className="mt-2 h-16 rounded-md bg-black/5 flex items-end gap-1 p-1.5">
        {[40, 65, 50, 80, 60, 90, 75].map((h, i) => <div key={i} className="flex-1 rounded-sm" style={{ height: `${h}%`, background: i % 2 ? a : b }} />)}
      </div>
    </Browser>
  ),
  shop: (a, b) => (
    <Browser>
      <div className="grid grid-cols-3 gap-1.5">
        {[0, 1, 2, 3, 4, 5].map(i => (
          <div key={i} className="rounded-md bg-black/5 p-1">
            <div className="h-8 rounded" style={{ background: i % 2 ? a : b, opacity: 0.8 }} />
            <div className="mt-1 h-1 w-3/4 rounded bg-black/20" />
          </div>
        ))}
      </div>
    </Browser>
  ),
  mobile: (a, b) => (
    <div className="flex items-end gap-3">
      {[0, 1].map(k => (
        <div key={k} className={`w-24 rounded-[18px] bg-white/95 p-1.5 shadow-2xl ${k ? 'h-44 -mb-4' : 'h-48'}`}>
          <div className="h-full rounded-[13px] bg-black/[0.04] p-2 space-y-1.5">
            <div className="h-10 rounded-lg" style={{ background: k ? b : a }} />
            {[0, 1, 2].map(i => <div key={i} className="h-5 rounded-md bg-black/10 flex items-center gap-1 px-1"><span className="w-2.5 h-2.5 rounded-full" style={{ background: i % 2 ? a : b }} /></div>)}
          </div>
        </div>
      ))}
    </div>
  ),
  terminal: a => (
    <div className="w-[82%] max-w-[340px] rounded-xl bg-[#0B1020] shadow-2xl p-3 font-mono text-[10px] leading-relaxed text-white/85">
      <div><span style={{ color: a }}>$</span> devnotes add "deploy steps" #ops</div>
      <div className="text-white/50">✓ saved note #42</div>
      <div><span style={{ color: a }}>$</span> devnotes find ops</div>
      <div className="text-white/50">#42 deploy steps · #17 docker cleanup</div>
      <div><span style={{ color: a }}>$</span> <span className="caret">▍</span></div>
    </div>
  ),
  map: (a, b) => (
    <Browser>
      <div className="relative h-24 rounded-md bg-[#E9EEF3] overflow-hidden">
        <svg viewBox="0 0 200 100" className="absolute inset-0 w-full h-full" aria-hidden>
          <path d="M0 70 Q50 40 100 60 T200 40" stroke="white" strokeWidth="8" fill="none" />
          <path d="M60 0 L80 100" stroke="white" strokeWidth="6" />
          <path d="M20 80 Q80 30 160 30" stroke={a} strokeWidth="2.5" strokeDasharray="5 4" fill="none" />
        </svg>
        {[[18, 70], [55, 45], [80, 30]].map(([x, y], i) => (
          <span key={i} className="absolute w-3 h-3 rounded-full ring-2 ring-white" style={{ left: `${x}%`, top: `${y}%`, background: i === 2 ? b : a }} />
        ))}
      </div>
    </Browser>
  ),
  brand: (a, b) => (
    <div className="grid grid-cols-2 gap-2 w-[78%] max-w-[300px]">
      <div className="col-span-2 h-16 rounded-xl bg-white/95 grid place-items-center font-display text-xl font-bold" style={{ color: a }}>Aa · Logo</div>
      <div className="h-14 rounded-xl" style={{ background: a, boxShadow: 'inset 0 0 0 3px rgba(255,255,255,.6)' }} />
      <div className="h-14 rounded-xl" style={{ background: b, boxShadow: 'inset 0 0 0 3px rgba(255,255,255,.6)' }} />
      <div className="h-14 rounded-xl bg-white/90" />
      <div className="h-14 rounded-xl bg-black/30" />
    </div>
  ),
  poster: (a, b) => (
    <div className="flex gap-3">
      {[a, b].map((c, i) => (
        <div key={i} className={`w-24 rounded-lg bg-white/95 p-2 shadow-2xl ${i ? 'h-36 mt-6' : 'h-36'}`}>
          <div className="h-16 rounded-md" style={{ background: c }} />
          <div className="mt-2 space-y-1">{['80%', '60%', '70%'].map(w => <div key={w} className="h-1.5 rounded bg-black/15" style={{ width: w }} />)}</div>
        </div>
      ))}
    </div>
  ),
  web: (a, b) => (
    <Browser>
      <div className="h-14 rounded-md p-2 flex flex-col justify-center gap-1.5" style={{ background: `linear-gradient(90deg, ${a}, ${b})` }}>
        {bar('70%')}{bar('45%', 0.7)}
      </div>
      <div className="mt-2 grid grid-cols-3 gap-1.5">{[0, 1, 2].map(i => <div key={i} className="h-9 rounded-md bg-black/5" />)}</div>
    </Browser>
  ),
  chart: (a, b) => (
    <Browser>
      <svg viewBox="0 0 200 90" className="w-full h-24" aria-hidden>
        {[20, 45, 70].map(y => <line key={y} x1="0" x2="200" y1={y} y2={y} stroke="#E5E7EB" />)}
        <path d="M0 75 L30 68 L60 70 L90 52 L120 48 L150 30 L200 18" stroke={a} strokeWidth="3" fill="none" strokeLinecap="round" />
        <path d="M0 75 L30 68 L60 70 L90 52 L120 48 L150 30 L200 18 V90 H0 Z" fill={a} opacity="0.12" />
        <circle cx="200" cy="18" r="4" fill={b} stroke="white" strokeWidth="2" />
      </svg>
    </Browser>
  ),
  campaign: (a, b) => (
    <div className="relative w-[72%] max-w-[280px]">
      <div className="rounded-2xl bg-white/95 p-4 shadow-2xl -rotate-3">
        <div className="text-[10px] font-bold tracking-[0.2em]" style={{ color: a }}>FESTIVE OFFER</div>
        <div className="font-display text-3xl font-bold leading-none mt-1" style={{ color: a }}>50% OFF</div>
        <div className="mt-3 h-8 rounded-full grid place-items-center text-[10px] font-bold text-white" style={{ background: b }}>SHOP NOW</div>
      </div>
      <div className="absolute -right-3 -top-3 w-12 h-12 rounded-full grid place-items-center text-lg shadow-xl" style={{ background: b }}>✦</div>
    </div>
  ),
};
