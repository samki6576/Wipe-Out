import React, { useEffect } from 'react';
import { Timer, AlertTriangle } from 'lucide-react';
import { soundEngine } from '../utils/audio';

interface TimerBarProps {
  timeRemaining: number;
  maxTime: number;
  isActive: boolean;
  timeBonusNotice?: string | null;
}

export const TimerBar: React.FC<TimerBarProps> = ({
  timeRemaining,
  maxTime,
  isActive,
  timeBonusNotice,
}) => {
  const percentage = Math.max(0, Math.min(100, (timeRemaining / maxTime) * 100));
  const isCritical = timeRemaining <= 5 && timeRemaining > 0;

  // Sound alert on critical
  useEffect(() => {
    if (isCritical && isActive) {
      soundEngine.playTimeWarning();
    }
  }, [timeRemaining, isCritical, isActive]);

  return (
    <div className="w-full bg-[#0a200f]/40 border border-[#00ff41]/30 p-2.5 sm:p-3 relative overflow-hidden font-mono select-none">
      <div className="flex items-center justify-between mb-1.5 text-xs font-bold">
        <div className="flex items-center space-x-2">
          <Timer className={`w-4 h-4 ${isCritical ? 'text-[#ff4141] animate-pulse' : 'text-[#00ff41]'}`} />
          <span className={isCritical ? 'text-[#ff4141] animate-pulse' : 'text-[#00ff41] uppercase tracking-wider'}>
            Time To Meltdown
          </span>
        </div>

        <div className="flex items-center space-x-2">
          {timeBonusNotice && (
            <span className="text-xs font-bold text-white bg-[#00ff41]/20 border border-[#00ff41] px-2 py-0.5 animate-bounce">
              {timeBonusNotice}
            </span>
          )}
          <span
            className={`font-mono font-bold ${
              isCritical
                ? 'text-[#ff4141] text-2xl drop-shadow-[0_0_8px_#ff4141] animate-ping-once'
                : 'text-[#00ff41] text-xl drop-shadow-[0_0_5px_#00ff41]'
            }`}
          >
            00:{Math.ceil(timeRemaining) < 10 ? `0${Math.ceil(timeRemaining)}` : Math.ceil(timeRemaining)}
          </span>
        </div>
      </div>

      {/* Progress Track */}
      <div className="w-full bg-[#0a200f] h-3.5 border border-[#00ff41]/40 relative p-0.5">
        <div
          className={`h-full transition-all duration-300 ${
            isCritical
              ? 'bg-[#ff4141] shadow-[0_0_12px_#ff4141] animate-pulse'
              : 'bg-[#00ff41] shadow-[0_0_10px_#00ff41]'
          }`}
          style={{ width: `${percentage}%` }}
        />
      </div>

      {isCritical && (
        <div className="mt-1 flex items-center justify-center text-[10px] text-[#ff4141] font-bold uppercase tracking-widest gap-1 animate-pulse">
          <AlertTriangle className="w-3 h-3" /> SYSTEM CRITICAL MELTDOWN IMMINENT
        </div>
      )}
    </div>
  );
};

