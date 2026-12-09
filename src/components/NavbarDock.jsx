import { Maximize2, Minimize2, Music, VolumeX } from 'lucide-react';
import { useEffect, useState } from 'react';
import { ambientMusic } from '../utils/ambientMusic';

const SEASON_CHAPTERS = [
  { id: 'august', label: '01 Aug · Rain' },
  { id: 'september', label: '02 Sep · Spring' },
  { id: 'october', label: '03 Oct · Autumn' },
  { id: 'november', label: '04 Nov · Sunset' },
  { id: 'december', label: '05 Dec · Snow' },
];

export default function NavbarDock({ activeSection, onNavigate }) {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);

  useEffect(() => {
    const onChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onChange);
    return () => {
      document.removeEventListener('fullscreenchange', onChange);
      ambientMusic.stop();
    };
  }, []);

  const toggleMusic = async () => {
    if (isMusicPlaying) {
      ambientMusic.stop();
      setIsMusicPlaying(false);
    } else {
      await ambientMusic.start();
      setIsMusicPlaying(true);
    }
  };

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Ignore fullscreen errors if blocked by browser policy
    }
  };

  return (
    <nav className="exhibition-dock" aria-label="Seasonal Chapter Navigation">
      <div className="exhibition-dock-inner">
        <div className="dock-brand">
          <span className="dock-dot pulse-dot" />
          <span className="font-mono">REACT252</span>
        </div>

        <div className="dock-links">
          {SEASON_CHAPTERS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className={`dock-link ${activeSection === item.id ? 'is-active' : ''}`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="dock-actions">
          <button
            type="button"
            onClick={toggleMusic}
            className={`dock-music-btn ${isMusicPlaying ? 'is-playing' : ''}`}
            title={isMusicPlaying ? 'Pause Ambient Music' : 'Play Chill Ambient Music'}
            aria-label={isMusicPlaying ? 'Pause Ambient Music' : 'Play Chill Ambient Music'}
          >
            {isMusicPlaying ? <Music size={14} /> : <VolumeX size={14} />}
            <span className="dock-projector-label">
              {isMusicPlaying ? 'Playing · Woh Din' : 'Woh Din 🎵'}
            </span>
          </button>

          <button
            type="button"
            onClick={toggleFullscreen}
            className="dock-projector-btn"
            title={isFullscreen ? 'Exit Projector Mode' : 'Classroom Projector Fullscreen'}
            aria-label={isFullscreen ? 'Exit Projector Mode' : 'Enter Projector Mode'}
          >
            {isFullscreen ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
            <span className="dock-projector-label">
              {isFullscreen ? 'Exit' : 'Projector'}
            </span>
          </button>
        </div>
      </div>
    </nav>
  );
}
