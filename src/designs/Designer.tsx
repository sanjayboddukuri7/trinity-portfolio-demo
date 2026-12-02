import { useRef, useState } from 'react';
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import type { Person, Project } from '../people';
import { ProjectArt } from '../ProjectArt';
import { Reveal, reducedMotion, scrollToId, useHorizontal } from '../trinity/kit';
import { ContactFields, CopyEmail, CursorPreview, Marquee, useContact } from '../blocks';
import { SocialLinks } from '../shared';

/* Designer: an editorial page. Paper background, a large serif, one vermilion accent, lots of air. */

export function Designer({ person }: { person: Person }) {
  const [hover, setHover] = useState<Project | null>(null);
  return (
    <div className="bg-bg text-fg">
      <Nav person={person} />
      <Hero person={person} />
      <Marquee className="py-6 border-y border-line font-display italic text-3xl sm:text-4xl" items={['Product design', 'Brand identity', 'Design systems', 'Illustration', 'Packaging', 'Websites']} sep="✺" speed={40} />
      <section id="work" className="py-24 scroll-mt-16">
        <div className="wrap">
          <div className="flex items-end justify-between gap-6">
            <Reveal><h2 className="font-display text-6xl sm:text-8xl leading-none">Selected <em className="text-accent">work</em></h2></Reveal>
            <span className="hidden sm:block text-sm text-muted">({String(person.projects.length).padStart(2, '0')}) 2023 — 2025</span>
          </div>
          <ul className="mt-14" onMouseLeave={() => setHover(null)}>
            {person.projects.map((p, i) => (
              <li key={p.slug} className="border-t border-line last:border-b">
                <a href={`#/${person.slug}/project/${p.slug}`} onMouseEnter={() => setHover(p)} className="group block py-7 sm:py-9">
                  <div className="flex items-baseline gap-5 sm:gap-10">
                    <span className="text-sm text-muted tabular-nums w-8">{String(i + 1).padStart(2, '0')}</span>
                    <div className="flex-1 overflow-hidden">
                      <motion.h3 initial={{ y: '100%' }} whileInView={{ y: 0 }} viewport={{ once: true }} transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: i * 0.04 }}
                        className="font-display text-4xl sm:text-7xl leading-[1.05] group-hover:italic group-hover:text-accent transition-colors">{p.title}</motion.h3>
                    </div>
                    <span className="hidden md:block text-sm text-muted w-48 text-right">{p.tags.join(', ')}</span>
                  </div>
                  <ProjectArt kind={p.art} colors={p.colors} title={p.title} className="md:hidden mt-5 ml-[3.25rem] h-52 rounded-lg" />
                </a>
              </li>
            ))}
          </ul>
        </div>
        <CursorPreview project={hover} className="w-[420px] h-[300px] rounded-sm" />
      </section>
      <Process />
      <About person={person} />
      <Words person={person} />
      <Contact person={person} />
    </div>
  );
}

function Nav({ person }: { person: Person }) {
  return (
    <header className="no-print sticky top-0 z-40 bg-bg/85 backdrop-blur">
      <div className="wrap h-16 flex items-center justify-between text-sm">
        <a href={`#/${person.slug}`} className="font-display text-2xl">Meera <em>Iyer</em></a>
        <nav className="hidden sm:flex gap-8">
          {[['work', 'Work'], ['process', 'Process'], ['about', 'About'], ['contact', 'Contact']].map(([id, l]) => (
            <button key={id} onClick={() => scrollToId(id)} className="relative after:absolute after:left-0 after:-bottom-1 after:h-px after:w-full after:bg-current after:scale-x-0 after:origin-right hover:after:scale-x-100 hover:after:origin-left after:transition-transform">{l}</button>
          ))}
        </nav>
        <a href={`#/${person.slug}/resume`} className="underline underline-offset-4 decoration-accent">CV</a>
      </div>
    </header>
  );
}

