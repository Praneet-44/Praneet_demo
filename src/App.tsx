import { useRef, useState } from 'react';
import type { ProjectItem } from './data/portfolioData';
import { useTheme } from './hooks/useTheme';
import { CustomCursor } from './components/CustomCursor';
import { LetterGlitch, isCardQueryActive } from './components/LetterGlitch';
import { LightInMotionStage, isShinyQueryActive } from './components/ShinyText';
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
  const [glitchBgEnabled, setGlitchBgEnabled] = useState(true);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const terminalInputRef = useRef<HTMLInputElement | null>(null);

  if (isShinyQueryActive()) {
    return <LightInMotionStage />;
  }

  if (isCardQueryActive()) {
    return (
      <main className="h-screen w-screen overflow-hidden bg-[#05070c]">
        <LetterGlitch
          cardMode
          showStageChrome
          variant="dark"
          outerVignette
          centerVignette={false}
        />
      </main>
    );
  }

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
    <div className="relative min-h-screen text-[var(--text-primary)] transition-colors duration-200">
      {/* Full-screen Letter Glitch animated background */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0">
        {glitchBgEnabled ? (
          <LetterGlitch
            variant={theme}
            outerVignette
            centerVignette={false}
            glitchSpeed={60}
            smooth
          />
        ) : (
          <div className="h-full w-full bg-[var(--bg-canvas)]" />
        )}
      </div>

      <CustomCursor enabled={cursorEnabled} />

      <div className="relative z-10">
        <Navbar
          theme={theme}
          onToggleTheme={toggleTheme}
          cursorEnabled={cursorEnabled}
          onToggleCursor={() => setCursorEnabled((prev) => !prev)}
          terminalVisible={terminalVisible}
          onToggleTerminal={() => setTerminalVisible((prev) => !prev)}
          glitchBgEnabled={glitchBgEnabled}
          onToggleGlitchBg={() => setGlitchBgEnabled((prev) => !prev)}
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
            glitchBgEnabled={glitchBgEnabled}
            onToggleGlitchBg={() => setGlitchBgEnabled((prev) => !prev)}
            inputRef={terminalInputRef}
          />
          <ContactSection />
        </main>

        <Footer />
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}

export default App;
