import { MascotSays } from '../components/Mascot';
import { LinkButton } from '../components/ui';

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[70vh] max-w-xl flex-col items-center justify-center gap-6 p-6">
      <MascotSays mood="surprised">Beep boop! I couldn’t find that page. Maybe a step in the instructions was wrong? 🐞</MascotSays>
      <LinkButton to="/" size="lg">Go home</LinkButton>
    </main>
  );
}