function Hero({ person }: { person: Person }) {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 80, damping: 20 });
  const sy = useSpring(my, { stiffness: 80, damping: 20 });
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const spread = useTransform(scrollYProgress, [0, 1], [1, reducedMotion() ? 1 : 1.6]);
  const covers = person.projects.slice(0, 3);
  const words = ['I', 'design', 'calm', 'products', 'and', 'memorable', 'brands', 'for', 'people', 'who', 'care', 'about', 'details.'];
  return (
    <section ref={ref} className="relative overflow-hidden" onPointerMove={e => { const r = e.currentTarget.getBoundingClientRect(); mx.set((e.clientX - r.left) / r.width - 0.5); my.set((e.clientY - r.top) / r.height - 0.5); }}>
      <div className="wrap pt-16 sm:pt-24 pb-24 grid lg:grid-cols-[1.25fr_0.75fr] gap-12 items-center">
        <div>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-sm text-muted">{person.role} — {person.location}</motion.p>
          <h1 className="mt-6 font-display text-[52px] sm:text-[88px] leading-[0.98] tracking-[-0.01em]" aria-label={words.join(' ')}>
            {words.map((w, i) => (
              <span key={i} className="inline-block overflow-hidden align-bottom">
                <motion.span className={'inline-block ' + (w === 'calm' || w === 'memorable' ? 'italic text-accent' : '')} initial={{ y: '105%' }} animate={{ y: 0 }} transition={{ duration: 0.9, delay: 0.05 * i, ease: [0.16, 1, 0.3, 1] }}>{w}&nbsp;</motion.span>
              </span>
            ))}
          </h1>
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9 }} className="mt-10 flex flex-wrap items-center gap-6">
            <button onClick={() => scrollToId('work')} className="group inline-flex items-center gap-3 rounded-full bg-fg text-bg h-12 pl-6 pr-2">See the work <span className="w-8 h-8 rounded-full bg-accent text-white grid place-items-center group-hover:rotate-45 transition-transform"><ArrowUpRight className="w-4 h-4" /></span></button>
            <span className="inline-flex items-center gap-2 text-sm"><span className="w-2 h-2 rounded-full bg-accent" />{person.availability}</span>
          </motion.div>
        </div>
        <div className="relative h-[380px] sm:h-[460px]" aria-hidden>
          {covers.map((p, i) => (
            <Card key={p.slug} p={p} i={i} sx={sx} sy={sy} spread={spread} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Card({ p, i, sx, sy, spread }: { p: Project; i: number; sx: ReturnType<typeof useSpring>; sy: ReturnType<typeof useSpring>; spread: ReturnType<typeof useTransform<number, number>> }) {
  const depth = [18, -26, 34][i];
  const x = useTransform(sx, v => v * depth);
  const y = useTransform(sy, v => v * depth);
  const rot = useTransform(spread, s => [-9, 4, 12][i] * s);
  return (
    <motion.div initial={{ opacity: 0, y: 60 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 + i * 0.15, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      style={{ x, y, rotate: rot, left: `${[0, 22, 44][i]}%`, top: `${[14, 0, 22][i]}%`, zIndex: i }}
      className="absolute w-[56%] aspect-[4/5] shadow-[0_30px_60px_-25px_rgba(23,20,18,0.45)]">
      <ProjectArt kind={p.art} colors={p.colors} title={p.title} className="w-full h-full" />
    </motion.div>
  );
}

/** Pinned: the four steps slide sideways while you scroll (desktop). */
function Process() {
  const [ref, x] = useHorizontal();
  const steps = [
    ['Listen', 'I start by talking to the people who will use it, and the people who pay for it.'],
    ['Sketch', 'Lots of rough ideas on paper before anything is pretty. Cheap to throw away.'],
    ['Test', 'Clickable prototypes in front of real users, every week, from week two.'],
    ['Polish', 'Spacing, words, motion and edge cases, until it feels obvious.'],
  ];
  return (
    <section id="process" className="bg-fg text-bg scroll-mt-16">
      <div ref={ref} className="lg:h-[260vh] relative">
        <div className="lg:sticky lg:top-0 lg:h-screen flex flex-col justify-center overflow-hidden py-20 lg:py-0">
          <div className="wrap"><h2 className="font-display text-6xl sm:text-8xl">How I <em className="text-accent">work</em></h2></div>
          <motion.div style={{ x: reducedMotion() ? 0 : x }} className="hidden lg:flex gap-8 mt-14 pl-[max(2rem,calc((100vw-72rem)/2+2rem))]">
            {steps.map(([t, d], i) => <Step key={t} t={t} d={d} i={i} />)}
          </motion.div>
          <div className="lg:hidden mt-10 wrap grid sm:grid-cols-2 gap-6">{steps.map(([t, d], i) => <Step key={t} t={t} d={d} i={i} />)}</div>
        </div>
      </div>
    </section>
  );
}

function Step({ t, d, i }: { t: string; d: string; i: number }) {
  return (
    <div className="shrink-0 lg:w-[440px] border-t border-bg/25 pt-6">
      <div className="font-display text-[120px] leading-none text-accent">{i + 1}</div>
      <div className="mt-2 font-display text-4xl italic">{t}</div>
      <p className="mt-3 text-lg opacity-70 max-w-sm">{d}</p>
    </div>
  );
}

function About({ person }: { person: Person }) {
  return (
    <section id="about" className="py-28 scroll-mt-16">
      <div className="wrap grid lg:grid-cols-[0.8fr_1.2fr] gap-14">
        <Reveal><h2 className="font-display text-5xl sm:text-6xl leading-none">A little <em className="text-accent">about</em> me</h2></Reveal>
        <div>
          <Reveal className="space-y-6 text-xl sm:text-2xl leading-relaxed">{person.about.map((p, i) => <p key={i} className={i ? 'text-muted' : ''}>{p}</p>)}</Reveal>
          <div className="mt-14 grid grid-cols-3 gap-6 border-t border-line pt-8">
            {person.stats.map(s => <div key={s.l}><div className="font-display text-5xl sm:text-6xl">{s.v}</div><div className="mt-1 text-sm text-muted">{s.l}</div></div>)}
          </div>
          <div className="mt-14 grid sm:grid-cols-3 gap-8">
            {person.skills.map(g => (
              <div key={g.group}>
                <div className="text-xs uppercase tracking-[0.2em] text-muted">{g.group}</div>
                <ul className="mt-3 space-y-1.5">{g.items.map(s => <li key={s}>{s}</li>)}</ul>
              </div>
            ))}
          </div>
          <div className="mt-14">
            <div className="text-xs uppercase tracking-[0.2em] text-muted">Experience</div>
            <ul className="mt-4">{person.experience.map(x => <li key={x.title} className="grid grid-cols-[7rem_1fr] sm:grid-cols-[9rem_1fr_auto] gap-4 py-4 border-t border-line"><span className="text-sm text-muted">{x.when}</span><span>{x.title}</span><span className="hidden sm:block text-muted">{x.org}</span></li>)}</ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function Words({ person }: { person: Person }) {
  return (
    <section className="py-24 bg-soft">
      <div className="wrap space-y-16">
        {person.testimonials.map((t, i) => (
          <Reveal key={t.name} kind="blur" className={i % 2 ? 'sm:pl-[20%]' : 'sm:pr-[20%]'}>
            <blockquote className="font-display text-4xl sm:text-6xl leading-[1.08]">“{t.text}”</blockquote>
            <figcaption className="mt-5 text-sm text-muted">— {t.name}, {t.role}</figcaption>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Contact({ person }: { person: Person }) {
  const c = useContact(person);
  return (
    <section id="contact" className="py-28 scroll-mt-16">
      <div className="wrap grid lg:grid-cols-[1.1fr_0.9fr] gap-14">
        <div>
          <Reveal><h2 className="font-display text-6xl sm:text-[110px] leading-[0.95]">Let's make something <em className="text-accent">lovely.</em></h2></Reveal>
          <a href={`mailto:${person.email}`} className="mt-10 inline-block text-2xl underline underline-offset-8 decoration-1 decoration-accent hover:decoration-2">{person.email}</a>
          <div className="mt-4 flex items-center gap-5 text-muted"><CopyEmail email={person.email} /><SocialLinks person={person} /></div>
        </div>
        <Reveal kind="right" className="self-end">
          {c.sent ? <p className="font-display text-3xl" role="status">Thank you, {c.f.name.split(' ')[0]}. <em>I'll write back soon.</em> <button onClick={() => c.setSent(false)} className="block mt-4 text-base underline">Send another</button></p>
            : <ContactFields c={c} fieldClass="w-full h-12 bg-transparent border-b border-fg/30 focus:border-accent outline-none text-lg placeholder:text-muted" buttonClass="inline-flex items-center gap-2 rounded-full bg-accent text-white h-12 px-7" />}
        </Reveal>
      </div>
    </section>
  );
}
