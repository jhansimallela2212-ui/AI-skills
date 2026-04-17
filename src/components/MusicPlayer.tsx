import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2, Music, Disc } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

interface Track {
  id: number;
  title: string;
  artist: string;
  url: string;
  cover: string;
}

const TRACKS: Track[] = [
  {
    id: 1,
    title: "Neon Pulse",
    artist: "Aether AI",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    cover: "https://picsum.photos/seed/neon/200/200"
  },
  {
    id: 2,
    title: "Cyber City Lights",
    artist: "Binary Beats",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3",
    cover: "https://picsum.photos/seed/cyber/200/200"
  },
  {
    id: 3,
    title: "Synth Horizon",
    artist: "Neural Network",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    cover: "https://picsum.photos/seed/synth/200/200"
  }
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);
  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (isPlaying) audioRef.current?.play();
    else audioRef.current?.pause();
  }, [isPlaying, currentTrackIndex]);

  return (
    <div className="w-full max-w-[400px] border-4 border-cyan-500 bg-black p-8 relative crt-glow">
      <div className="flex flex-col gap-10">
        <div className="space-y-4">
          <div className="flex justify-between items-start">
            <h4 className="font-pixel text-xs text-cyan-400 tracking-tighter uppercase opacity-60">BROADCAST_TRACK</h4>
            <span className="font-mono text-[8px] text-cyan-500">ID: {currentTrack.id.toString(16).toUpperCase()}</span>
          </div>
          <h3 
            data-text={currentTrack.title}
            className="text-4xl font-pixel text-magenta-500 glitch-magenta tracking-tighter"
          >
            {currentTrack.title}
          </h3>
          <p className="font-mono text-[10px] text-cyan-400 tracking-widest uppercase">&gt; SRC: {currentTrack.artist}</p>
        </div>

        <div className="flex items-end justify-between h-16 gap-1 px-4">
          {[...Array(12)].map((_, i) => (
            <motion.div
              key={i}
              animate={{ height: isPlaying ? [10, 64, 15, 50, 10] : 10 }}
              transition={{ duration: 0.5 + Math.random(), repeat: Infinity }}
              className="w-full bg-[#00ffff] scanlines border border-[#ff00ff]/30"
            />
          ))}
        </div>

        <div className="flex flex-col gap-6">
          <div className="flex items-center justify-between border-y-2 border-cyan-500/30 py-4">
            <button onClick={() => setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length)} className="text-cyan-500 hover:text-white transition-colors">
              <SkipBack className="w-8 h-8" />
            </button>
            
            <button 
              onClick={() => setIsPlaying(!isPlaying)}
              className="p-6 bg-magenta-500 text-black shadow-[0_0_20px_magenta] hover:scale-110 active:scale-95 transition-all"
            >
              {isPlaying ? <Pause className="w-10 h-10 fill-current" /> : <Play className="w-10 h-10 fill-current ml-1" />}
            </button>

            <button onClick={() => setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length)} className="text-cyan-500 hover:text-white transition-colors">
              <SkipForward className="w-8 h-8" />
            </button>
          </div>

          <div className="flex justify-between items-center font-mono text-[8px] text-cyan-500/50 uppercase italic">
            <span>BITRATE: 44.1kHz</span>
            <span className="flex items-center gap-2">
              SIGNAL_STRENGTH <div className="w-8 h-1 bg-cyan-500/20"><div className="w-3/4 h-full bg-cyan-500"></div></div>
            </span>
          </div>
        </div>
      </div>

      <audio ref={audioRef} src={currentTrack.url} onEnded={() => setCurrentTrackIndex((p) => (p+1)%TRACKS.length)} />
    </div>
  );
}
