import { useState, useEffect, useRef } from 'react';
import { Smile, Asterisk, Zap, Skull } from 'lucide-react';
import './index.css';

// Components
import { DraggableSticker } from './components/DraggableSticker';
import { Marquee } from './components/sections/Marquee';
import { HeroSection } from './components/sections/HeroSection';
import { ProfileSection } from './components/sections/ProfileSection';
import { ExperienceSection } from './components/sections/ExperienceSection';
import { EducationSection } from './components/sections/EducationSection';
import { WarningSection } from './components/sections/WarningSection';
import { RunawayButton } from './components/sections/RunawayButton';
import { SkillsSection } from './components/sections/SkillsSection';
import { ProjectsSection } from './components/sections/ProjectsSection';
import { AchievementsSection } from './components/sections/AchievementsSection';
import { ContactSection } from './components/sections/ContactSection';

function App() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="app-container" ref={containerRef}>

      {/* Draggable Stickers */}
      <DraggableSticker initialX="10%" initialY="20%" rotate="rotate-1">
        <Smile size={24} color="var(--accent-1)" /> DRAG ME!
      </DraggableSticker>
      <DraggableSticker initialX="80%" initialY="15%" rotate="rotate-3">
        <Asterisk size={24} color="var(--accent-2)" /> 100% PURE HTML
      </DraggableSticker>
      <DraggableSticker initialX="70%" initialY="70%" rotate="rotate-2">
        <Zap size={24} color="var(--accent-3)" /> VERY FAST
      </DraggableSticker>
      <DraggableSticker initialX="15%" initialY="80%" rotate="rotate-1">
        <Skull size={24} color="black" /> NO AI GENERATED CODE
      </DraggableSticker>
      <DraggableSticker initialX="50%" initialY="5%" rotate="rotate-2">
        <span className="text-xl">🐛</span> IT WORKS ON MY MACHINE
      </DraggableSticker>
      <DraggableSticker initialX="85%" initialY="90%" rotate="rotate-3">
        <span className="text-xl">☕</span> haaiiiii
      </DraggableSticker>

      {/* Header Marquee */}
      <Marquee text="WELCOME TO MY CHAOTIC MIND • AIML ENGINEER • FULLSTACK DEVELOPER" />

      <div className="grid-bento">
        <HeroSection />
        <ProfileSection />
        <RunawayButton />
        <ExperienceSection />
        <EducationSection />
        <WarningSection />
        <SkillsSection />
        <ProjectsSection />
        <AchievementsSection />
        <ContactSection />
      </div>

      {/* Footer Marquee */}
      <Marquee
        text="HANDCRAFTED ON THE INTERNET • ALL RIGHTS RESERVED 2026"
        rotation="rotate(1deg)"
        isFooter={true}
      />

      {/* Custom Cursor Tracker */}
      <div
        className="custom-cursor"
        style={{
          transform: `translate(${mousePos.x - 16}px, ${mousePos.y - 16}px)`
        }}
      />
    </div>
  );
}

export default App;
