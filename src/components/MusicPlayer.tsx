import React, { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { motion } from 'framer-motion';
import { weddingConfig } from '../data/weddingConfig';
import { WeddingMusicEngine } from '../utils/weddingMusic';

interface MusicPlayerProps {
  /** Incrementing trigger fired when the guest clicks "Enter Celebration" */
  autoStartToken: number;
}

export const MusicPlayer: React.FC<MusicPlayerProps> = ({ autoStartToken }) => {
  const engineRef = useRef<WeddingMusicEngine | null>(null);
  const resumeOnVisibleRef = useRef(false);
  const [isPlaying, setIsPlaying] = useState(false);

  // Initialize engine once
  useEffect(() => {
    const engine = new WeddingMusicEngine(weddingConfig.music.customAudioUrl);
    engineRef.current = engine;

    const onVisibilityChange = () => {
      if (!engineRef.current) return;
      if (document.hidden) {
        if (engineRef.current.isPlaying()) {
          resumeOnVisibleRef.current = true;
          engineRef.current.pause();
          setIsPlaying(false);
        }
      } else if (resumeOnVisibleRef.current) {
        resumeOnVisibleRef.current = false;
        engineRef.current.play().then((ok) => setIsPlaying(ok));
      }
    };

    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => {
      document.removeEventListener('visibilitychange', onVisibilityChange);
      engine.dispose();
      engineRef.current = null;
    };
  }, []);

  // Auto-start smoothly on user gesture ("Enter Celebration" click)
  useEffect(() => {
    if (autoStartToken === 0 || !weddingConfig.music.enabled || !engineRef.current) return;
    if (engineRef.current.isPlaying()) return;
    engineRef.current.play().then((ok) => setIsPlaying(ok));
  }, [autoStartToken]);

  if (!weddingConfig.music.enabled) return null;

  const handleToggle = async () => {
    const engine = engineRef.current;
    if (!engine) return;
    if (isPlaying) {
      resumeOnVisibleRef.current = false;
      engine.pause();
      setIsPlaying(false);
    } else {
      const ok = await engine.play();
      setIsPlaying(ok);
    }
  };

  return (
    <motion.button
      type="button"
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      onClick={handleToggle}
      aria-label={isPlaying ? 'Pause background wedding music' : 'Play background wedding music'}
      aria-pressed={isPlaying}
      className="fixed bottom-4 left-4 z-40 inline-flex items-center gap-2.5 rounded-full border border-[#B89658]/55 bg-[#FFFDF9]/92 px-3.5 py-2 text-[#2C2621] shadow-[0_12px_28px_-12px_rgba(44,38,33,0.28)] backdrop-blur-md transition-all hover:border-[#5D6B52] hover:bg-[#FAF6F0] sm:bottom-5 sm:left-5 sm:px-4"
    >
      {/* Subtle equalizer bars when playing */}
      <span className="flex h-4 w-4 items-center justify-center" aria-hidden="true">
        {isPlaying ? (
          <span className="flex h-3.5 items-end gap-[2px]">
            <span className="music-bar h-3.5 w-[2px] rounded-full bg-[#5D6B52]" style={{ animationDelay: '0s' }} />
            <span className="music-bar h-3.5 w-[2px] rounded-full bg-[#B89658]" style={{ animationDelay: '0.22s' }} />
            <span className="music-bar h-3.5 w-[2px] rounded-full bg-[#5D6B52]" style={{ animationDelay: '0.44s' }} />
          </span>
        ) : (
          <VolumeX className="h-3.5 w-3.5 text-[#8D8072]" />
        )}
      </span>

      <span className="flex flex-col text-left leading-none">
        <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#5D6B52]">
          {isPlaying ? weddingConfig.music.title : 'Play Music'}
        </span>
        <span className="mt-0.5 hidden text-[9.5px] text-[#6E6256] sm:block">
          {isPlaying ? weddingConfig.music.subtitle : 'Tap for royal shehnai BGM'}
        </span>
      </span>

      {isPlaying && <Volume2 className="hidden h-3 w-3 text-[#B89658] sm:inline" aria-hidden="true" />}
    </motion.button>
  );
};
