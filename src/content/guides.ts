import { MODULES, PROJECTS, PROJECT_MODULE } from './curriculum';
import type { ConceptId, TeacherGuide, TeachBack } from './types';

export interface GuideItem {
  id: string;
  title: string;
  emoji: string;
  summary: string;
  module: { number: number; title: string };
  concepts: ConceptId[];
  guide: TeacherGuide;
  teachBack?: TeachBack;
  childLink: string;
}

export const GUIDE_ITEMS: GuideItem[] = [
  ...MODULES.flatMap((m) =>
    m.lessons.map((l) => ({
      id: l.id,
      title: l.title,
      emoji: l.emoji,
      summary: l.summary,
      module: { number: m.number, title: m.title },
      concepts: l.concepts,
      guide: l.guide,
      teachBack: l.teachBack,
      childLink: `/lesson/${l.id}`,
    })),
  ),
  ...PROJECTS.map((p) => ({
    id: p.id,
    title: p.title,
    emoji: p.emoji,
    summary: p.whatWeBuild,
    module: { number: PROJECT_MODULE.number, title: PROJECT_MODULE.title },
    concepts: p.concepts,
    guide: p.guide,
    childLink: `/projects/${p.id}`,
  })),
];

export const guideItem = (id: string) => GUIDE_ITEMS.find((g) => g.id === id);
