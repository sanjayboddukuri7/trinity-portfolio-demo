import { useEffect, useState, type FormEvent, type ReactNode } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring } from 'motion/react';
import { Check, Copy } from 'lucide-react';
import type { Person, Project } from './people';
import { ProjectArt } from './ProjectArt';
import { reducedMotion } from './trinity/kit';

/* Pieces shared by the four portfolio designs. */

/** A project cover that follows the mouse while a row is hovered (desktop only). */
export function CursorPreview({ project, className = 'w-[360px] h-[240px] rounded-2xl' }: { project: Project | null; className?: string }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 300, damping: 30, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 300, damping: 30, mass: 0.6 });
  const [fine, setFine] = useState(false);
  useEffect(() => {
    setFine(window.matchMedia('(pointer: fine)').matches && !reducedMotion());
    const move = (e: PointerEvent) => { x.set(e.clientX + 24); y.set(e.clientY - 120); };
    window.addEventListener('pointermove', move);
    return () => window.removeEventListener('pointermove', move);
  }, [x, y]);
  if (!fine) return null;
  return (
    <motion.div className="fixed left-0 top-0 z-50 pointer-events-none" style={{ x: sx, y: sy }} aria-hidden>
      <AnimatePresence>
        {project && (
          <motion.div key={project.slug} initial={{ opacity: 0, scale: 0.85, rotate: -4 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }} className={'overflow-hidden shadow-2xl ' + className}>
            <ProjectArt kind={project.art} colors={project.colors} title={project.title} className="w-full h-full" />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

/** Ticking local time, e.g. "14:32 IST". */
export function LocalTime() {
  const [t, setT] = useState(() => new Date());
  useEffect(() => { const i = setInterval(() => setT(new Date()), 1000 * 15); return () => clearInterval(i); }, []);
  return <>{t.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'Asia/Kolkata' })} IST</>;
}

export function Marquee({ items, className = '', sep = '·', speed = 30 }: { items: string[]; className?: string; sep?: ReactNode; speed?: number }) {
  return (
    <div className={'overflow-hidden ' + className}>
      <div className="flex w-max gap-10 marquee" style={{ animationDuration: `${speed}s` }}>
        {[0, 1].map(k => (
          <span key={k} className="flex gap-10 items-center" aria-hidden={k === 1}>
            {items.map(t => <span key={t} className="flex items-center gap-10 whitespace-nowrap">{t}<span className="opacity-40">{sep}</span></span>)}
          </span>
        ))}
      </div>
    </div>
  );
}

export function CopyEmail({ email, className = '' }: { email: string; className?: string }) {
  const [done, setDone] = useState(false);
  return (
    <button type="button" onClick={() => { navigator.clipboard?.writeText(email).catch(() => {}); setDone(true); setTimeout(() => setDone(false), 1600); }}
      className={'inline-flex items-center gap-1.5 text-sm ' + className} aria-label={`Copy ${email}`}>
      {done ? <><Check className="w-4 h-4" /> Copied</> : <><Copy className="w-4 h-4" /> Copy</>}
    </button>
  );
}

/** Contact form logic; each design passes its own look. */
export function useContact(person: Person) {
  const [f, setF] = useState({ name: '', email: '', message: '' });
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (f.name.trim().length < 2) return setError('Please enter your name.');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) return setError('Please enter a valid email address.');
    if (f.message.trim().length < 5) return setError('Please write a short message.');
    try {
      const key = `trinity-portfolio-demo:${person.slug}:messages`;
      localStorage.setItem(key, JSON.stringify([...JSON.parse(localStorage.getItem(key) || '[]'), { ...f, at: new Date().toISOString() }]));
    } catch { /* ignore */ }
    setError('');
    setSent(true);
  };
  return { f, setF, error, sent, setSent, submit };
}

export function ContactFields({ c, fieldClass, buttonClass, button = 'Send message' }: { c: ReturnType<typeof useContact>; fieldClass: string; buttonClass: string; button?: ReactNode }) {
  const { f, setF, error, submit } = c;
  return (
    <form onSubmit={submit} noValidate className="space-y-4">
      <div className="grid sm:grid-cols-2 gap-4">
        <input aria-label="Your name" placeholder="Your name" className={fieldClass} value={f.name} onChange={e => setF({ ...f, name: e.target.value })} autoComplete="name" />
        <input aria-label="Your email" placeholder="Your email" type="email" className={fieldClass} value={f.email} onChange={e => setF({ ...f, email: e.target.value })} autoComplete="email" />
      </div>
      <textarea aria-label="Message" rows={4} placeholder="Tell me about the project or role" className={fieldClass + ' h-auto py-3 resize-none'} value={f.message} onChange={e => setF({ ...f, message: e.target.value })} />
      {error && <p className="text-sm font-medium text-red-500" role="alert">{error}</p>}
      <button className={buttonClass}>{button}</button>
      <p className="text-xs opacity-60">Prototype: saved only in your browser, nothing is sent.</p>
    </form>
  );
}
