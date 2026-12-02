import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowDownRight, ArrowUpRight, FileText } from 'lucide-react';
import type { Person, Project } from '../people';
import { ProjectArt } from '../ProjectArt';
import { CountUp, Reveal, reducedMotion, scrollToId } from '../trinity/kit';
import { ContactFields, CopyEmail, CursorPreview, LocalTime, Marquee, useContact } from '../blocks';
import { SocialLinks } from '../shared';

/* Developer: a quiet, editor-like dark page. Big type, monospace details, one warm accent. */

const mono = 'font-mono text-[12px] uppercase tracking-[0.14em]';

export function Developer({ person }: { person: Person }) {
  const [hover, setHover] = useState<Project | null>(null);
  return (
    <div className="bg-bg text-fg">
      <Nav person={person} />
      <Hero person={person} />
      <Marquee className="border-y border-line py-4 font-mono text-sm text-muted" items={person.skills.flatMap(s => s.items)} sep="/" speed={45} />
      <Terminal person={person} />
      <section id="work" className="py-24 scroll-mt-16">
        <div className="wrap">
          <Label n="02" t="Selected projects" />
          <ul className="mt-10 border-t border-line" onMouseLeave={() => setHover(null)}>
            {person.projects.map((p, i) => (
              <motion.li key={p.slug} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-40px' }} transition={{ delay: i * 0.05, duration: 0.6 }}>
                <a href={`#/${person.slug}/project/${p.slug}`} onMouseEnter={() => setHover(p)} onFocus={() => setHover(p)}
                  className="group grid grid-cols-[2.5rem_1fr_auto] sm:grid-cols-[3rem_1fr_14rem_4rem_2rem] items-center gap-4 py-6 sm:py-7 border-b border-line">
                  <span className="font-mono text-sm text-muted">{String(i + 1).padStart(2, '0')}</span>
                  <span>
                    <span className="block font-display text-2xl sm:text-4xl font-semibold tracking-tight group-hover:translate-x-2 transition-transform duration-500">{p.title}</span>
                    <span className="block mt-1 text-muted text-sm sm:text-base">{p.tagline}</span>
                    <ProjectArt kind={p.art} colors={p.colors} title={p.title} className="sm:hidden mt-4 h-44 rounded-xl" />
                  </span>
                  <span className="hidden sm:block font-mono text-xs text-muted">{p.tags.join(' · ')}</span>
                  <span className="hidden sm:block font-mono text-xs text-muted">{p.year}</span>
                  <ArrowUpRight className="w-5 h-5 text-muted group-hover:text-accent group-hover:rotate-45 transition-all duration-300 justify-self-end" />
                </a>
              </motion.li>
            ))}
          </ul>
        </div>
        <CursorPreview project={hover} />
      </section>
      <Stack person={person} />
      <Log person={person} />
      <Contact person={person} />
    </div>
  );
}

function Nav({ person }: { person: Person }) {
  return (
    <header className="no-print sticky top-0 z-40 bg-bg/80 backdrop-blur border-b border-line">
      <div className="wrap h-14 flex items-center justify-between gap-4 font-mono text-[13px]">
        <a href={`#/${person.slug}`} className="font-semibold">arjun<span className="text-accent">.</span>dev</a>
        <nav className="hidden sm:flex gap-6 text-muted">
          {[['work', 'work'], ['stack', 'stack'], ['log', 'experience'], ['contact', 'contact']].map(([id, l]) => <button key={id} onClick={() => scrollToId(id)} className="hover:text-fg">./{l}</button>)}
        </nav>
        <a href={`#/${person.slug}/resume`} className="inline-flex items-center gap-1.5 text-accent hover:underline"><FileText className="w-4 h-4" /> resume.pdf</a>
      </div>
    </header>
  );
}

