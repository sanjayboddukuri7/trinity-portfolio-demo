import { useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useTransform } from 'motion/react';
import { ArrowRight, ArrowUpRight, CalendarCheck, Check, Quote } from 'lucide-react';
import type { Person } from '../people';
import { ProjectArt } from '../ProjectArt';
import { CountUp, Reveal, reducedMotion, scrollToId } from '../trinity/kit';
import { CopyEmail } from '../blocks';
import { SocialLinks } from '../shared';

/* Consultant: navy and ivory with a brass accent. Calm, confident, numbers first. */

const NAVY = '#0E1E31';
const BRASS = '#C8A257';
const CLIENTS = ['Rangoli Fashions', 'GreenNest Homes', 'Sri Sai Clinics', 'Kaapi & Co.', 'Vijaya Jewellers', 'Swift Logistics'];

export function Professional({ person }: { person: Person }) {
  return (
    <div className="bg-bg text-fg">
      <Hero person={person} />
      <Clients />
      <Cases person={person} />
      <Services />
      <About person={person} />
      <Voices person={person} />
      <BookCall person={person} />
    </div>
  );
}

function Hero({ person }: { person: Person }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', reducedMotion() ? '0%' : '20%']);
  return (
    <section ref={ref} className="relative text-[#F6F1E8] overflow-hidden" style={{ background: NAVY }}>
      <div className="absolute inset-0 opacity-[0.06] [background-image:radial-gradient(#fff_1px,transparent_1px)] [background-size:22px_22px]" aria-hidden />
      <header className="no-print relative wrap h-20 flex items-center justify-between">
        <a href={`#/${person.slug}`} className="font-display text-2xl">Lakshmi Prasad<span style={{ color: BRASS }}>.</span></a>
        <nav className="hidden md:flex gap-8 text-sm text-[#F6F1E8]/70">
          {[['cases', 'Results'], ['services', 'Services'], ['about', 'About'], ['call', 'Book a call']].map(([id, l]) => <button key={id} onClick={() => scrollToId(id)} className="hover:text-white">{l}</button>)}
        </nav>
        <a href={`#/${person.slug}/resume`} className="text-sm underline underline-offset-4" style={{ textDecorationColor: BRASS }}>Profile PDF</a>
      </header>
      <motion.div style={{ y }} className="relative wrap pt-14 sm:pt-20 pb-24">
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-sm uppercase tracking-[0.25em]" style={{ color: BRASS }}>{person.role} · {person.location}</motion.p>
        <h1 className="mt-6 font-display text-[50px] sm:text-[96px] leading-[0.98] max-w-5xl">
          {['Marketing', 'that', 'pays', 'for', 'itself.'].map((w, i) => (
            <span key={i} className="inline-block overflow-hidden align-bottom">
              <motion.span className={'inline-block ' + (i >= 2 ? 'italic' : '')} style={i >= 2 ? { color: BRASS } : undefined} initial={{ y: '105%' }} animate={{ y: 0 }} transition={{ duration: 1, delay: 0.08 * i, ease: [0.16, 1, 0.3, 1] }}>{w}&nbsp;</motion.span>
            </span>
          ))}
        </h1>
        <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }} className="mt-8 text-xl text-[#F6F1E8]/75 max-w-2xl leading-relaxed">{person.intro}</motion.p>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }} className="mt-10 flex flex-wrap items-center gap-4">
          <button onClick={() => scrollToId('call')} className="h-14 px-8 rounded-full font-semibold inline-flex items-center gap-2" style={{ background: BRASS, color: NAVY }}><CalendarCheck className="w-5 h-5" /> Book a free 30-min call</button>
          <span className="text-sm text-[#F6F1E8]/60">{person.availability}</span>
        </motion.div>
        <div className="mt-20 grid grid-cols-2 lg:grid-cols-4 border-t border-white/15">
          {[[10, 'years in marketing', ''], [50, 'brands helped', '+'], [4, 'crore ad spend managed', ' Cr+'], [5, 'online revenue, best client', '×']].map(([n, l, s], i) => (
            <div key={l as string} className={'pt-6 pr-4 ' + (i ? 'lg:pl-6 lg:border-l border-white/15' : '')}>
              <div className="font-display text-5xl sm:text-6xl">{i === 2 ? '₹' : ''}<CountUp to={n as number} suffix={s as string} /></div>
              <div className="mt-1 text-sm text-[#F6F1E8]/60">{l as string}</div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

function Clients() {
  return (
    <section className="py-12 border-b border-line">
      <div className="wrap">
        <p className="text-center text-xs uppercase tracking-[0.25em] text-muted">Trusted by growing brands (sample names)</p>
        <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 text-center">
          {CLIENTS.map((c, i) => (
            <motion.span key={c} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }}
              className={'text-lg text-muted ' + ['font-display italic', 'font-semibold tracking-tight', 'font-display', 'font-mono text-base', 'font-display italic', 'font-bold uppercase text-sm tracking-[0.2em]'][i]}>{c}</motion.span>
          ))}
        </div>
      </div>
    </section>
  );
}

/** The picture on the left changes as each case study scrolls past on the right. */
function Cases({ person }: { person: Person }) {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(0);
  const n = person.projects.length;
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 50%', 'end 50%'] });
  useMotionValueEvent(scrollYProgress, 'change', v => setOn(Math.min(n - 1, Math.max(0, Math.floor(v * n)))));
  const p = person.projects[on];
  return (
    <section id="cases" className="py-28 scroll-mt-10">
      <div className="wrap">
        <Reveal><p className="text-xs uppercase tracking-[0.25em]" style={{ color: BRASS }}>Results</p><h2 className="mt-3 font-display text-5xl sm:text-7xl">Case studies, in numbers</h2></Reveal>
        <div ref={ref} className="mt-16 grid lg:grid-cols-2 gap-14">
          <div className="hidden lg:block">
            <div className="sticky top-24 h-[520px] rounded-[28px] overflow-hidden">
              <AnimatePresence mode="popLayout">
                <motion.div key={p.slug} initial={{ opacity: 0, scale: 1.06 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.6 }} className="absolute inset-0">
                  <ProjectArt kind={p.art} colors={p.colors} title={p.title} className="w-full h-full" />
                </motion.div>
              </AnimatePresence>
              <div className="absolute left-6 bottom-6 rounded-full bg-white/90 px-4 py-2 text-sm font-semibold text-[#0E1E31]">{String(on + 1).padStart(2, '0')} / {String(n).padStart(2, '0')}</div>
            </div>
          </div>
          <div className="space-y-24 lg:py-[8vh]">
            {person.projects.map((c, i) => (
              <a key={c.slug} href={`#/${person.slug}/project/${c.slug}`} className={'group block transition-opacity duration-500 ' + (on === i ? 'opacity-100' : 'lg:opacity-35')}>
                <ProjectArt kind={c.art} colors={c.colors} title={c.title} className="lg:hidden h-52 rounded-2xl mb-6" />
                <div className="text-sm text-muted">{c.tags.join(' · ')} · {c.year}</div>
                <h3 className="mt-2 font-display text-3xl sm:text-4xl group-hover:underline underline-offset-4 decoration-1">{c.title}</h3>
                <p className="mt-3 text-lg text-muted">{c.tagline}</p>
                <ul className="mt-6 space-y-3">{c.outcomes.map(o => <li key={o} className="flex gap-3 text-lg"><Check className="w-5 h-5 mt-1 shrink-0" style={{ color: BRASS }} />{o}</li>)}</ul>
                <span className="mt-6 inline-flex items-center gap-2 font-semibold">Read the case study <ArrowUpRight className="w-4 h-4 group-hover:rotate-45 transition-transform" /></span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Services() {
  const tiers = [
    { t: 'Growth audit', p: '₹35,000', per: 'one time', d: 'Two weeks. I review your ads, website and funnel, and hand you a 90-day plan.', f: ['Ads & analytics audit', 'Competitor review', '90-day action plan', '2 review calls'] },
    { t: 'Monthly partner', p: '₹60,000', per: 'per month', d: 'I run your Google, Meta and WhatsApp campaigns with your team.', f: ['Campaign setup & management', 'Weekly reports in plain numbers', 'Creative direction', 'Landing page tests'], pop: true },
    { t: 'Fractional CMO', p: '₹1.2L', per: 'per month', d: 'Two days a week as your marketing head: strategy, hiring and the budget.', f: ['Marketing strategy & budget', 'Hire and coach your team', 'Agency management', 'Monthly board report'] },
  ];
  return (
    <section id="services" className="py-28 scroll-mt-10" style={{ background: NAVY }}>
      <div className="wrap text-[#F6F1E8]">
        <Reveal><p className="text-xs uppercase tracking-[0.25em]" style={{ color: BRASS }}>Ways to work together</p><h2 className="mt-3 font-display text-5xl sm:text-7xl">Pick what fits</h2></Reveal>
        <div className="mt-14 grid lg:grid-cols-3 gap-5">
          {tiers.map((x, i) => (
            <Reveal key={x.t} delay={i * 0.1} kind="up">
              <div className={'h-full rounded-[24px] p-8 flex flex-col border ' + (x.pop ? 'bg-[#F6F1E8] text-[#0E1E31] border-transparent lg:-translate-y-4' : 'border-white/15')}>
                {x.pop && <span className="self-start rounded-full px-3 py-1 text-xs font-bold mb-4" style={{ background: BRASS, color: NAVY }}>Most chosen</span>}
                <div className="font-display text-3xl">{x.t}</div>
                <p className={'mt-2 ' + (x.pop ? 'text-[#5F6773]' : 'text-[#F6F1E8]/65')}>{x.d}</p>
                <div className="mt-6 font-display text-5xl">{x.p}<span className="text-base font-sans opacity-60"> {x.per}</span></div>
                <ul className="mt-6 space-y-2.5 flex-1">{x.f.map(f => <li key={f} className="flex gap-2.5"><Check className="w-5 h-5 shrink-0" style={{ color: BRASS }} />{f}</li>)}</ul>
                <button onClick={() => scrollToId('call')} className={'mt-8 h-12 rounded-full font-semibold inline-flex items-center justify-center gap-2 ' + (x.pop ? 'text-[#F6F1E8]' : 'border border-white/25')} style={x.pop ? { background: NAVY } : undefined}>Talk about this <ArrowRight className="w-4 h-4" /></button>
              </div>
            </Reveal>
          ))}
        </div>
        <p className="mt-6 text-xs text-[#F6F1E8]/45">Sample prices for a made-up consultant.</p>
      </div>
    </section>
  );
}

function About({ person }: { person: Person }) {
  return (
    <section id="about" className="py-28 scroll-mt-10">
      <div className="wrap grid lg:grid-cols-[0.9fr_1.1fr] gap-16">
        <div>
          <Reveal><p className="text-xs uppercase tracking-[0.25em]" style={{ color: BRASS }}>About</p><h2 className="mt-3 font-display text-5xl sm:text-6xl leading-[1.05]">Ten years of making <em>marketing money</em> work harder.</h2></Reveal>
        </div>
        <div>
          <Reveal className="space-y-5 text-xl leading-relaxed text-muted">{person.about.map(p => <p key={p}>{p}</p>)}</Reveal>
          <ul className="mt-12">
            {person.experience.map((x, i) => (
              <Reveal key={x.title} delay={i * 0.06} className="grid grid-cols-[7rem_1fr] sm:grid-cols-[9rem_1fr] gap-6 py-5 border-t border-line">
                <span className="text-sm text-muted">{x.when}</span>
                <span><b className="font-semibold">{x.title}</b>, {x.org}<span className="block text-muted mt-1">{x.text}</span></span>
              </Reveal>
            ))}
          </ul>
          <div className="mt-10 flex flex-wrap gap-x-8 gap-y-2 text-sm text-muted">{person.skills.flatMap(s => s.items).slice(0, 10).map(s => <span key={s}>{s}</span>)}</div>
        </div>
      </div>
    </section>
  );
}

function Voices({ person }: { person: Person }) {
  const [i, setI] = useState(0);
  const t = person.testimonials[i];
  return (
    <section className="py-28 bg-soft">
      <div className="wrap max-w-4xl text-center">
        <Quote className="w-10 h-10 mx-auto" style={{ color: BRASS }} />
        <AnimatePresence mode="wait">
          <motion.figure key={i} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.4 }}>
            <blockquote className="mt-6 font-display text-3xl sm:text-5xl leading-[1.15]">{t.text}</blockquote>
            <figcaption className="mt-6 text-muted">{t.name} · {t.role}</figcaption>
          </motion.figure>
        </AnimatePresence>
        {person.testimonials.length > 1 && <div className="mt-8 flex justify-center gap-2">{person.testimonials.map((_, k) => <button key={k} onClick={() => setI(k)} aria-label={`Show quote ${k + 1}`} className={'h-2 rounded-full transition-all ' + (k === i ? 'w-8 bg-fg' : 'w-2 bg-line')} />)}</div>}
      </div>
    </section>
  );
}

function BookCall({ person }: { person: Person }) {
  const days = useMemo(() => {
    const out: Date[] = [];
    const d = new Date(); d.setHours(0, 0, 0, 0);
    while (out.length < 6) { d.setDate(d.getDate() + 1); if (d.getDay() !== 0) out.push(new Date(d)); }
    return out;
  }, []);
  const slots = ['10:00 am', '11:30 am', '2:00 pm', '4:00 pm', '6:00 pm'];
  const [day, setDay] = useState(0);
  const [slot, setSlot] = useState('');
  const [f, setF] = useState({ name: '', business: '', email: '' });
  const [err, setErr] = useState('');
  const [done, setDone] = useState(false);
  const busy = (d: number, s: string) => (d * 7 + s.length * 3) % 5 === 0;
  const submit = () => {
    if (!slot) return setErr('Please pick a time.');
    if (f.name.trim().length < 2) return setErr('Please enter your name.');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) return setErr('Please enter a valid email.');
    setErr(''); setDone(true);
  };
  return (
    <section id="call" className="py-28 scroll-mt-10">
      <div className="wrap grid lg:grid-cols-[0.9fr_1.1fr] gap-14 items-start">
        <div>
          <Reveal><p className="text-xs uppercase tracking-[0.25em]" style={{ color: BRASS }}>Free 30-minute call</p><h2 className="mt-3 font-display text-5xl sm:text-7xl leading-none">Let's look at your numbers.</h2></Reveal>
          <p className="mt-6 text-lg text-muted">Bring your current ad spend and sales. You leave with three things to fix this month, whether we work together or not.</p>
          <a href={`mailto:${person.email}`} className="mt-8 inline-block text-xl underline underline-offset-4" style={{ textDecorationColor: BRASS }}>{person.email}</a>
          <div className="mt-4 flex items-center gap-4 text-muted"><CopyEmail email={person.email} /><SocialLinks person={person} /></div>
        </div>
        <Reveal kind="right">
          <div className="rounded-[28px] bg-card border border-line p-6 sm:p-8 shadow-[0_30px_80px_-40px_rgba(14,30,49,0.35)]">
            {done ? (
              <div role="status" className="py-6">
                <span className="w-14 h-14 rounded-full grid place-items-center" style={{ background: BRASS, color: NAVY }}><Check className="w-7 h-7" /></span>
                <div className="mt-5 font-display text-3xl">See you {days[day].toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'short' })}, {slot}.</div>
                <p className="mt-2 text-muted">A Google Meet link would be emailed to {f.email}. Prototype only: nothing was sent.</p>
                <button onClick={() => { setDone(false); setSlot(''); }} className="mt-6 underline">Book another time</button>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="flex gap-2 overflow-x-auto pb-1" data-lenis-prevent>
                  {days.map((d, i) => (
                    <button key={i} onClick={() => { setDay(i); setSlot(''); }} aria-pressed={day === i} className={'shrink-0 w-[4.5rem] py-3 rounded-2xl border text-center transition-colors ' + (day === i ? 'text-[#F6F1E8] border-transparent' : 'border-line hover:bg-soft')} style={day === i ? { background: NAVY } : undefined}>
                      <div className="text-xs opacity-70">{d.toLocaleDateString('en-IN', { weekday: 'short' })}</div>
                      <div className="text-xl font-semibold">{d.getDate()}</div>
                    </button>
                  ))}
                </div>
                <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                  {slots.map(s => { const b = busy(day, s); return <button key={s} disabled={b} onClick={() => setSlot(s)} aria-pressed={slot === s} className={'h-11 rounded-xl border text-sm font-medium ' + (slot === s ? 'border-transparent' : b ? 'border-line opacity-30 line-through' : 'border-line hover:bg-soft')} style={slot === s ? { background: BRASS, color: NAVY } : undefined}>{s}</button>; })}
                </div>
                <div className="grid sm:grid-cols-2 gap-3">
                  <input className="field" placeholder="Your name" aria-label="Your name" value={f.name} onChange={e => setF({ ...f, name: e.target.value })} />
                  <input className="field" placeholder="Business name" aria-label="Business name" value={f.business} onChange={e => setF({ ...f, business: e.target.value })} />
                  <input className="field sm:col-span-2" placeholder="Email" type="email" aria-label="Email" value={f.email} onChange={e => setF({ ...f, email: e.target.value })} />
                </div>
                {err && <p className="text-sm text-red-600" role="alert">{err}</p>}
                <button onClick={submit} className="w-full h-13 py-4 rounded-full font-semibold text-[#F6F1E8]" style={{ background: NAVY }}>Confirm my call</button>
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
