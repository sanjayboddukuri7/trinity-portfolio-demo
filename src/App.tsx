import { getPerson } from './people';
import { useRoute } from './shared';
import { Home } from './Home';
import { Portfolio, ProjectPage, ResumePage } from './Portfolio';

export default function App() {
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