function Hero({ person }: { person: Person }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', reducedMotion() ? '0%' : '25%']);
  const o = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const [first, last] = person.name.toUpperCase().split(' ');
  return (
    <section ref={ref} className="relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.07] bg-[linear-gradient(var(--line)_1px,transparent_1px),linear-gradient(90deg,var(--line)_1px,transparent_1px)] bg-[size:64px_64px]" aria-hidden />
      <motion.div style={{ y, opacity: o }} className="wrap relative pt-16 sm:pt-24 pb-16">
        <div className={'flex flex-wrap gap-x-8 gap-y-2 text-muted ' + mono}>
          <span className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />{person.availability}</span>
          <span>{person.location}</span>
          <span><LocalTime /></span>
        </div>
        <h1 className="mt-10 font-display font-extrabold tracking-[-0.055em] leading-[0.82] text-[22vw] sm:text-[15vw] lg:text-[200px]" aria-label={person.name}>
          {[first, last].map((w, k) => (
            <span key={w} className="block overflow-hidden">
              <motion.span className={'block ' + (k ? 'text-transparent [-webkit-text-stroke:1.5px_var(--text)]' : '')} initial={{ y: '100%' }} animate={{ y: 0 }} transition={{ duration: 1, delay: 0.1 + k * 0.12, ease: [0.16, 1, 0.3, 1] }}>{w}</motion.span>
            </span>
          ))}
        </h1>
        <div className="mt-10 grid md:grid-cols-[1fr_auto] gap-8 items-end">
          <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="text-xl sm:text-2xl leading-snug max-w-2xl">
            <span className="text-accent">{person.role}.</span> {person.intro}
          </motion.p>
          <motion.button initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }} onClick={() => scrollToId('work')} className={'group inline-flex items-center gap-3 ' + mono}>
            See the work <span className="w-11 h-11 rounded-full border border-line grid place-items-center group-hover:bg-accent group-hover:text-on-accent group-hover:border-accent transition-colors"><ArrowDownRight className="w-4 h-4" /></span>
          </motion.button>
        </div>
      </motion.div>
    </section>
  );
}

function Label({ n, t }: { n: string; t: string }) {
  return (
    <Reveal className={'flex items-center gap-4 text-muted ' + mono}>
      <span className="text-accent">{n}</span><span className="h-px w-10 bg-line" /><span>{t}</span>
    </Reveal>
  );
}

