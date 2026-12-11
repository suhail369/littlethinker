import { lazy, Suspense, type ReactNode } from 'react';
import { HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import { CelebrationLayer } from './components/Celebration';
import { Robot } from './components/Mascot';
import { ChildLayout } from './layouts/ChildLayout';
import { ParentLayout } from './layouts/ParentLayout';
import { StoreProvider, useStore } from './store/StoreProvider';
import { CloudSync } from './cloud/CloudSync';
import Welcome from './pages/Welcome';
import WhoIsLearning from './pages/WhoIsLearning';
import Home from './pages/Home';
import Learn from './pages/Learn';
import ModulePage from './pages/ModulePage';
import LessonPlayer from './pages/LessonPlayer';
import ThinkingLab from './pages/ThinkingLab';
import LabPlay from './pages/LabPlay';
import Practice from './pages/Practice';
import Daily from './pages/Daily';
import DebugDetective from './pages/DebugDetective';
import Projects from './pages/Projects';
import Rewards from './pages/Rewards';
import NotFound from './pages/NotFound';

const CodeLab = lazy(() => import('./pages/CodeLab'));
const ProjectPage = lazy(() => import('./pages/ProjectPage'));
const Dashboard = lazy(() => import('./pages/parent/Dashboard'));
const TeachingRoom = lazy(() => import('./pages/parent/TeachingRoom'));
const LessonGuide = lazy(() => import('./pages/parent/LessonGuide'));
const GuidedTeaching = lazy(() => import('./pages/parent/GuidedTeaching'));
const Report = lazy(() => import('./pages/parent/Report'));
const Settings = lazy(() => import('./pages/parent/Settings'));

function Loading() {
  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center gap-3 text-ink-soft">
      <Robot mood="thinking" size={90} />
      <p className="font-bold">Loading…</p>
    </div>
  );
}

/** Child pages need a chosen profile; the very first visit shows the welcome screen. */
function NeedsProfile({ children }: { children: ReactNode }) {
  const { state } = useStore();
  if (!state.welcomed) return <Navigate to="/welcome" replace />;
  if (!state.active) return <Navigate to="/who" replace />;
  return <>{children}</>;
}

export default function App() {
  return (
    <StoreProvider>
      <CloudSync />
      <HashRouter>
        <Suspense fallback={<Loading />}>
          <Routes>
            <Route path="/welcome" element={<Welcome />} />
            <Route path="/who" element={<WhoIsLearning />} />
            <Route
              element={
                <NeedsProfile>
                  <ChildLayout />
                </NeedsProfile>
              }
            >
              <Route index element={<Home />} />
              <Route path="learn" element={<Learn />} />
              <Route path="learn/:moduleId" element={<ModulePage />} />
              <Route path="lesson/:lessonId" element={<LessonPlayer />} />
              <Route path="lab" element={<ThinkingLab />} />
              <Route path="lab/:category" element={<LabPlay />} />
              <Route path="practice" element={<Practice />} />
              <Route path="daily" element={<Daily />} />
              <Route path="debug" element={<DebugDetective />} />
              <Route path="code" element={<CodeLab />} />
              <Route path="projects" element={<Projects />} />
              <Route path="projects/:projectId" element={<ProjectPage />} />
              <Route path="rewards" element={<Rewards />} />
            </Route>
            <Route path="/parent" element={<ParentLayout />}>
              <Route index element={<Dashboard />} />
              <Route path="teach" element={<TeachingRoom />} />
              <Route path="teach/:lessonId" element={<LessonGuide />} />
              <Route path="teach/:lessonId/live" element={<GuidedTeaching />} />
              <Route path="report/:profileId" element={<Report />} />
              <Route path="settings" element={<Settings />} />
            </Route>
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
        <CelebrationLayer />
      </HashRouter>
    </StoreProvider>
  );
}
