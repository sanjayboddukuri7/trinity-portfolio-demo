import { useEffect, useMemo, useState, type FormEvent, type ReactNode } from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeft, ArrowRight, ArrowUpRight, Award, BadgeCheck, Briefcase, Check, Download, FileText, GraduationCap, MapPin, Menu, MessageCircle, Printer, Quote, Sparkles, X,
} from 'lucide-react';
import { PEOPLE, type Person, type Project } from './people';
import { ProjectArt } from './ProjectArt';
import { Avatar, PrototypeBar, Reveal, START_PROJECT_URL, TRINITY_URL, TrinityCredit, SocialLinks, scrollToId, trinityWhatsapp, useTheme } from './shared';

/* ---------- shared page frame ---------- */

function Frame({ person, children }: { person: Person; children: ReactNode }) {
  useTheme(person.theme);
  const index = PEOPLE.indexOf(person);
  return (
    <>
      <PrototypeBar person={person} index={index} total={PEOPLE.length} prev={PEOPLE[index - 1]} next={PEOPLE[index + 1]} />
      {children}
      <Footer person={person} next={PEOPLE[index + 1]} />
    </>
  );
}

function Nav({ person, home = true }: { person: Person; home?: boolean }) {
  const [open, setOpen] = useState(false);
  const links = [{ id: 'about', l: 'About' }, { id: 'work', l: person.workLabel }, { id: 'experience', l: 'Experience' }, { id: 'contact', l: 'Contact' }];
  const go = (id: string) => {
    setOpen(false);
    if (home) scrollToId(id);
    else window.location.hash = `#/${person.slug}`;
  };
  return (
    <header className="no-print sticky top-0 z-40 bg-bg border-b border-line">
      <div className="wrap h-16 flex items-center justify-between gap-4">
        <a href={`#/${person.slug}`} className="flex items-center gap-2.5">
          <Avatar person={person} size="sm" />
          <span className="font-display font-bold text-lg">{person.name}</span>
        </a>
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-muted">
          {links.map(l => <button key={l.id} onClick={() => go(l.id)} className="hover:text-fg">{l.l}</button>)}
        </nav>
        <div className="flex items-center gap-2">
          <a href={`#/${person.slug}/resume`} className="btn-accent h-10 hidden sm:inline-flex"><FileText className="w-4 h-4" /> Resume</a>
          <button className="md:hidden p-2 -mr-2" onClick={() => setOpen(o => !o)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open}>
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="md:hidden wrap pb-4 flex flex-col">
          {links.map(l => <button key={l.id} onClick={() => go(l.id)} className="py-3 text-left border-b border-line">{l.l}</button>)}
          <a href={`#/${person.slug}/resume`} className="btn-accent mt-3"><FileText className="w-4 h-4" /> Resume</a>
        </nav>
      )}
    </header>
  );
}

/* ---------- main portfolio page ---------- */

export function Portfolio({ person }: { person: Person }) {
  useEffect(() => {
    document.title = `${person.name} · ${person.role} — Trinity Portfolio (Prototype)`;
  }, [person]);
  return (
    <Frame person={person}>
      <Nav person={person} />
      <Hero person={person} />
      <About person={person} />
      <Work person={person} />
      <Experience person={person} />
      <Certificates person={person} />
      <Testimonials person={person} />
      <Contact person={person} />
    </Frame>
  );
}

function Typed({ words }: { words: string[] }) {
  const [i, setI] = useState(0);
  const [n, setN] = useState(0);
  const [deleting, setDeleting] = useState(false);
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      setN(words[i].length);
      const t = setTimeout(() => setI(x => (x + 1) % words.length), 2500);
      return () => clearTimeout(t);
    }
    const word = words[i];
    let t: number;
    if (!deleting && n < word.length) t = window.setTimeout(() => setN(n + 1), 55);
    else if (!deleting) t = window.setTimeout(() => setDeleting(true), 1800);
    else if (n > 0) t = window.setTimeout(() => setN(n - 1), 28);
    else t = window.setTimeout(() => { setDeleting(false); setI((i + 1) % words.length); }, 200);
    return () => clearTimeout(t);
  }, [n, deleting, i, words]);
  return (
    <span className="text-accent" aria-label={words.join(', ')}>
      <span aria-hidden>{words[i].slice(0, n)}</span><span className="caret" aria-hidden>|</span>
    </span>
  );
}