/** A small terminal you can actually type into. */
function Terminal({ person }: { person: Person }) {
  const intro = [`$ whoami`, `${person.name.toLowerCase()} — ${person.role.toLowerCase()}`, `$ help`, `try: about · projects · stack · contact · clear`];
  const [lines, setLines] = useState<string[]>([]);
  const [cmd, setCmd] = useState('');
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (reducedMotion()) { setLines(intro); return; }
    let i = 0;
    const t = setInterval(() => { i++; setLines(intro.slice(0, i)); if (i >= intro.length) clearInterval(t); }, 450);
    return () => clearInterval(t);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { box.current?.scrollTo({ top: box.current.scrollHeight }); }, [lines]);
  const run = (e: FormEvent) => {
    e.preventDefault();
    const c = cmd.trim().toLowerCase();
    if (!c) return;
    const out: Record<string, string[]> = {
      help: ['about · projects · stack · contact · resume · clear'],
      about: person.about,
      projects: person.projects.map((p, i) => `${String(i + 1).padStart(2, '0')}  ${p.title.padEnd(20)} ${p.year}`),
      stack: person.skills.map(s => `${s.group.padEnd(14)} ${s.items.join(', ')}`),
      contact: [`email    ${person.email}`, 'reply    within a day'],
      resume: ['opening resume…'],
      sudo: ['nice try 🙂'],
    };
    if (c === 'clear') { setLines([]); setCmd(''); return; }
    if (c === 'resume') window.location.hash = `#/${person.slug}/resume`;
    setLines(l => [...l, `$ ${c}`, ...(out[c] || [`command not found: ${c}. type help`])]);
    setCmd('');
  };
  return (
    <section id="about" className="py-24 scroll-mt-16">
      <div className="wrap grid lg:grid-cols-[0.9fr_1.1fr] gap-12 items-start">
        <div>
          <Label n="01" t="About" />
          <Reveal className="mt-8 space-y-5 text-lg leading-relaxed text-muted">{person.about.map(p => <p key={p}>{p}</p>)}</Reveal>
          <div className="mt-10 grid grid-cols-3 border-t border-line">
            {person.stats.map(s => {
              const n = parseFloat(s.v);
              return (
                <div key={s.l} className="pt-5 pr-4">
                  <div className="font-display text-4xl sm:text-5xl font-bold tracking-tight">{isNaN(n) ? s.v : <CountUp to={n} suffix={s.v.replace(String(n), '')} />}</div>
                  <div className={'mt-1 text-muted ' + mono + ' !text-[10px]'}>{s.l}</div>
                </div>
              );
            })}
          </div>
        </div>
        <Reveal kind="right">
          <div className="rounded-xl border border-line bg-card overflow-hidden font-mono text-[13px] shadow-[0_30px_80px_-30px_rgba(0,0,0,0.8)]" onClick={() => document.getElementById('term-in')?.focus()}>
            <div className="h-9 px-4 flex items-center gap-2 border-b border-line text-muted">
              <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" /><span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" /><span className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
              <span className="ml-3">~/arjun — zsh</span>
            </div>
            <div ref={box} className="p-5 h-[320px] overflow-y-auto space-y-1 whitespace-pre-wrap" data-lenis-prevent aria-live="polite">
              {lines.map((l, i) => <div key={i} className={l.startsWith('$') ? 'text-fg' : 'text-muted'}>{l.startsWith('$') ? <><span className="text-accent">❯</span>{l.slice(1)}</> : l}</div>)}
              <form onSubmit={run} className="flex gap-2"><span className="text-accent">❯</span>
                <input id="term-in" value={cmd} onChange={e => setCmd(e.target.value)} onKeyDown={(e: KeyboardEvent) => e.stopPropagation()} aria-label="Type a command" autoComplete="off" spellCheck={false} className="flex-1 bg-transparent outline-none caret-[var(--accent)]" placeholder="type help" />
              </form>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Stack({ person }: { person: Person }) {
  return (
    <section id="stack" className="py-24 border-t border-line scroll-mt-16">
      <div className="wrap">
        <Label n="03" t="Stack" />
        <div className="mt-10 grid md:grid-cols-3 gap-px bg-line border border-line">
          {person.skills.map((g, i) => (
            <Reveal key={g.group} delay={i * 0.08} className="bg-bg p-7">
              <div className={'text-accent ' + mono}>{g.group}</div>
              <ul className="mt-5 space-y-2.5">{g.items.map(s => <li key={s} className="flex justify-between text-lg border-b border-line pb-2.5"><span>{s}</span></li>)}</ul>
            </Reveal>
          ))}
        </div>
        <ul className="mt-10 flex flex-wrap gap-x-10 gap-y-3 text-muted text-sm">
          {person.certificates.map(c => <li key={c.title}><span className="text-fg">{c.title}</span> — {c.issuer}, {c.year}</li>)}
        </ul>
      </div>
    </section>
  );
}

/** Experience written like a git log. */
function Log({ person }: { person: Person }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 60%'] });
  const h = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);
  const items = [...person.experience, ...person.education.map(e => ({ ...e, text: e.text || '' }))];
  return (
    <section id="log" className="py-24 border-t border-line scroll-mt-16">
      <div className="wrap grid lg:grid-cols-[0.6fr_1.4fr] gap-12">
        <div>
          <Label n="04" t="Experience" />
          <h2 className="mt-6 font-display text-4xl sm:text-5xl font-bold tracking-tight">git log --career</h2>
        </div>
        <div ref={ref} className="relative pl-8 font-mono text-sm">
          <span className="absolute left-[5px] top-2 bottom-2 w-px bg-line" aria-hidden />
          <motion.span style={{ height: h }} className="absolute left-[5px] top-2 w-px bg-accent" aria-hidden />
          {items.map((x, i) => (
            <Reveal key={x.title + x.when} delay={i * 0.05} className="relative pb-10 last:pb-0">
              <span className="absolute -left-8 top-1 w-[11px] h-[11px] rounded-full border-2 border-accent bg-bg" />
              <div className="text-accent">commit {((i + 7) * 2654435761 % 0xfffffff).toString(16).slice(0, 7)}</div>
              <div className="text-muted">Date: {x.when}</div>
              <div className="mt-2 font-sans text-xl font-semibold">{x.title} <span className="text-muted font-normal">@ {x.org}</span></div>
              {x.text && <p className="mt-1 font-sans text-muted">{x.text}</p>}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact({ person }: { person: Person }) {
  const c = useContact(person);
  return (
    <section id="contact" className="py-24 border-t border-line scroll-mt-16">
      <div className="wrap">
        <Label n="05" t="Contact" />
        <Reveal kind="clip" className="mt-8">
          <a href={`mailto:${person.email}`} className="group block font-display font-bold tracking-[-0.04em] text-[11vw] sm:text-[8vw] lg:text-[110px] leading-none break-all">
            {person.email.replace('@example.com', '')}<span className="text-accent">@</span><span className="text-muted group-hover:text-fg transition-colors">example.com</span>
          </a>
        </Reveal>
        <div className="mt-4 flex items-center gap-5 text-muted"><CopyEmail email={person.email} /><SocialLinks person={person} /></div>
        <div className="mt-14 max-w-2xl">
          {c.sent ? <p className="text-xl" role="status">Thanks, {c.f.name.split(' ')[0]}. In a real portfolio this lands in Arjun's inbox. <button onClick={() => c.setSent(false)} className="text-accent underline">Send another</button></p>
            : <ContactFields c={c} fieldClass="w-full h-12 bg-transparent border-b border-line focus:border-accent outline-none text-lg placeholder:text-muted" buttonClass="btn-accent h-12 px-7 font-mono text-xs uppercase tracking-[0.14em]" />}
        </div>
      </div>
    </section>
  );
}
