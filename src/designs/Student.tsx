import { useRef, type ReactNode } from 'react';
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'motion/react';
import { ArrowRight, Award, Download, GraduationCap, Trophy } from 'lucide-react';
import type { Person, Project } from '../people';
import { ProjectArt } from '../ProjectArt';
import { CountUp, Reveal, reducedMotion, scrollToId } from '../trinity/kit';
import { ContactFields, CopyEmail, useContact } from '../blocks';
import { SocialLinks } from '../shared';

/* Student: a clean notebook page. Grid paper, cobalt ink, a yellow highlighter, a college ID card. */

const hand = 'font-[Caveat] text-2xl text-accent';

/** A yellow highlighter stroke that sweeps under the words when they scroll into view. */
function Mark({ children }: { children: ReactNode }) {
  return (
    <span className="relative inline-block">
      <motion.span className="absolute left-[-2%] right-[-2%] bottom-[0.08em] h-[0.42em] bg-[#FFD84D] -z-0 origin-left rounded-sm" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.5, ease: [0.65, 0, 0.35, 1] }} aria-hidden />
      <span className="relative">{children}</span>
    </span>
  );
}

export function Student({ person }: { person: Person }) {
  return (
    <div className="text-fg bg-bg bg-[linear-gradient(var(--line)_1px,transparent_1px),linear-gradient(90deg,var(--line)_1px,transparent_1px)] bg-[size:28px_28px] [background-position:-1px_-1px]">
      <Nav person={person} />
      <Hero person={person} />
      <Numbers person={person} />
      <Projects person={person} />
      <Journey person={person} />
      <Skills person={person} />
      <Contact person={person} />
    </div>
  );
}

function Nav({ person }: { person: Person }) {
  return (
    <header className="no-print sticky top-0 z-40 bg-bg/90 backdrop-blur border-b border-line">
      <div className="wrap h-16 flex items-center justify-between">
        <a href={`#/${person.slug}`} className="font-display font-bold text-lg">rahul<span className="text-accent">teja</span></a>
        <nav className="hidden md:flex gap-1 text-sm font-medium">
          {[['projects', 'Projects'], ['journey', 'Journey'], ['skills', 'Skills'], ['contact', 'Contact']].map(([id, l]) => <button key={id} onClick={() => scrollToId(id)} className="px-3 h-9 rounded-full hover:bg-soft">{l}</button>)}
        </nav>
        <a href={`#/${person.slug}/resume`} className="h-10 px-4 rounded-full bg-fg text-bg text-sm font-semibold inline-flex items-center gap-2"><Download className="w-4 h-4" /> Resume</a>
      </div>
    </header>
  );
}

function Hero({ person }: { person: Person }) {
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 150, damping: 15 });
  const sry = useSpring(ry, { stiffness: 150, damping: 15 });
  return (
    <section className="wrap pt-14 sm:pt-20 pb-20 grid lg:grid-cols-[1.15fr_0.85fr] gap-14 items-center">
      <div>
        <motion.p initial={{ opacity: 0, rotate: -3 }} animate={{ opacity: 1, rotate: -3 }} className={hand}>hey, I'm {person.name.split(' ')[0]} 👋</motion.p>
        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="mt-3 font-display text-[44px] sm:text-[68px] leading-[1.02] font-bold tracking-tight">
          Final-year CSE. <Mark>Two internships.</Mark> I build things that <Mark>people use.</Mark>
        </motion.h1>
        <p className="mt-6 text-lg text-muted max-w-xl">{person.intro}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <button onClick={() => scrollToId('projects')} className="h-12 px-6 rounded-full bg-accent text-on-accent font-semibold inline-flex items-center gap-2 shadow-[4px_4px_0_#111] hover:shadow-[2px_2px_0_#111] hover:translate-x-0.5 hover:translate-y-0.5 transition-all">See my projects <ArrowRight className="w-4 h-4" /></button>
          <a href={`#/${person.slug}/resume`} className="h-12 px-6 rounded-full border-2 border-fg font-semibold inline-flex items-center gap-2 bg-card">Download resume</a>
        </div>
      </div>
      <div className="justify-self-center [perspective:1000px]"
        onPointerMove={e => { if (reducedMotion()) return; const r = e.currentTarget.getBoundingClientRect(); ry.set(((e.clientX - r.left) / r.width - 0.5) * 18); rx.set(-((e.clientY - r.top) / r.height - 0.5) * 18); }}
        onPointerLeave={() => { rx.set(0); ry.set(0); }}>
        <motion.div initial={{ y: -200, rotate: 8, opacity: 0 }} animate={{ y: 0, rotate: -2, opacity: 1 }} transition={{ type: 'spring', stiffness: 60, damping: 11, delay: 0.3 }}
          style={{ rotateX: srx, rotateY: sry }} className="relative w-[300px] sm:w-[340px]">
          <div className="mx-auto w-16 h-24 -mb-6 rounded-b-xl bg-gradient-to-b from-accent to-[#1E3CB8]" aria-hidden />
          <div className="relative rounded-[22px] bg-card border-2 border-fg shadow-[8px_8px_0_#111] overflow-hidden">
            <div className="h-16 bg-accent text-on-accent px-5 flex items-center justify-between">
              <span className="font-display font-bold tracking-wide text-sm">SAMPLE ENGINEERING COLLEGE</span>
              <GraduationCap className="w-6 h-6" />
            </div>
            <div className="p-5 flex gap-4">
              <div className="w-24 h-28 rounded-xl bg-soft border-2 border-fg grid place-items-center font-display text-3xl font-bold text-accent">{person.initials}</div>
              <dl className="text-sm space-y-1.5">
                <div><dt className="text-[10px] uppercase tracking-[0.15em] text-muted">Name</dt><dd className="font-bold">{person.name}</dd></div>
                <div><dt className="text-[10px] uppercase tracking-[0.15em] text-muted">Branch</dt><dd className="font-semibold">B.Tech CSE · 2027</dd></div>
                <div><dt className="text-[10px] uppercase tracking-[0.15em] text-muted">CGPA</dt><dd className="font-semibold">8.7 / 10</dd></div>
              </dl>
            </div>
            <div className="px-5 pb-5 flex items-center justify-between">
              <span className="text-xs font-semibold rounded-full bg-[#FFD84D] px-2.5 py-1">{person.availability}</span>
              <div className="flex gap-[2px] h-8" aria-hidden>{Array.from({ length: 22 }).map((_, i) => <span key={i} className="bg-fg" style={{ width: (i * 7) % 3 + 1 }} />)}</div>
            </div>
          </div>
          <p className={hand + ' absolute -right-4 -bottom-12 rotate-[-6deg] text-xl'}>yes, that's me ↑</p>
        </motion.div>
      </div>
    </section>
  );
}

