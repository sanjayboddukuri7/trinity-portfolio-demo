import { PrototypeEnding, landOnModel, useRoute as useHashRoute, useSmoothScroll } from './trinity/kit';
import { PEOPLE as LIST } from './people';
import { getPerson } from './people';
import { useRoute } from './shared';
import { Home } from './Home';
import { Portfolio, ProjectPage, ResumePage } from './Portfolio';

function Pages() {
  const [slug, view, id] = useRoute();
  const person = slug ? getPerson(slug) : undefined;
  if (!person) return <Home />;
  if (view === 'resume') return <ResumePage key={`${slug}-resume`} person={person} />;
  if (view === 'project') {
    const project = person.projects.find(p => p.slug === id);
    if (project) return <ProjectPage key={`${slug}-${id}`} person={person} project={project} />;
  }
  return <Portfolio key={slug} person={person} />;
}

/** Every page ends with the other models of this prototype, then every other Trinity Tech prototype. */
landOnModel(LIST.map((m) => m.slug));

export default function App() {
  useSmoothScroll();
  const [slug] = useHashRoute();
  const cur = LIST.find((m) => m.slug === slug);
  return (
    <>
      <Pages />
      <PrototypeEnding proto="portfolio" current={cur?.slug} models={cur ? LIST.map((m) => ({ slug: m.slug, name: m.name, kind: m.kind })) : []} />
    </>
  );
}
