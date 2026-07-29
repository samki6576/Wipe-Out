import React from 'react';
import { RotateCcw, ArrowRight, Trophy, Zap, CheckCircle2, AlertTriangle } from 'lucide-react';
import { MissionStats as MissionStatsType } from '../types';
import { soundEngine } from '../utils/audio';

interface MissionStatsProps {
  type: 'levelClear' | 'gameOver' | 'gameWon';
  stats: MissionStatsType;
  onNextLevel: () => void;
  onRetry: () => void;
  onMainMenu: () => void;
}

export const MissionStatsModal: React.FC<MissionStatsProps> = ({
  type,
  stats,
  onNextLevel,
  onRetry,
  onMainMenu,
}) => {
  const accuracy = stats.totalAttempts > 0
    ? Math.round((stats.correctAnswers / stats.totalAttempts) * 100)
    : 100;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#05070a]/90 backdrop-blur-md font-mono select-none">
      <div className="w-full max-w-lg bg-[#05070a] border border-[#00ff41]/60 p-6 sm:p-8 shadow-[0_0_60px_rgba(0,255,65,0.3)] relative overflow-hidden text-center text-[#00ff41]">
        {/* Glow Header */}
        <div className="mb-4">
          {type === 'gameWon' ? (
            <div className="inline-flex items-center justify-center p-4 bg-[#0a200f] border border-[#00ff41] mb-3 text-[#00ff41] animate-bounce">
              <Trophy className="w-10 h-10" />
            </div>
          ) : type === 'levelClear' ? (
            <div className="inline-flex items-center justify-center p-4 bg-[#0a200f] border border-[#00ff41] mb-3 text-[#00ff41]">
              <CheckCircle2 className="w-10 h-10" />
            </div>
          ) : (
            <div className="inline-flex items-center justify-center p-4 bg-[#411010] border border-[#ff4141] mb-3 text-[#ff4141]">
              <AlertTriangle className="w-10 h-10" />
            </div>
          )}

          <h2
            className={`text-2xl sm:text-3xl font-black uppercase tracking-wider ${
              type === 'gameWon'
                ? 'text-[#00ff41] drop-shadow-[0_0_15px_#00ff41]'
                : type === 'levelClear'
                ? 'text-[#00ff41] drop-shadow-[0_0_15px_#00ff41]'
                : 'text-[#ff4141] drop-shadow-[0_0_15px_#ff4141]'
            }`}
          >
            {type === 'gameWon'
              ? 'SYSTEM FULLY PURGED!'
              : type === 'levelClear'
              ? `SECTOR ${stats.level} CLEARED!`
              : 'SYSTEM OVERLOAD!'}
          </h2>

          <p className="text-[#00ff41]/70 text-xs sm:text-sm font-mono mt-2">
            {type === 'gameWon'
              ? 'You have successfully eliminated all place value corruptions across all 15 sectors!'
              : type === 'levelClear'
              ? 'Target digit sector neutralized. Preparing next sector coordinates...'
              : 'Corrupted digits exceeded system threshold. Reroute tactical wipeout!'}
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-3 my-6 bg-[#0a200f]/40 border border-[#00ff41]/30 p-4">
          <div className="bg-[#05070a] p-3 border border-[#00ff41]/40">
            <span className="text-[10px] text-[#00ff41]/60 block uppercase">TOTAL SCORE</span>
            <span className="text-xl font-black text-[#00ff41]">{stats.score} PTS</span>
          </div>

          <div className="bg-[#05070a] p-3 border border-[#00ff41]/40">
            <span className="text-[10px] text-[#00ff41]/60 block uppercase">OPERATOR RANK</span>
            <span className="text-xs font-bold text-white block truncate">{stats.rankTitle}</span>
          </div>

          <div className="bg-[#05070a] p-3 border border-[#00ff41]/40">
            <span className="text-[10px] text-[#00ff41]/60 block uppercase">ACCURACY</span>
            <span className="text-lg font-bold text-[#00ff41]">{accuracy}%</span>
          </div>

          <div className="bg-[#05070a] p-3 border border-[#00ff41]/40">
            <span className="text-[10px] text-[#00ff41]/60 block uppercase">BEST STREAK</span>
            <span className="text-lg font-bold text-[#00ff41] flex items-center justify-center gap-1">
              <Zap className="w-4 h-4 text-[#00ff41]" />
              {stats.bestStreak}x
            </span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          {type === 'levelClear' && (
            <button
              onClick={() => {
                soundEngine.playClick();
                onNextLevel();
              }}
              className="w-full sm:w-auto px-6 py-3 bg-[#00ff41] text-[#05070a] font-black tracking-wider uppercase shadow-[0_0_20px_#00ff41] hover:brightness-110 active:translate-y-0.5 transition flex items-center justify-center space-x-2"
            >
              <span>NEXT SECTOR</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}

          <button
            onClick={() => {
              soundEngine.playClick();
              onRetry();
            }}
            className="w-full sm:w-auto px-5 py-3 bg-[#0a200f]/40 border border-[#00ff41]/40 text-[#00ff41] hover:bg-[#00ff41]/20 font-bold uppercase transition flex items-center justify-center space-x-2"
          >
            <RotateCcw className="w-4 h-4" />
            <span>RETRY SECTOR</span>
          </button>

          <button
            onClick={() => {
              soundEngine.playClick();
              onMainMenu();
            }}
            className="w-full sm:w-auto px-5 py-3 bg-[#05070a] border border-[#00ff41]/30 text-[#00ff41]/70 hover:text-[#00ff41] hover:border-[#00ff41] text-xs font-bold uppercase transition"
          >
            MAIN MENU
          </button>
        </div>
      </div>
    </div>
  );
};

