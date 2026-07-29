import React, { useState } from 'react';
import { Shield, Play, Zap, HelpCircle, Volume2, VolumeX, Crosshair, Award, Flame } from 'lucide-react';
import { GameMode } from '../types';
import { soundEngine } from '../utils/audio';

interface GlitchIntroProps {
  onStartGame: (mode: GameMode, customDigits?: number) => void;
  onOpenHelp: () => void;
  soundMuted: boolean;
  onToggleSound: () => void;
  highScore: number;
}

export const GlitchIntro: React.FC<GlitchIntroProps> = ({
  onStartGame,
  onOpenHelp,
  soundMuted,
  onToggleSound,
  highScore,
}) => {
  const [selectedMode, setSelectedMode] = useState<GameMode>('campaign');
  const [practiceDigits, setPracticeDigits] = useState<number>(4);

  const handleLaunch = () => {
    soundEngine.playGlitchIntro();
    onStartGame(selectedMode, selectedMode === 'practice' ? practiceDigits : undefined);
  };

  return (
    <div className="relative min-h-[85vh] w-full flex flex-col items-center justify-center p-4 sm:p-6 text-[#00ff41] font-mono select-none">
      {/* Sci-fi Terminal Container */}
      <div className="w-full max-w-3xl bg-[#05070a] border border-[#00ff41]/40 p-6 sm:p-8 shadow-[0_0_40px_rgba(0,255,65,0.2)] relative overflow-hidden">
        {/* Terminal Header */}
        <div className="flex items-center justify-between border-b border-[#00ff41]/30 pb-4 mb-6">
          <div className="flex items-center space-x-3">
            <div className="w-2.5 h-2.5 bg-[#00ff41] animate-ping" />
            <span className="text-xs sm:text-sm tracking-widest text-[#00ff41] uppercase">
              SYSTEM TERMINAL // DEFCON 1
            </span>
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={onToggleSound}
              className="p-2 bg-[#0a200f]/40 hover:bg-[#00ff41]/20 border border-[#00ff41]/40 text-[#00ff41] transition-colors"
              title={soundMuted ? 'Unmute Sound' : 'Mute Sound'}
            >
              {soundMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
            <button
              onClick={onOpenHelp}
              className="p-2 bg-[#0a200f]/40 hover:bg-[#00ff41]/20 border border-[#00ff41]/40 text-[#00ff41] transition-colors flex items-center space-x-1"
              title="Tactical Manual"
            >
              <HelpCircle className="w-4 h-4" />
              <span className="text-xs hidden sm:inline">MANUAL</span>
            </button>
          </div>
        </div>

        {/* Hero Title */}
        <div className="text-center my-4 sm:my-6">
          <div className="inline-flex items-center space-x-2 px-3 py-1 bg-[#0a200f]/80 border border-[#00ff41]/40 text-xs text-[#00ff41] mb-3">
            <Shield className="w-3.5 h-3.5" />
            <span>MISSION: CORRUPTED DIGIT SECTOR PURGE</span>
          </div>
          <h1 className="text-5xl sm:text-7xl font-black tracking-tight text-white uppercase drop-shadow-[0_0_20px_#00ff41]">
            WIPEOUT
          </h1>
          <p className="text-[#00ff41]/70 text-sm sm:text-base mt-2 max-w-xl mx-auto font-mono">
            Isolate target digit place values, calculate sector wipe magnitude, and purge infected numbers before system meltdown!
          </p>
        </div>

        {/* Mode Selector Tabs */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 my-6">
          <button
            onClick={() => {
              soundEngine.playClick();
              setSelectedMode('campaign');
            }}
            className={`p-4 border text-left transition flex flex-col justify-between ${
              selectedMode === 'campaign'
                ? 'bg-[#0a200f] border-[#00ff41] text-[#00ff41] shadow-[0_0_20px_rgba(0,255,65,0.4)]'
                : 'bg-[#05070a] border-[#00ff41]/30 text-[#00ff41]/60 hover:border-[#00ff41]/60 hover:text-[#00ff41]'
            }`}
          >
            <div>
              <div className="flex items-center justify-between mb-1">
                <span className="font-bold text-sm tracking-wider uppercase flex items-center gap-1.5">
                  <Crosshair className="w-4 h-4 text-[#00ff41]" />
                  Campaign Mode
                </span>
              </div>
              <p className="text-xs text-[#00ff41]/70 font-mono mt-1">
                Progress through 15 tactical sectors from 3-digit basics to 8-digit million threats.
              </p>
            </div>
            <span className="text-[10px] text-[#00ff41] mt-3 font-mono">15 SECTORS // TIMED</span>
          </button>

          <button
            onClick={() => {
              soundEngine.playClick();
              setSelectedMode('timeAttack');
            }}
            className={`p-4 border text-left transition flex flex-col justify-between ${
              selectedMode === 'timeAttack'
                ? 'bg-[#0a200f] border-[#00ff41] text-[#00ff41] shadow-[0_0_20px_rgba(0,255,65,0.4)]'
                : 'bg-[#05070a] border-[#00ff41]/30 text-[#00ff41]/60 hover:border-[#00ff41]/60 hover:text-[#00ff41]'
            }`}
          >
            <div>
              <div className="flex items-center justify-between mb-1">
                <span className="font-bold text-sm tracking-wider uppercase flex items-center gap-1.5">
                  <Zap className="w-4 h-4 text-[#00ff41]" />
                  Time Blitz
                </span>
              </div>
              <p className="text-xs text-[#00ff41]/70 font-mono mt-1">
                60-second high-intensity streak frenzy. Gain +5s extensions for every flawless wipe!
              </p>
            </div>
            <span className="text-[10px] text-[#00ff41] mt-3 font-mono">60s CLOCK // STREAK BONUS</span>
          </button>

          <button
            onClick={() => {
              soundEngine.playClick();
              setSelectedMode('practice');
            }}
            className={`p-4 border text-left transition flex flex-col justify-between ${
              selectedMode === 'practice'
                ? 'bg-[#0a200f] border-[#00ff41] text-[#00ff41] shadow-[0_0_20px_rgba(0,255,65,0.4)]'
                : 'bg-[#05070a] border-[#00ff41]/30 text-[#00ff41]/60 hover:border-[#00ff41]/60 hover:text-[#00ff41]'
            }`}
          >
            <div>
              <div className="flex items-center justify-between mb-1">
                <span className="font-bold text-sm tracking-wider uppercase flex items-center gap-1.5">
                  <Flame className="w-4 h-4 text-[#00ff41]" />
                  Simulator
                </span>
              </div>
              <p className="text-xs text-[#00ff41]/70 font-mono mt-1">
                Untimed practice with customizable digit lengths and place value step-by-step guidance.
              </p>
            </div>
            <span className="text-[10px] text-[#00ff41] mt-3 font-mono">NO TIMER // GUIDED</span>
          </button>
        </div>

        {/* Practice Digits Selector if practice mode */}
        {selectedMode === 'practice' && (
          <div className="mb-6 p-4 bg-[#0a200f]/40 border border-[#00ff41]/40 flex flex-col sm:flex-row items-center justify-between gap-3">
            <span className="text-xs text-[#00ff41] font-bold uppercase tracking-wider">
              Select Target Digit Length:
            </span>
            <div className="flex items-center space-x-2">
              {[3, 4, 5, 6, 7, 8].map((num) => (
                <button
                  key={num}
                  onClick={() => {
                    soundEngine.playClick();
                    setPracticeDigits(num);
                  }}
                  className={`px-3 py-1.5 text-xs font-bold transition-colors ${
                    practiceDigits === num
                      ? 'bg-[#00ff41] text-[#05070a] font-black'
                      : 'bg-[#05070a] text-[#00ff41] border border-[#00ff41]/40 hover:bg-[#00ff41]/20'
                  }`}
                >
                  {num} Digits
                </button>
              ))}
            </div>
          </div>
        )}

        {/* High Score & Launch Button */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-[#00ff41]/30">
          <div className="flex items-center space-x-2 text-[#00ff41]/70 text-xs">
            <Award className="w-4 h-4 text-[#00ff41]" />
            <span>OPERATOR HIGH SCORE:</span>
            <span className="text-[#00ff41] font-bold text-sm font-mono">{highScore} PTS</span>
          </div>

          <button
            onClick={handleLaunch}
            className="w-full sm:w-auto px-8 py-4 bg-[#00ff41] text-[#05070a] font-black tracking-widest uppercase shadow-[0_0_25px_#00ff41] hover:brightness-110 active:translate-y-0.5 transition-all flex items-center justify-center space-x-3 text-base"
          >
            <Play className="w-5 h-5 fill-[#05070a]" />
            <span>ENGAGE PROTOCOL</span>
          </button>
        </div>
      </div>
    </div>
  );
};