function Hero({ person }: { person: Person }) {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none" style={{ background: `radial-gradient(50% 60% at 85% 20%, ${person.theme.avatar[0]}22, transparent 70%)` }} />
      <div className="wrap relative pt-14 sm:pt-20 pb-16 grid lg:grid-cols-[1.2fr_0.8fr] gap-12 items-center">
        <div>
          <motion.span initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="chip gap-2">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" /> {person.availability}
          </motion.span>
          <motion.h1 initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05, duration: 0.6 }}
            className="mt-6 font-display text-5xl sm:text-7xl font-bold leading-[1.02] tracking-tight">
            Hi, I'm {person.name.split(' ')[0]}.
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.12 }} className="mt-4 font-display text-2xl sm:text-3xl font-semibold min-h-[2.5em] sm:min-h-[1.4em]">
            <Typed words={person.roles} />
          </motion.p>
          <p className="mt-4 text-lg text-muted max-w-xl">{person.intro}</p>
          <p className="mt-3 text-sm text-muted flex items-center gap-1.5"><MapPin className="w-4 h-4" /> {person.location}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <button onClick={() => scrollToId('work')} className="btn-accent">See my {person.workLabel.toLowerCase()} <ArrowRight className="w-4 h-4" /></button>
            <a href={`#/${person.slug}/resume`} className="btn-line"><Download className="w-4 h-4" /> Download resume</a>
          </div>
          <div className="mt-8"><SocialLinks person={person} /></div>
        </div>
        <motion.div initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.15, duration: 0.7 }} className="justify-self-center">
          <Avatar person={person} size="xl" />
        </motion.div>
      </div>
    </section>
  );
}

function Section({ id, eyebrow, title, children, soft = false }: { id?: string; eyebrow: string; title: string; children: ReactNode; soft?: boolean }) {
  return (
    <section id={id} className={`py-16 sm:py-24 ${soft ? 'bg-soft' : ''}`}>
      <div className="wrap">
        <Reveal className="mb-10">
          <p className="eyebrow">{eyebrow}</p>
          <h2 className="mt-2 font-display text-3xl sm:text-5xl font-bold tracking-tight">{title}</h2>
        </Reveal>
        {children}
      </div>
    </section>
  );
}

