/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { motion } from 'motion/react';
import { Github, Music, Gamepad2, Layers } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-[#050505] text-[#ff00ff] font-sans selection:bg-cyan-500/50 overflow-x-hidden relative screen-tear">
      <div className="noise-overlay" />
      <div className="scanlines" />

      {/* Header */}
      <header className="relative z-10 border-b-2 border-cyan-500 bg-black/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 border-2 border-cyan-400 bg-magenta-500/20 flex items-center justify-center crt-glow">
              <Layers className="w-6 h-6 text-cyan-400" />
            </div>
            <div className="font-pixel">
              <h1 className="text-xl glitch-magenta tracking-tighter">NEURAL_VOID</h1>
              <p className="text-[8px] text-cyan-400 tracking-[0.4em] uppercase">V.0.4.2_CRT</p>
            </div>
          </div>

          <div className="flex items-center gap-6 font-mono text-[10px] tracking-widest text-cyan-400 opacity-80">
            <span className="animate-pulse">SYSTEM_STABLE</span>
            <div className="w-2 h-2 rounded-full bg-cyan-500 shadow-[0_0_8px_cyan]"></div>
          </div>
        </div>
      </header>

      <main className="relative z-10 max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 lg:grid-cols-[1fr_420px] gap-16">
        {/* Left: Game */}
        <motion.section 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex flex-col items-center"
        >
          <div className="mb-12 text-center w-full">
            <h2 className="text-7xl md:text-[10rem] font-pixel text-cyan-400 glitch-magenta mb-4 leading-none uppercase italic">
              SLITHER
            </h2>
            <div className="h-1 w-full bg-gradient-to-r from-transparent via-magenta-500 to-transparent mb-8"></div>
            <p className="text-xs font-mono text-cyan-400 tracking-[0.2em] max-w-lg mx-auto opacity-70">
              CONSUME DATA_FRAGMENTS. EXPAND THE SIGNAL. AVOID HARD_DECOHERENCE.
            </p>
          </div>

          <div className="p-2 border-4 border-magenta-500/50 bg-black crt-glow">
            <SnakeGame />
          </div>
        </motion.section>

        {/* Right: Sidebar */}
        <aside className="space-y-12">
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <h3 className="font-pixel text-magenta-400 text-sm mb-6 flex items-center gap-3">
              <Music className="w-5 h-5" /> BROADCAST_SIGNAL
            </h3>
            <MusicPlayer />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="p-8 border-2 border-cyan-500 bg-black/50 space-y-8 crt-glow"
          >
            <div className="flex justify-between items-center font-pixel text-[10px] text-cyan-400 mb-4">
              <span>MEMORY_ALLOCATION</span>
              <span>88.2%</span>
            </div>
            <div className="h-4 w-full bg-cyan-950 border border-cyan-500 p-1">
              <div className="h-full bg-magenta-500 w-[88%] scanlines"></div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 border border-magenta-500/30">
                <p className="text-[10px] text-magenta-500 opacity-50 mb-1">LATENCY</p>
                <p className="font-mono text-xl text-magenta-400">0.032ms</p>
              </div>
              <div className="p-4 border border-cyan-500/30">
                <p className="text-[10px] text-cyan-500 opacity-50 mb-1">PACKETS</p>
                <p className="font-mono text-xl text-cyan-400">4,992/s</p>
              </div>
            </div>

            <div className="font-mono text-[9px] text-cyan-500/40 leading-relaxed uppercase">
              ERR: BUFFER_OVERFLOW_DETECTED...<br />
              REBOOTING_SYNAPTIC_ARRAY...<br />
              STATUS: NOMINAL
            </div>
          </motion.div>
        </aside>
      </main>

      <footer className="relative z-10 py-12 px-6 border-t-2 border-magenta-500 mt-20 bg-black">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center font-mono text-[10px] tracking-widest text-[#ff00ff]/40">
          <p>PROPERTY_OF_NEURAL_VOID_INC // &copy; 198X-202X</p>
          <div className="flex gap-8">
            <span className="hover:text-cyan-400 cursor-crosshair">HARDWARE_SPECS</span>
            <span className="hover:text-cyan-400 cursor-crosshair">ENCRYPTION_KEYS</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
