import { useCallback, useEffect, useState } from 'react';
import { About } from './components/About';
import { Achievements } from './components/Achievements';
import { CompetitiveProgramming } from './components/CompetitiveProgramming';
import { Contact } from './components/Contact';
import { Education } from './components/Education';
import { Experience } from './components/Experience';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { ProjectModal } from './components/Modals';
import { Navbar } from './components/Navbar';
import { OpenSource } from './components/OpenSource';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { fetchCodingProfiles } from './services/codingProfiles';

export default function App() {
  const [theme, setTheme] = useState(() => {
    try {
      const savedTheme = localStorage.getItem('portfolio-theme');
      return ['system', 'light', 'dark'].includes(savedTheme) ? savedTheme : 'system';
    } catch {
      return 'system';
    }
  });
  const [selectedProject, setSelectedProject] = useState(null);

  const [stats, setStats] = useState(null);
  const [statsLoading, setStatsLoading] = useState(true);
  const [statsRefreshing, setStatsRefreshing] = useState(false);
  const [statsError, setStatsError] = useState(null);

  const loadStats = useCallback(async (forceRefresh = false) => {
    if (forceRefresh) {
      setStatsRefreshing(true);
    } else {
      setStatsLoading(true);
    }
    setStatsError(null);

    try {
      const data = await fetchCodingProfiles(forceRefresh);
      setStats(data);
    } catch {
      setStatsError('Live platform statistics are temporarily unreachable.');
    } finally {
      setStatsLoading(false);
      setStatsRefreshing(false);
    }
  }, []);

  useEffect(() => {
    loadStats(false);
  }, [loadStats]);

  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const applyTheme = () => {
      const resolvedTheme = theme === 'system' ? (media.matches ? 'dark' : 'light') : theme;
      document.documentElement.dataset.theme = resolvedTheme;
      document.documentElement.style.colorScheme = resolvedTheme;
    };

    applyTheme();
    if (theme === 'system') {
      media.addEventListener('change', applyTheme);
      return () => media.removeEventListener('change', applyTheme);
    }
  }, [theme]);

  const changeTheme = (nextTheme) => {
    setTheme(nextTheme);
    try {
      localStorage.setItem('portfolio-theme', nextTheme);
    } catch {
      // Theme still changes for this session when storage is unavailable.
    }
  };

  const liveRepos = stats?.github?.repos ?? [];

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <Navbar theme={theme} onThemeChange={changeTheme} />

      <main className="flex-1 no-print">
        <Hero />
        <About />
        <Skills />
        <Projects onSelectProject={setSelectedProject} />
        <Experience />
        <OpenSource repos={liveRepos} />
        <CompetitiveProgramming
          stats={stats}
          loading={statsLoading}
          refreshing={statsRefreshing}
          error={statsError}
          onRefresh={() => loadStats(true)}
        />
        <section
          id="education"
          className="bg-surface-container border-b border-border-subtle py-16"
        >
          <div className="max-w-6xl mx-auto px-gutter-lg grid grid-cols-1 lg:grid-cols-2 gap-gutter-xl">
            <Achievements />
            <Education />
          </div>
        </section>
        <Contact />
      </main>

      <Footer />

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </div>
  );
}
