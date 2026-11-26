import { useEffect } from 'react';
import { motion } from 'motion/react';
import {
  ArrowDown, ArrowRight, ArrowUpRight, Award, Briefcase, Check, FileText, FolderGit2, Link2, Mail, MessageCircle, Search, Smartphone, Sparkles, UserRound, X,
} from 'lucide-react';
import { PEOPLE, type Person } from './people';
import { ProjectArt } from './ProjectArt';
import { Avatar, Reveal, START_PROJECT_URL, TrinityCredit, scrollToId, trinityWhatsapp, useTheme } from './shared';

const TRINITY_THEME: Person['theme'] = {
  bg: '#120E0A', text: '#FFFFFF', muted: '#A69C8C', accent: '#E8A33D', accentText: '#1B1407', card: '#1C1712', line: '#2E281F', soft: '#241D16',
  display: '"Playfair Display", Georgia, serif', dark: true, avatar: ['#E8A33D', '#B9771E'],
};

export function Home() {
  useTheme(TRINITY_THEME);
  useEffect(() => {
    document.title = 'Trinity Portfolio (Prototype) — personal portfolio websites by Trinity Tech';
  }, []);

  return (
    <div>
      <div role="note" className="bg-gradient-to-r from-[#b8741a] via-[#e8a33d] to-[#f6d28a] text-[#1b1407] text-[12.5px]">
        <div className="wrap py-2 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center">
          <span className="rounded-full bg-[#1b1407] text-gold-light px-2 py-0.5 text-[10.5px] font-bold tracking-[0.14em]">PROTOTYPE</span>
          <span>Sample personal portfolios by Trinity Tech. The people, projects and numbers are made up.</span>
        </div>
      </div>
      <header className="wrap h-16 flex items-center justify-between gap-4">
        <a href="#/" className="flex items-center gap-2.5">
          <img src="/mark.png" alt="" className="w-10 h-8 object-contain drop-shadow-[0_0_10px_rgba(232,163,61,0.45)]" />
          <span className="leading-none">
            <span className="block font-brand font-bold tracking-[0.12em] text-[15px]">TRINITY PORTFOLIO <span className="font-sans tracking-normal text-gold text-[13px]">(Prototype)</span></span>
            <span className="block text-[11px] text-white/50 mt-1">by Trinity Tech</span>
          </span>
        </a>
        <a href={START_PROJECT_URL} target="_blank" rel="noreferrer" className="btn-gold h-10 hidden sm:inline-flex">Get your portfolio <ArrowUpRight className="w-4 h-4" /></a>
      </header>

      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(50%_60%_at_85%_20%,rgba(232,163,61,0.16),transparent_70%)]" />
        <div className="wrap relative pt-10 sm:pt-16 pb-20 grid lg:grid-cols-[1.05fr_0.95fr] gap-14 items-center">
          <div>
            <span className="inline-flex rounded-full bg-white/10 text-gold-light px-3 py-1 text-xs font-semibold">What is a personal portfolio?</span>
            <motion.h1 initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
              className="mt-5 font-serif text-[42px] sm:text-[60px] leading-[1.05] font-bold">
              Your work, your story,<br />
              <span className="bg-gradient-to-r from-[#e8a33d] to-[#f6d28a] bg-clip-text text-transparent">one link.</span>
            </motion.h1>
            <p className="mt-6 text-lg text-white/70 max-w-xl">
              A personal portfolio is <b className="text-white">your own website about you</b>: who you are, what you have built, your skills,
              experience, certificates and resume, with a contact form. You share one link with recruiters, clients and colleges instead of
              a pile of PDFs and screenshots.
            </p>
            <p className="mt-3 text-white/60 max-w-xl">Explore <b className="text-white">{PEOPLE.length} sample portfolios</b> below: a developer, a designer, a student and a marketing consultant.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button onClick={() => scrollToId('models')} className="btn-gold">See the {PEOPLE.length} portfolios <ArrowDown className="w-4 h-4" /></button>
              <a href={trinityWhatsapp('the portfolio websites')} target="_blank" rel="noreferrer" className="btn bg-white/10 text-white hover:bg-white/15"><MessageCircle className="w-4 h-4" /> Ask Trinity Tech</a>
            </div>
          </div>
          <LinkCard />
        </div>
      </section>

      <section className="bg-[#F7F4EE] text-[#17140F] py-20 sm:py-24">
        <div className="wrap">
          <Reveal className="max-w-2xl mx-auto text-center mb-12">
            <h2 className="font-serif text-3xl sm:text-[44px] leading-tight font-bold">A resume PDF tells. A portfolio shows.</h2>
            <p className="mt-4 text-lg text-[#3B362E]">Recruiters spend seconds on a resume. A portfolio lets them see what you can actually do.</p>
          </Reveal>
          <div className="grid md:grid-cols-2 gap-5 max-w-4xl mx-auto">
            <Reveal>
              <div className="h-full rounded-3xl bg-white border border-[#E7E0D3] p-7">
                <span className="w-11 h-11 rounded-2xl bg-[#F1ECE2] text-[#6F685C] grid place-items-center"><FileText className="w-5 h-5" /></span>
                <h3 className="mt-5 font-serif text-2xl font-bold">Only a resume PDF</h3>
                <ul className="mt-5 space-y-2.5 text-[15px]">
                  {['One page of text, no proof', 'Looks like every other resume', 'Projects described, never shown', 'Lost in an inbox'].map(x => (
                    <li key={x} className="flex gap-2.5"><X className="w-4 h-4 mt-1 text-[#C0897E] shrink-0" />{x}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="h-full rounded-3xl bg-[#17140F] text-white p-7 shadow-[0_20px_60px_-15px_rgba(232,163,61,0.45)]">
                <span className="w-11 h-11 rounded-2xl bg-[#E8A33D] text-[#1b1407] grid place-items-center"><UserRound className="w-5 h-5" /></span>
                <h3 className="mt-5 font-serif text-2xl font-bold">Your portfolio website</h3>
                <ul className="mt-5 space-y-2.5 text-[15px]">
                  {['Projects with screenshots and results', 'Your personality and style', 'Resume download built in', 'Contact form and social links', 'One link for every application'].map(x => (
                    <li key={x} className="flex gap-2.5"><Check className="w-4 h-4 mt-1 text-[#E8A33D] shrink-0" />{x}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="models" className="py-20 sm:py-28">
        <div className="wrap">
          <Reveal className="max-w-2xl mx-auto text-center mb-12">
            <span className="inline-flex rounded-full bg-white/10 text-gold-light px-3 py-1 text-xs font-semibold">Portfolio models</span>
            <h2 className="font-serif text-3xl sm:text-[44px] leading-tight font-bold mt-4">Pick the one closest to you.</h2>
            <p className="mt-4 text-white/60 text-lg">Each has its own look. Yours gets your photo, real projects, resume and links.</p>
          </Reveal>
          <div className="grid sm:grid-cols-2 gap-5">
            {PEOPLE.map((p, i) => <ModelCard key={p.slug} person={p} index={i} />)}
          </div>
          <Reveal className="mt-6">
            <a href={START_PROJECT_URL} target="_blank" rel="noreferrer"
              className="group flex flex-col sm:flex-row items-center justify-between gap-4 rounded-3xl border-2 border-dashed border-white/20 p-6 hover:border-gold transition-colors">
              <div>
                <div className="font-serif text-xl font-bold">Someone else?</div>
                <p className="text-sm text-white/60 mt-1">Doctor, lawyer, teacher, artist, musician, coach, creator… we design a portfolio that fits your field.</p>
              </div>
              <span className="text-sm font-semibold text-gold-light group-hover:underline inline-flex items-center gap-1">Start a project <ArrowUpRight className="w-4 h-4" /></span>
            </a>
          </Reveal>
        </div>
      </section>

      <section className="bg-[#F7F4EE] text-[#17140F] py-20">
        <div className="wrap">
          <Reveal className="max-w-2xl mx-auto text-center mb-10">
            <h2 className="font-serif text-3xl sm:text-[40px] leading-tight font-bold">Every portfolio includes</h2>
          </Reveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
            {[
              { icon: Sparkles, t: 'A strong first screen', d: 'Name, role, a one-line intro and an animated headline.' },
              { icon: FolderGit2, t: 'Projects with detail pages', d: 'The problem, what you did and the results, for each project.' },
              { icon: Briefcase, t: 'Experience timeline', d: 'Jobs, internships and education, easy to scan.' },
              { icon: Award, t: 'Skills & certificates', d: 'Grouped skills plus certificates and awards.' },
              { icon: FileText, t: 'Resume download', d: 'A clean resume page that saves as a PDF.' },
              { icon: Mail, t: 'Contact form', d: 'Recruiters and clients reach you directly.' },
              { icon: Smartphone, t: 'Looks great on phones', d: 'Most people open your link from a phone.' },
              { icon: Search, t: 'Found on Google', d: 'People who search your name find your site.' },
            ].map(x => (
              <div key={x.t} className="rounded-3xl bg-white border border-[#E7E0D3] p-5">
                <x.icon className="w-5 h-5 text-[#B9771E]" />
                <h3 className="mt-3 font-semibold">{x.t}</h3>
                <p className="mt-1 text-sm text-[#3B362E]">{x.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="wrap">
          <Reveal>
            <div className="rounded-[36px] bg-gradient-to-br from-[#26211A] to-[#120E0A] border border-white/10 px-6 py-14 sm:p-16 text-center">
              <UserRound className="w-10 h-10 mx-auto text-gold" />
              <h2 className="font-serif text-3xl sm:text-[44px] leading-tight font-bold mt-5">Ready for your own portfolio?</h2>
              <p className="mt-4 text-white/60 text-lg max-w-xl mx-auto">Send us your resume and projects. Trinity Tech turns them into a portfolio you are proud to share.</p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <a href={START_PROJECT_URL} target="_blank" rel="noreferrer" className="btn-gold">Start a project <ArrowRight className="w-4 h-4" /></a>
                <a href={trinityWhatsapp('the portfolio websites')} target="_blank" rel="noreferrer" className="btn bg-[#25D366] text-[#062b14]"><MessageCircle className="w-4 h-4" /> WhatsApp us</a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <footer className="border-t border-white/10">
        <div className="wrap py-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-white/50">
          <p><b className="text-white">Trinity Portfolio (Prototype)</b> is a prototype by Trinity Tech. People and projects are made up.</p>
          <TrinityCredit />
        </div>
      </footer>
    </div>
  );
}

function ModelCard({ person, index }: { person: Person; index: number }) {
  const t = person.theme;
  const p = person.projects[0];
  return (
    <Reveal delay={(index % 2) * 0.06} className="h-full">
      <a href={`#/${person.slug}`} className="group h-full rounded-3xl overflow-hidden flex flex-col hover:-translate-y-1 transition-transform shadow-[0_20px_50px_-20px_rgba(0,0,0,0.6)]" style={{ background: t.bg, color: t.text }}>
        <div className="p-6 flex items-center gap-4">
          <Avatar person={person} size="lg" />
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-[0.18em]" style={{ color: t.accent }}>Model {index + 1} · {person.kind}</div>
            <div className="mt-1 text-2xl font-bold" style={{ fontFamily: t.display }}>{person.name}</div>
            <div className="text-sm" style={{ color: t.muted }}>{person.role}</div>
          </div>
        </div>
        <ProjectArt kind={p.art} colors={p.colors} title={p.title} className="h-44 mx-6 rounded-2xl" />
        <div className="p-6 flex-1 flex flex-col">
          <p className="text-sm flex-1" style={{ color: t.muted }}><b style={{ color: t.text }}>For:</b> {person.usedBy}</p>
          <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold" style={{ color: t.accent }}>
            Open this portfolio <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </span>
        </div>
      </a>
    </Reveal>
  );
}

/** One link replacing a pile of files. */
function LinkCard() {
  const files = ['resume_final_v3.pdf', 'projects.zip', 'certificates.pdf', 'screenshots.docx'];
  return (
    <div className="relative mx-auto w-full max-w-md" aria-label="Instead of sending many files, share one portfolio link.">
      <div className="flex flex-wrap gap-2 justify-center">
        {files.map((f, i) => (
          <motion.span key={f} initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 + i * 0.1 }}
            className="rounded-xl bg-white/5 border border-white/10 px-3 py-2 text-xs text-white/50 line-through decoration-white/40">{f}</motion.span>
        ))}
      </div>
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.7 }}
        className="mt-6 rounded-3xl bg-white text-[#17140F] p-6 shadow-[0_30px_80px_-20px_rgba(232,163,61,0.5)]">
        <div className="flex items-center gap-2 rounded-full bg-[#F7F4EE] border border-[#E7E0D3] px-4 h-10 text-sm text-[#6F685C]">
          <Link2 className="w-4 h-4" /> yourname.vercel.app
        </div>
        <div className="mt-5 flex items-center gap-4">
          <div className="w-16 h-16 rounded-full grid place-items-center text-white text-xl font-bold" style={{ background: 'linear-gradient(135deg,#E8A33D,#B9771E)' }}>YN</div>
          <div>
            <div className="font-serif text-2xl font-bold">Your Name</div>
            <div className="text-sm text-[#6F685C]">What you do, in one line</div>
          </div>
        </div>
        <div className="mt-5 grid grid-cols-4 gap-2 text-center text-[11px] font-semibold text-[#3B362E]">
          {['Projects', 'Skills', 'Resume', 'Contact'].map(x => <div key={x} className="rounded-xl bg-[#FBF1E0] py-2.5">{x}</div>)}
        </div>
      </motion.div>
    </div>
  );
}