function Numbers({ person }: { person: Person }) {
  return (
    <section className="border-y-2 border-fg bg-card">
      <div className="wrap grid grid-cols-3 divide-x-2 divide-fg">
        {person.stats.map(s => {
          const n = parseFloat(s.v);
          return (
            <div key={s.l} className="py-8 px-4 text-center">
              <div className="font-display text-4xl sm:text-6xl font-bold">{isNaN(n) ? s.v : <CountUp to={n} decimals={s.v.includes('.') ? 1 : 0} suffix={s.v.replace(String(n), '')} />}</div>
              <div className="mt-1 text-sm text-muted">{s.l}</div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

/** Project cards stack on top of each other as you scroll. */
function Projects({ person }: { person: Person }) {
  return (
    <section id="projects" className="py-24 scroll-mt-16">
      <div className="wrap">
        <Reveal><p className={hand}>stuff I've built</p><h2 className="font-display text-5xl sm:text-6xl font-bold tracking-tight">Projects</h2></Reveal>
        <div className="mt-12">
          {person.projects.map((p, i) => <StackCard key={p.slug} person={person} p={p} i={i} n={person.projects.length} />)}
        </div>
      </div>
    </section>
  );
}

function StackCard({ person, p, i, n }: { person: Person; p: Project; i: number; n: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const scale = useTransform(scrollYProgress, [0, 1], [1, reducedMotion() ? 1 : 1 - (n - i) * 0.03]);
  return (
    <div ref={ref} className="sticky mb-8" style={{ top: `${90 + i * 18}px` }}>
      <motion.a href={`#/${person.slug}/project/${p.slug}`} style={{ scale, rotate: [-1, 1, -0.5, 0.8][i % 4] }}
        className="group grid md:grid-cols-[1.1fr_0.9fr] rounded-[24px] bg-card border-2 border-fg shadow-[6px_6px_0_#111] overflow-hidden origin-top">
        <div className="p-7 sm:p-10 flex flex-col">
          <div className="flex flex-wrap gap-2">{p.tags.map(t => <span key={t} className={'text-xs font-semibold rounded-full px-2.5 py-1 border border-fg ' + (/winner|Hackathon/i.test(t) ? 'bg-[#FFD84D]' : 'bg-bg')}>{t}</span>)}</div>
          <h3 className="mt-4 font-display text-3xl sm:text-4xl font-bold tracking-tight">{p.title}</h3>
          <p className="mt-2 text-lg text-muted flex-1">{p.tagline}</p>
          <p className="mt-4 text-sm"><b>My role:</b> {p.role} · {p.year}</p>
          <span className="mt-5 inline-flex items-center gap-1.5 font-semibold text-accent">Read how I built it <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" /></span>
        </div>
        <ProjectArt kind={p.art} colors={p.colors} title={p.title} className="h-56 md:h-auto border-t-2 md:border-t-0 md:border-l-2 border-fg" />
      </motion.a>
    </div>
  );
}

function Journey({ person }: { person: Person }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 60%'] });
  const h = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);
  const items = [...person.experience.map(x => ({ ...x, k: 'work' })), ...person.education.map(x => ({ ...x, text: x.text || '', k: 'edu' }))];
  return (
    <section id="journey" className="py-24 bg-card border-y-2 border-fg scroll-mt-16">
      <div className="wrap">
        <Reveal><p className={hand}>how I got here</p><h2 className="font-display text-5xl sm:text-6xl font-bold tracking-tight">Journey</h2></Reveal>
        <div ref={ref} className="relative mt-14 max-w-3xl">
          <span className="absolute left-[19px] top-0 bottom-0 w-[3px] bg-line" aria-hidden />
          <motion.span style={{ height: h }} className="absolute left-[19px] top-0 w-[3px] bg-accent" aria-hidden />
          {items.map((x, i) => (
            <Reveal key={x.title} kind="left" delay={i * 0.04} className="relative pl-16 pb-10 last:pb-0">
              <span className={'absolute left-0 top-0 w-10 h-10 rounded-full border-2 border-fg grid place-items-center ' + (x.k === 'work' ? 'bg-accent text-on-accent' : 'bg-[#FFD84D]')}>{x.k === 'work' ? <Award className="w-4 h-4" /> : <GraduationCap className="w-4 h-4" />}</span>
              <div className="text-sm font-semibold text-muted">{x.when}</div>
              <div className="font-display text-2xl font-bold">{x.title}</div>
              <div className="text-accent font-medium">{x.org}</div>
              {x.text && <p className="mt-1 text-muted">{x.text}</p>}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Skills({ person }: { person: Person }) {
  return (
    <section id="skills" className="py-24 scroll-mt-16">
      <div className="wrap">
        <Reveal><p className={hand}>what I know</p><h2 className="font-display text-5xl sm:text-6xl font-bold tracking-tight">Skills & wins</h2></Reveal>
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {person.skills.map((g, i) => (
            <Reveal key={g.group} delay={i * 0.06}>
              <div className="h-full rounded-2xl bg-card border-2 border-fg p-5">
                <div className="font-display font-bold text-lg">{g.group}</div>
                <ul className="mt-3 space-y-1.5 text-muted">{g.items.map(s => <li key={s} className="flex gap-2"><span className="text-accent">▸</span>{s}</li>)}</ul>
              </div>
            </Reveal>
          ))}
        </div>
        {person.extra && (
          <div className="mt-14 grid sm:grid-cols-3 gap-6">
            {person.extra.items.map((x, i) => (
              <motion.div key={x.label} initial={{ opacity: 0, rotate: [-8, 6, -5][i], scale: 0.8 }} whileInView={{ opacity: 1, rotate: [-3, 2, -2][i], scale: 1 }} viewport={{ once: true }} transition={{ type: 'spring', stiffness: 120, damping: 12, delay: i * 0.1 }}
                className="rounded-2xl bg-[#FFD84D] border-2 border-fg p-6 shadow-[5px_5px_0_#111]">
                <Trophy className="w-7 h-7" />
                <div className="mt-3 font-display text-2xl font-bold">{x.label}</div>
                <p className="mt-1">{x.text}</p>
              </motion.div>
            ))}
          </div>
        )}
        <ul className="mt-14 grid sm:grid-cols-2 gap-3">
          {person.certificates.map(c => <li key={c.title} className="flex items-start gap-3 rounded-xl bg-card border border-line p-4"><Award className="w-5 h-5 text-accent shrink-0" /><span><b>{c.title}</b><span className="block text-sm text-muted">{c.issuer} · {c.year}</span></span></li>)}
        </ul>
      </div>
    </section>
  );
}

function Contact({ person }: { person: Person }) {
  const c = useContact(person);
  return (
    <section id="contact" className="py-24 scroll-mt-16">
      <div className="wrap">
        <div className="rounded-[28px] bg-accent text-on-accent border-2 border-fg shadow-[8px_8px_0_#111] p-8 sm:p-14 grid lg:grid-cols-2 gap-10">
          <div>
            <p className="font-[Caveat] text-3xl text-[#FFD84D]">hiring freshers?</p>
            <h2 className="font-display text-5xl sm:text-6xl font-bold tracking-tight">Let's talk.</h2>
            <p className="mt-4 text-lg opacity-85">Open to SDE roles and internships from June 2027. I reply the same day.</p>
            <a href={`mailto:${person.email}`} className="mt-8 inline-block text-2xl font-semibold underline underline-offset-4">{person.email}</a>
            <div className="mt-4 flex items-center gap-4"><CopyEmail email={person.email} /><SocialLinks person={person} /></div>
          </div>
          <div className="rounded-2xl bg-card text-fg p-6 border-2 border-fg">
            {c.sent ? <p className="text-lg" role="status">Thanks, {c.f.name.split(' ')[0]}! In a real portfolio Rahul gets this right away. <button onClick={() => c.setSent(false)} className="text-accent underline">Send another</button></p>
              : <ContactFields c={c} fieldClass="field" buttonClass="h-12 px-6 rounded-full bg-fg text-bg font-semibold" />}
          </div>
        </div>
      </div>
    </section>
  );
}
