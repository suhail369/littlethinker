import { Link } from 'react-router-dom';
import { MascotSays } from '../components/Mascot';
import { Card, LinkButton, PageTitle } from '../components/ui';
import { PROJECTS } from '../content/curriculum';
import { projectsUnlocked } from '../store/progress';
import { useProfile } from '../store/StoreProvider';

export default function Projects() {
  const p = useProfile();
  if (!projectsUnlocked(p))
    return (
      <div className="mx-auto max-w-xl space-y-5 py-8">
        <MascotSays mood="thinking" character={p.avatar}>
          Projects open after “Talking to Your Program” in Module 9 – that’s when you learn how programs ask questions. Then we build real games! 🎮
        </MascotSays>
        <LinkButton to="/learn">Go to my journey</LinkButton>
      </div>
    );
  return (
    <div>
      <PageTitle emoji="🚀" title="Module 10: Projects" subtitle="Build real programs from start to finish. Plan → build step by step → test → improve!" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {PROJECTS.map((pr) => {
          const st = p.projects[pr.id];
          return (
            <Link key={pr.id} to={`/projects/${pr.id}`} className="group">
              <Card className="h-full transition group-hover:-translate-y-1 group-hover:shadow-lg">
                <div className="flex items-start justify-between">
                  <span className="text-5xl" aria-hidden>{pr.emoji}</span>
                  <span className="rounded-full bg-brand-50 px-2 py-0.5 text-xs font-black text-brand-700">
                    {st?.status === 'done' ? '✅ Built!' : st ? 'In progress' : `Project ${pr.number}`}
                  </span>
                </div>
                <h2 className="mt-2 text-xl font-black">{pr.title}</h2>
                <p className="text-ink-soft">{pr.whatWeBuild}</p>
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