function About({ person }: { person: Person }) {
  return (
    <Section id="about" eyebrow="About me" title="A little about me" soft>
      <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-10">
        <Reveal className="space-y-4 text-lg leading-relaxed text-muted">{person.about.map(p => <p key={p}>{p}</p>)}</Reveal>
        <Reveal delay={0.08} className="grid grid-cols-3 lg:grid-cols-1 gap-3">
          {person.stats.map(s => (
            <div key={s.l} className="rounded-2xl border border-line bg-card p-4 sm:p-5">
              <div className="font-display text-3xl sm:text-4xl font-bold text-accent">{s.v}</div>
              <div className="text-xs sm:text-sm text-muted mt-1">{s.l}</div>
            </div>
          ))}
        </Reveal>
      </div>
      <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {person.skills.map((g, i) => (
          <Reveal key={g.group} delay={i * 0.05}>
            <div className="h-full rounded-2xl border border-line bg-card p-5">
              <h3 className="font-semibold flex items-center gap-2"><Sparkles className="w-4 h-4 text-accent" /> {g.group}</h3>
              <div className="mt-3 flex flex-wrap gap-1.5">{g.items.map(s => <span key={s} className="chip">{s}</span>)}</div>
            </div>
          </Reveal>
        ))}
      </div>
      {person.extra && (
        <div className="mt-10 grid sm:grid-cols-3 gap-4">
          {person.extra.items.map(x => (
            <Reveal key={x.label}>
              <div className="h-full rounded-2xl border border-line bg-card p-5">
                <div className="flex items-center gap-2 font-semibold"><Award className="w-4 h-4 text-accent" /> {x.label}</div>
                <p className="mt-2 text-sm text-muted">{x.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      )}
    </Section>
  );
}

function ProjectCard({ person, p, i }: { person: Person; p: Project; i: number }) {
  return (
    <Reveal delay={(i % 2) * 0.06} className="h-full">
      <a href={`#/${person.slug}/project/${p.slug}`} className="group h-full rounded-3xl border border-line bg-card overflow-hidden flex flex-col hover:-translate-y-1 transition-transform">
        <ProjectArt kind={p.art} colors={p.colors} title={p.title} className="h-56 group-hover:[&>div:last-child]:scale-[1.03] [&>div:last-child]:transition-transform" />
        <div className="p-6 flex-1 flex flex-col">
          <div className="flex flex-wrap gap-1.5">{p.tags.map(t => <span key={t} className="chip">{t}</span>)}<span className="chip">{p.year}</span></div>
          <h3 className="mt-3 font-display text-2xl font-bold">{p.title}</h3>
          <p className="mt-1 text-muted flex-1">{p.tagline}</p>
          <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-accent">
            {person.workLabel === 'Case studies' ? 'Read the case study' : 'View project'} <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </span>
        </div>
      </a>
    </Reveal>
  );
}

function Work({ person }: { person: Person }) {
  const tags = useMemo(() => ['All', ...new Set(person.projects.flatMap(p => p.tags))], [person]);
  const [tag, setTag] = useState('All');
  const list = tag === 'All' ? person.projects : person.projects.filter(p => p.tags.includes(tag));
  return (
    <Section id="work" eyebrow={person.workLabel} title={person.workLabel === 'Case studies' ? 'Results I have delivered' : 'Things I have built'}>
      <div className="flex flex-wrap gap-2 mb-8" role="group" aria-label="Filter">
        {tags.map(t => (
          <button key={t} onClick={() => setTag(t)} aria-pressed={tag === t}
            className={`h-9 px-4 rounded-full text-sm font-medium border transition-colors ${tag === t ? 'bg-fg text-bg border-fg' : 'border-line hover:bg-soft'}`}>{t}</button>
        ))}
      </div>
      <div key={tag} className="grid md:grid-cols-2 gap-5">
        {list.map((p, i) => <ProjectCard key={p.slug} person={person} p={p} i={i} />)}
      </div>
    </Section>
  );
}

function Timeline({ items, icon: Icon }: { items: { when: string; title: string; org: string; text?: string }[]; icon: typeof Briefcase }) {
  return (
    <ol className="relative border-l-2 border-line ml-3 space-y-8">
      {items.map((x, i) => (
        <Reveal key={x.title + x.when} delay={i * 0.05}>
          <li className="pl-8 relative">
            <span className="absolute -left-[17px] top-0 w-8 h-8 rounded-full bg-accent text-on-accent grid place-items-center ring-4 ring-bg"><Icon className="w-4 h-4" /></span>
            <div className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">{x.when}</div>
            <div className="mt-1 font-display text-xl font-bold">{x.title}</div>
            <div className="text-sm font-medium text-accent">{x.org}</div>
            {x.text && <p className="mt-1.5 text-muted">{x.text}</p>}
          </li>
        </Reveal>
      ))}
    </ol>
  );
}

function Experience({ person }: { person: Person }) {
  return (
    <Section id="experience" eyebrow="Journey" title="Experience & education" soft>
      <div className="grid lg:grid-cols-2 gap-12">
        <div>
          <h3 className="mb-6 font-semibold text-lg flex items-center gap-2"><Briefcase className="w-5 h-5 text-accent" /> Experience</h3>
          <Timeline items={person.experience} icon={Briefcase} />
        </div>
        <div>
          <h3 className="mb-6 font-semibold text-lg flex items-center gap-2"><GraduationCap className="w-5 h-5 text-accent" /> Education</h3>
          <Timeline items={person.education} icon={GraduationCap} />
        </div>
      </div>
    </Section>
  );
}

function Certificates({ person }: { person: Person }) {
  return (
    <Section eyebrow="Certificates" title="Certificates & awards">
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {person.certificates.map((c, i) => (
          <Reveal key={c.title} delay={i * 0.05} className="h-full">
            <div className="h-full rounded-2xl border border-line bg-card p-5 flex flex-col">
              <BadgeCheck className="w-7 h-7 text-accent" />
              <div className="mt-3 font-semibold leading-snug flex-1">{c.title}</div>
              <div className="mt-2 text-sm text-muted">{c.issuer} · {c.year}</div>
            </div>
          </Reveal>
        ))}
      </div>
      <p className="mt-4 text-xs text-muted">Sample certificates for a made-up person.</p>
    </Section>
  );
}

function Testimonials({ person }: { person: Person }) {
  return (
    <section className="py-16 bg-soft">
      <div className="wrap grid md:grid-cols-2 gap-5">
        {person.testimonials.map((t, i) => (
          <Reveal key={t.name} delay={i * 0.06}>
            <figure className="h-full rounded-3xl border border-line bg-card p-7">
              <Quote className="w-6 h-6 text-accent" />
              <blockquote className="mt-3 font-display text-xl sm:text-2xl leading-snug">{t.text}</blockquote>
              <figcaption className="mt-4 text-sm text-muted">{t.name} · {t.role}</figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Contact({ person }: { person: Person }) {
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
  return (
    <Section id="contact" eyebrow="Contact" title="Let's work together">
      <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-10">
        <Reveal>
          <p className="text-lg text-muted">Have a project, a job opening or just a question? Send a message and I will reply within a day.</p>
          <a href={`mailto:${person.email}`} className="mt-6 inline-block font-display text-2xl font-bold underline decoration-accent underline-offset-4">{person.email}</a>
          <p className="mt-1 text-xs text-muted">Sample email address.</p>
          <div className="mt-6"><SocialLinks person={person} /></div>
        </Reveal>
        <Reveal delay={0.08}>
          <div className="rounded-3xl border border-line bg-card p-6 sm:p-8">
            {sent ? (
              <div className="py-8 text-center" role="status">
                <span className="mx-auto w-14 h-14 rounded-full bg-accent text-on-accent grid place-items-center"><Check className="w-7 h-7" /></span>
                <h3 className="mt-4 font-display text-2xl font-bold">Thanks, {f.name.trim().split(' ')[0]}!</h3>
                <p className="mt-2 text-muted">In a real portfolio, {person.name.split(' ')[0]} gets your message right away. Prototype only: nothing was sent.</p>
                <button onClick={() => setSent(false)} className="btn-line mt-6">Send another</button>
              </div>
            ) : (
              <form onSubmit={submit} noValidate className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <label className="block"><span className="text-sm font-medium">Name</span><input className="field mt-1.5" value={f.name} onChange={e => setF({ ...f, name: e.target.value })} autoComplete="name" /></label>
                  <label className="block"><span className="text-sm font-medium">Email</span><input className="field mt-1.5" value={f.email} onChange={e => setF({ ...f, email: e.target.value })} type="email" autoComplete="email" /></label>
                </div>
                <label className="block"><span className="text-sm font-medium">Message</span>
                  <textarea rows={5} className="field mt-1.5 h-auto py-3 resize-none" value={f.message} onChange={e => setF({ ...f, message: e.target.value })} placeholder="Tell me about your project or role…" />
                </label>
                {error && <p className="text-sm font-medium text-red-500">{error}</p>}
                <button className="btn-accent">Send message <ArrowRight className="w-4 h-4" /></button>
                <p className="text-xs text-muted">Prototype: the form saves only in your browser.</p>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

function Footer({ person, next }: { person: Person; next?: Person }) {
  return (
    <footer className="no-print border-t border-line bg-card">
      <div className="wrap py-10 grid gap-6 md:grid-cols-[1fr_auto] items-start">
        <div className="max-w-xl">
          <div className="font-display text-xl font-bold">{person.name}</div>
          <p className="mt-2 text-sm text-muted">
            A sample {person.kind.toLowerCase()} from <a href="#/" className="font-semibold text-fg underline underline-offset-2">Trinity Portfolio (Prototype)</a> by{' '}
            <a href={TRINITY_URL} target="_blank" rel="noreferrer" className="font-semibold text-fg underline underline-offset-2">Trinity Tech</a>. {person.name}, the employers, projects, numbers and certificates are made up. The avatar and project covers are illustrations.
          </p>
        </div>
        <div className="flex flex-col items-start md:items-end gap-3">
          <a href={START_PROJECT_URL} target="_blank" rel="noreferrer" className="btn-accent">Get your own portfolio <ArrowUpRight className="w-4 h-4" /></a>
          <div className="flex gap-3 text-sm font-semibold">
            <a href={trinityWhatsapp(`the ${person.kind.toLowerCase()}`)} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:underline"><MessageCircle className="w-4 h-4" /> WhatsApp Trinity Tech</a>
            {next && <a href={`#/${next.slug}`} className="hover:underline">Next model →</a>}
          </div>
          <TrinityCredit dark={person.theme.dark} />
        </div>
      </div>
    </footer>
  );
}

/* ---------- project detail page ---------- */

export function ProjectPage({ person, project }: { person: Person; project: Project }) {
  const i = person.projects.indexOf(project);
  const next = person.projects[(i + 1) % person.projects.length];
  useEffect(() => {
    document.title = `${project.title} · ${person.name} — Trinity Portfolio (Prototype)`;
  }, [person, project]);
  return (
    <Frame person={person}>
      <Nav person={person} home={false} />
      <article className="wrap py-10 sm:py-14">
        <a href={`#/${person.slug}`} className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted hover:text-fg"><ArrowLeft className="w-4 h-4" /> All {person.workLabel.toLowerCase()}</a>
        <div className="mt-6 flex flex-wrap gap-1.5">{project.tags.map(t => <span key={t} className="chip">{t}</span>)}<span className="chip">{project.year}</span></div>
        <h1 className="mt-4 font-display text-4xl sm:text-6xl font-bold tracking-tight">{project.title}</h1>
        <p className="mt-3 text-xl text-muted max-w-2xl">{project.tagline}</p>
        <ProjectArt kind={project.art} colors={project.colors} title={project.title} className="mt-10 h-72 sm:h-[420px] rounded-3xl" />
        <div className="mt-12 grid lg:grid-cols-[1fr_320px] gap-12">
          <div className="space-y-10">
            <section>
              <h2 className="font-display text-2xl font-bold">The problem</h2>
              <p className="mt-3 text-lg text-muted leading-relaxed">{project.problem}</p>
            </section>
            <section>
              <h2 className="font-display text-2xl font-bold">What I did</h2>
              <p className="mt-3 text-lg text-muted leading-relaxed">{project.solution}</p>
            </section>
            <section>
              <h2 className="font-display text-2xl font-bold">Results</h2>
              <ul className="mt-4 grid sm:grid-cols-2 gap-3">
                {project.outcomes.map(o => (
                  <li key={o} className="rounded-2xl border border-line bg-card p-4 flex gap-3"><Check className="w-5 h-5 text-accent shrink-0 mt-0.5" /><span>{o}</span></li>
                ))}
              </ul>
              <p className="mt-3 text-xs text-muted">Sample results for a made-up project.</p>
            </section>
          </div>
          <aside className="space-y-5">
            <div className="rounded-2xl border border-line bg-card p-5">
              <div className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">My role</div>
              <div className="mt-1 font-semibold">{project.role}</div>
              <div className="mt-4 text-xs font-semibold uppercase tracking-[0.12em] text-muted">Year</div>
              <div className="mt-1 font-semibold">{project.year}</div>
              <div className="mt-4 text-xs font-semibold uppercase tracking-[0.12em] text-muted">Tools</div>
              <div className="mt-2 flex flex-wrap gap-1.5">{project.stack.map(s => <span key={s} className="chip">{s}</span>)}</div>
            </div>
            <a href={`#/${person.slug}/project/${next.slug}`} className="group block rounded-2xl border border-line bg-card p-5 hover:bg-soft">
              <div className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">Next</div>
              <div className="mt-1 font-display text-xl font-bold flex items-center justify-between gap-2">{next.title} <ArrowRight className="w-5 h-5 text-accent group-hover:translate-x-1 transition-transform" /></div>
            </a>
          </aside>
        </div>
      </article>
    </Frame>
  );
}

/* ---------- resume page (prints as a PDF) ---------- */

export function ResumePage({ person }: { person: Person }) {
  useTheme(person.theme);
  const index = PEOPLE.indexOf(person);
  useEffect(() => {
    document.title = `${person.name} — Resume`;
  }, [person]);
  return (
    <>
      <PrototypeBar person={person} index={index} total={PEOPLE.length} prev={PEOPLE[index - 1]} next={PEOPLE[index + 1]} />
      <div className="no-print wrap pt-8 flex flex-wrap items-center justify-between gap-3">
        <a href={`#/${person.slug}`} className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted hover:text-fg"><ArrowLeft className="w-4 h-4" /> Back to portfolio</a>
        <div className="flex items-center gap-3">
          <span className="text-xs text-muted hidden sm:inline">Choose "Save as PDF" in the print window</span>
          <button onClick={() => window.print()} className="btn-accent"><Printer className="w-4 h-4" /> Download PDF</button>
        </div>
      </div>
      <main className="print-sheet max-w-[800px] mx-auto my-8 bg-white text-[#111827] rounded-2xl shadow-[0_20px_60px_-25px_rgba(0,0,0,0.35)] border border-black/5 p-8 sm:p-12 text-[14px] leading-relaxed">
        <header className="flex items-start justify-between gap-6 border-b border-black/10 pb-5">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">{person.name}</h1>
            <div className="mt-1 text-base font-semibold" style={{ color: person.theme.dark ? person.theme.avatar[1] : person.theme.accent }}>{person.role}</div>
            <div className="mt-2 text-[13px] text-black/60">{person.location} · {person.email} · sample-portfolio.vercel.app</div>
          </div>
          <div className="w-16 h-16 rounded-full grid place-items-center text-white text-xl font-bold shrink-0" style={{ background: `linear-gradient(135deg, ${person.theme.avatar[0]}, ${person.theme.avatar[1]})` }}>{person.initials}</div>
        </header>
        <section className="mt-5">
          <h2 className="text-[11px] font-bold uppercase tracking-[0.18em] text-black/50">Summary</h2>
          <p className="mt-1.5">{person.intro} {person.about[1] ?? person.about[0]}</p>
        </section>
        <section className="mt-5">
          <h2 className="text-[11px] font-bold uppercase tracking-[0.18em] text-black/50">Experience</h2>
          <div className="mt-2 space-y-3">
            {person.experience.map(x => (
              <div key={x.title + x.when}>
                <div className="flex justify-between gap-4"><b>{x.title} · {x.org}</b><span className="text-black/60 shrink-0">{x.when}</span></div>
                <div className="text-black/75">{x.text}</div>
              </div>
            ))}
          </div>
        </section>
        <section className="mt-5">
          <h2 className="text-[11px] font-bold uppercase tracking-[0.18em] text-black/50">{person.workLabel}</h2>
          <ul className="mt-2 space-y-1.5 list-disc pl-5">
            {person.projects.slice(0, 4).map(p => <li key={p.slug}><b>{p.title}</b>: {p.tagline} {p.outcomes[0]}.</li>)}
          </ul>
        </section>
        <section className="mt-5">
          <h2 className="text-[11px] font-bold uppercase tracking-[0.18em] text-black/50">Skills</h2>
          <div className="mt-1.5 space-y-1">{person.skills.map(g => <div key={g.group}><b>{g.group}:</b> {g.items.join(', ')}</div>)}</div>
        </section>
        <section className="mt-5 grid sm:grid-cols-2 gap-6">
          <div>
            <h2 className="text-[11px] font-bold uppercase tracking-[0.18em] text-black/50">Education</h2>
            <div className="mt-2 space-y-2">
              {person.education.map(e => <div key={e.title}><b>{e.title}</b><div className="text-black/70">{e.org}, {e.when}{e.text ? ` · ${e.text}` : ''}</div></div>)}
            </div>
          </div>
          <div>
            <h2 className="text-[11px] font-bold uppercase tracking-[0.18em] text-black/50">Certificates</h2>
            <ul className="mt-2 space-y-1">{person.certificates.map(c => <li key={c.title}>{c.title} <span className="text-black/60">({c.issuer}, {c.year})</span></li>)}</ul>
          </div>
        </section>
        <p className="mt-8 pt-4 border-t border-black/10 text-[11px] text-black/45">Sample resume of a made-up person, from Trinity Portfolio (Prototype) by Trinity Tech.</p>
      </main>
    </>
  );
}
