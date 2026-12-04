import { useEffect, useState, type ReactNode } from 'react';
import {
  ArrowLeft, ArrowRight, ArrowUpRight, Check, FileText, Menu, MessageCircle, Printer, X,
} from 'lucide-react';
import { PEOPLE, type Person, type Project } from './people';
import { ProjectArt } from './ProjectArt';
import { Reveal } from './trinity/kit';
import { Developer } from './designs/Developer';
import { Designer } from './designs/Designer';
import { Student } from './designs/Student';
import { Professional } from './designs/Professional';
import { Avatar, PrototypeBar, START_PROJECT_URL, TRINITY_URL, TrinityCredit, scrollToId, trinityWhatsapp, useTheme } from './shared';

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
    document.title = `${person.name} · ${person.role} — Portfolio (Prototype)`;
  }, [person]);
  return (
    <Frame person={person}>
      {person.slug === 'developer' ? <Developer person={person} />
        : person.slug === 'designer' ? <Designer person={person} />
        : person.slug === 'student' ? <Student person={person} />
        : <Professional person={person} />}
    </Frame>
  );
}

function Footer({ person, next }: { person: Person; next?: Person }) {
  return (
    <footer className="no-print border-t border-line bg-card">
      <div className="wrap py-10 grid gap-6 md:grid-cols-[1fr_auto] items-start">
        <div className="max-w-xl">
          <div className="font-display text-xl font-bold">{person.name}</div>
          <p className="mt-2 text-sm text-muted">
            A sample {person.kind.toLowerCase()} from <a href="#/all" className="font-semibold text-fg underline underline-offset-2">Portfolio (Prototype)</a> by{' '}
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
    document.title = `${project.title} · ${person.name} — Portfolio (Prototype)`;
  }, [person, project]);
  return (
    <Frame person={person}>
      <Nav person={person} home={false} />
      <article className="wrap py-10 sm:py-14">
        <a href={`#/${person.slug}`} className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted hover:text-fg"><ArrowLeft className="w-4 h-4" /> All {person.workLabel.toLowerCase()}</a>
        <div className="mt-6 flex flex-wrap gap-1.5">{project.tags.map(t => <span key={t} className="chip">{t}</span>)}<span className="chip">{project.year}</span></div>
        <h1 className="mt-4 font-display text-4xl sm:text-6xl font-bold tracking-tight">{project.title}</h1>
        <p className="mt-3 text-xl text-muted max-w-2xl">{project.tagline}</p>
        <Reveal kind="clip" className="mt-10"><ProjectArt kind={project.art} colors={project.colors} title={project.title} className="h-72 sm:h-[460px] rounded-3xl" /></Reveal>
        <div className="mt-14 grid lg:grid-cols-[1fr_320px] gap-12 items-start">
          <div className="space-y-14">
            {([['The problem', project.problem], ['What I did', project.solution]] as const).map(([h, t], k) => (
              <Reveal key={h}>
                <section className="grid sm:grid-cols-[5rem_1fr] gap-2 sm:gap-6">
                  <span className="font-display text-5xl font-bold text-transparent [-webkit-text-stroke:1.5px_var(--accent)] leading-none">{String(k + 1).padStart(2, '0')}</span>
                  <div>
                    <h2 className="font-display text-2xl sm:text-3xl font-bold">{h}</h2>
                    <p className="mt-3 text-lg text-muted leading-relaxed">{t}</p>
                  </div>
                </section>
              </Reveal>
            ))}
            <Reveal>
              <section className="grid sm:grid-cols-[5rem_1fr] gap-2 sm:gap-6">
                <span className="font-display text-5xl font-bold text-transparent [-webkit-text-stroke:1.5px_var(--accent)] leading-none">03</span>
                <div>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold">Results</h2>
                  <ul className="mt-5 grid sm:grid-cols-2 gap-3">
                    {project.outcomes.map((o, k) => (
                      <li key={o} className={`rounded-2xl p-5 flex gap-3 ${k === 0 ? 'bg-accent text-on-accent shadow-[0_24px_50px_-28px_var(--accent)]' : 'border border-line bg-card'}`}><Check className={`w-5 h-5 shrink-0 mt-0.5 ${k === 0 ? '' : 'text-accent'}`} /><span className="font-medium">{o}</span></li>
                    ))}
                  </ul>
                  <p className="mt-3 text-xs text-muted">Sample results for a made-up project.</p>
                </div>
              </section>
            </Reveal>
          </div>
          <aside className="space-y-5 lg:sticky lg:top-24">
            <div className="relative overflow-hidden rounded-2xl border border-line bg-card p-5">
              <span className="absolute inset-x-0 top-0 h-1 bg-accent" aria-hidden />
              <div className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">My role</div>
              <div className="mt-1 font-semibold">{project.role}</div>
              <div className="mt-4 text-xs font-semibold uppercase tracking-[0.12em] text-muted">Year</div>
              <div className="mt-1 font-semibold">{project.year}</div>
              <div className="mt-4 text-xs font-semibold uppercase tracking-[0.12em] text-muted">Tools</div>
              <div className="mt-2 flex flex-wrap gap-1.5">{project.stack.map(s => <span key={s} className="chip">{s}</span>)}</div>
            </div>
          </aside>
        </div>
        <a href={`#/${person.slug}/project/${next.slug}`} className="group mt-20 block relative overflow-hidden rounded-3xl border border-line">
          <ProjectArt kind={next.art} colors={next.colors} title={next.title} className="h-56 sm:h-72 transition-transform duration-700 ease-out group-hover:scale-[1.04]" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 flex items-end justify-between gap-4 text-white">
            <div>
              <div className="text-xs font-semibold uppercase tracking-[0.18em] text-white/70">Next project</div>
              <div className="mt-1 font-display text-3xl sm:text-5xl font-bold">{next.title}</div>
            </div>
            <span className="w-14 h-14 rounded-full bg-white text-black grid place-items-center shrink-0 group-hover:rotate-[-45deg] transition-transform duration-500"><ArrowRight className="w-6 h-6" /></span>
          </div>
        </a>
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
        <p className="mt-8 pt-4 border-t border-black/10 text-[11px] text-black/45">Sample resume of a made-up person, from Portfolio (Prototype) by Trinity Tech.</p>
      </main>
    </>
  );
}
