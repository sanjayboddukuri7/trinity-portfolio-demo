import { useEffect, useLayoutEffect, useState, type ReactNode } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight, AtSign, Briefcase, Camera, CodeXml, LayoutGrid, Mail, Palette, PenTool, type LucideIcon } from 'lucide-react';
import type { Person, Social } from './people';

export const TRINITY_URL = 'https://trinity-tech.vercel.app';
export const START_PROJECT_URL = `${TRINITY_URL}/project?category=${encodeURIComponent('Personal Portfolio')}`;
export const trinityWhatsapp = (about: string) =>
  `https://wa.me/917075452718?text=${encodeURIComponent(`Hi Trinity Tech, I saw ${about} in Trinity Portfolio (Prototype) and would like my own portfolio website.`)}`;

/* ---------- routing: "#/developer/project/payflow" -> ["developer", "project", "payflow"] ---------- */

const parse = () => window.location.hash.replace(/^#\/?/, '').split('/').filter(Boolean);
export function useRoute(): string[] {
  const [route, setRoute] = useState(parse);
  useEffect(() => {
    const on = () => {
      setRoute(parse());
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    };
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);
  return route;
}

export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 70, behavior: reduce ? 'auto' : 'smooth' });
}

/* ---------- theme ---------- */

export function useTheme(t: Person['theme'] | null) {
  useLayoutEffect(() => {
    if (!t) return;
    const vars: Record<string, string> = {
      bg: t.bg, text: t.text, muted: t.muted, accent: t.accent, 'accent-text': t.accentText, card: t.card, line: t.line, soft: t.soft, display: t.display,
    };
    const root = document.documentElement.style;
    Object.entries(vars).forEach(([k, v]) => root.setProperty(`--${k}`, v));
    document.documentElement.style.colorScheme = t.dark ? 'dark' : 'light';
    return () => {
      Object.keys(vars).forEach(k => root.removeProperty(`--${k}`));
      document.documentElement.style.colorScheme = '';
    };
  }, [t]);
}

export function Reveal({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }} transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.div>
  );
}

/** Illustrated initials avatar: made-up people get no real person's photo. */
export function Avatar({ person, size = 'lg' }: { person: Person; size?: 'sm' | 'lg' | 'xl' }) {
  const [a, b] = person.theme.avatar;
  const dims = size === 'xl' ? 'w-64 h-64 sm:w-80 sm:h-80 text-7xl' : size === 'lg' ? 'w-24 h-24 text-3xl' : 'w-10 h-10 text-sm';
  return (
    <div className={`relative ${dims} rounded-full grid place-items-center font-display font-bold text-white shrink-0 overflow-hidden`}
      style={{ background: `linear-gradient(135deg, ${a}, ${b})` }} aria-label={`${person.name} (illustrated avatar)`} role="img">
      {size === 'xl' && (
        <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full opacity-25" aria-hidden>
          <circle cx="78" cy="22" r="18" fill="white" />
          <circle cx="18" cy="84" r="26" fill="white" opacity="0.6" />
          <path d="M0 62 Q 30 48 50 62 T 100 58 V100 H0 Z" fill="white" opacity="0.35" />
        </svg>
      )}
      <span className="relative">{person.initials}</span>
    </div>
  );
}

const SOCIAL: Record<Social, { icon: LucideIcon; label: string; url: string }> = {
  github: { icon: CodeXml, label: 'GitHub', url: 'https://github.com' },
  linkedin: { icon: Briefcase, label: 'LinkedIn', url: 'https://www.linkedin.com' },
  x: { icon: AtSign, label: 'X (Twitter)', url: 'https://x.com' },
  dribbble: { icon: Palette, label: 'Dribbble', url: 'https://dribbble.com' },
  behance: { icon: PenTool, label: 'Behance', url: 'https://www.behance.net' },
  instagram: { icon: Camera, label: 'Instagram', url: 'https://www.instagram.com' },
  email: { icon: Mail, label: 'Email', url: '' },
};

/** Social links point to each platform's home page, since the people are made up. */
export function SocialLinks({ person }: { person: Person }) {
  return (
    <div className="flex flex-wrap gap-2">
      {person.social.map(s => {
        const x = SOCIAL[s];
        const href = s === 'email' ? `mailto:${person.email}` : x.url;
        return (
          <a key={s} href={href} target={s === 'email' ? undefined : '_blank'} rel="noreferrer" title={`${x.label} (sample link)`} aria-label={`${x.label} (sample link)`}
            className="w-10 h-10 rounded-full border border-line bg-card grid place-items-center text-fg hover:bg-soft transition-colors">
            <x.icon className="w-4 h-4" />
          </a>
        );
      })}
    </div>
  );
}

/* ---------- Trinity prototype chrome ---------- */

export function PrototypeBar({ person, index, total, prev, next }: { person: Person; index: number; total: number; prev?: Person; next?: Person }) {
  return (
    <div role="note" className="no-print bg-gradient-to-r from-[#b8741a] via-[#e8a33d] to-[#f6d28a] text-[#1b1407] text-[12.5px] relative z-50">
      <div className="wrap py-2 flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5">
        <a href="#/" className="inline-flex items-center gap-1.5 font-semibold hover:underline underline-offset-2">
          <LayoutGrid className="w-3.5 h-3.5" /> All portfolio models
        </a>
        <span className="flex items-center gap-2">
          <span className="rounded-full bg-[#1b1407] text-gold-light px-2 py-0.5 text-[10.5px] font-bold tracking-[0.14em]">PROTOTYPE</span>
          <span>Model {index + 1} of {total}: <b>{person.kind}</b></span>
        </span>
        <span className="flex items-center gap-3 font-semibold">
          {prev && <a href={`#/${prev.slug}`} className="inline-flex items-center gap-1 hover:underline underline-offset-2"><ArrowLeft className="w-3.5 h-3.5" /> Prev</a>}
          {next && <a href={`#/${next.slug}`} className="inline-flex items-center gap-1 hover:underline underline-offset-2">Next <ArrowRight className="w-3.5 h-3.5" /></a>}
        </span>
      </div>
    </div>
  );
}

export function TrinityCredit({ dark = true }: { dark?: boolean }) {
  return (
    <a href={TRINITY_URL} target="_blank" rel="noreferrer" className={`inline-flex items-center gap-2 text-xs ${dark ? 'text-white/60' : 'text-muted'}`}>
      <img src="/mark.png" alt="" className="w-6 h-5 object-contain" />
      <span className={`font-brand tracking-[0.14em] ${dark ? 'text-white' : 'text-fg'}`}>TRINITY TECH</span>
      <span>· Build. Innovate. Transform.</span>
    </a>
  );
}
