import { useRef, useState } from 'react';
import type { ProjectItem } from './data/portfolioData';
import { useTheme } from './hooks/useTheme';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { SkillsSection } from './components/SkillsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ProjectModal } from './components/ProjectModal';
import { ExperienceSection } from './components/ExperienceSection';
import { TerminalSection } from './components/TerminalSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export function App() {
  const { theme, toggleTheme } = useTheme();
  const [cursorEnabled, setCursorEnabled] = useState(true);
  const [terminalVisible, setTerminalVisible] = useState(true);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const terminalInputRef = useRef<HTMLInputElement | null>(null);

  const handleFocusTerminal = () => {
    setTerminalVisible(true);
    const el = document.getElementById('terminal');
    if (el && typeof el.scrollIntoView === 'function') {
      el.scrollIntoView({ behavior: 'smooth' });
    }
    window.setTimeout(() => {
      terminalInputRef.current?.focus();
    }, 250);
  };

  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)] transition-colors duration-200">
      <CustomCursor enabled={cursorEnabled} />

      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
        cursorEnabled={cursorEnabled}
        onToggleCursor={() => setCursorEnabled((prev) => !prev)}
        terminalVisible={terminalVisible}
        onToggleTerminal={() => setTerminalVisible((prev) => !prev)}
      />

      <main id="main-content">
        <HeroSection onFocusTerminal={handleFocusTerminal} />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection onSelectProject={setSelectedProject} />
        <ExperienceSection />
        <TerminalSection
          visible={terminalVisible}
          onToggleVisible={() => setTerminalVisible((prev) => !prev)}
          theme={theme}
          onToggleTheme={toggleTheme}
          cursorEnabled={cursorEnabled}
          onToggleCursor={() => setCursorEnabled((prev) => !prev)}
          inputRef={terminalInputRef}
        />
        <ContactSection />
      </main>

      <Footer />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}

export default App;
