import React from 'react';
import { Crosshair, Check, AlertCircle } from 'lucide-react';
import { DigitSectorInfo } from '../types';

interface DigitContainerProps {
  digitInfo: DigitSectorInfo;
  isProcessing: boolean;
  isWrong: boolean;
  isCorrect: boolean;
}

export const DigitContainerPropsComponent: React.FC<DigitContainerProps> = ({
  digitInfo,
  isProcessing,
  isWrong,
  isCorrect,
}) => {
  const { digitValue, positionName, placeValue, isTarget, isPurged } = digitInfo;

  return (
    <div
      className={`relative flex flex-col items-center justify-between min-w-[72px] sm:min-w-[96px] max-w-[110px] p-2.5 sm:p-3 transition-all duration-300 select-none ${
        isCorrect && isTarget
          ? 'bg-[#0a200f] border-2 border-[#00ff41] text-[#00ff41] shadow-[0_0_35px_#00ff41] scale-105 animate-pulse'
          : isWrong && isTarget
          ? 'bg-[#411010] border-2 border-[#ff4141] text-[#ff4141] shadow-[0_0_35px_#ff4141] animate-bounce'
          : isTarget
          ? 'bg-[#411010]/40 border-2 border-[#ff4141] text-white shadow-[0_0_30px_rgba(255,65,65,0.4)]'
          : 'bg-[#0a200f]/20 border-2 border-[#00ff41]/20 text-[#00ff41]/50 hover:border-[#00ff41]/50 hover:opacity-100'
      }`}
    >
      {/* Corner Bracket Reticles for Target Digit */}
      {isTarget && !isPurged && (
        <>
          <div className="absolute -top-2 -left-2 w-4 h-4 border-t-2 border-l-2 border-[#ff4141]" />
          <div className="absolute -top-2 -right-2 w-4 h-4 border-t-2 border-r-2 border-[#ff4141]" />
          <div className="absolute -bottom-2 -left-2 w-4 h-4 border-b-2 border-l-2 border-[#ff4141]" />
          <div className="absolute -bottom-2 -right-2 w-4 h-4 border-b-2 border-r-2 border-[#ff4141]" />
        </>
      )}

      {/* Target Indicator Header Badge */}
      {isTarget && (
        <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-2 py-0.5 bg-[#ff4141] text-[9px] font-mono font-black text-white uppercase tracking-widest flex items-center space-x-1 shadow-[0_0_10px_#ff4141] z-10 animate-pulse">
          <Crosshair className="w-3 h-3" />
          <span>TARGET</span>
        </div>
      )}

      {/* Place Value Name Tag */}
      <div className="text-center w-full mt-1 mb-1 border-b border-[#00ff41]/20 pb-1">
        <span
          className={`block text-[10px] font-mono uppercase tracking-wider truncate ${
            isTarget ? 'text-[#ff4141] font-bold' : 'text-[#00ff41]/60'
          }`}
        >
          {positionName}
        </span>
        <span className="block text-[9px] font-mono text-[#00ff41]/40 font-semibold">
          ×{placeValue.toLocaleString()}
        </span>
      </div>

      {/* Main Digit Display */}
      <div className="relative my-1 w-full flex items-center justify-center h-16 sm:h-20 font-mono font-bold text-4xl sm:text-5xl">
        {isPurged || (isCorrect && isTarget) ? (
          <div className="flex flex-col items-center justify-center text-[#00ff41] drop-shadow-[0_0_10px_#00ff41]">
            <span>0</span>
            <span className="text-[8px] text-[#00ff41] font-bold uppercase tracking-widest">
              PURGED
            </span>
          </div>
        ) : (
          <span
            className={`${
              isTarget
                ? 'text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.8)]'
                : 'text-[#00ff41]/70'
            }`}
          >
            {digitValue}
          </span>
        )}
      </div>

      {/* Status Footer */}
      <div className="w-full text-center mt-1">
        {isTarget ? (
          <div className="flex items-center justify-center space-x-1 text-[10px] font-mono font-bold">
            {isCorrect ? (
              <span className="text-[#00ff41] flex items-center gap-1">
                <Check className="w-3 h-3" /> WIPED
              </span>
            ) : isWrong ? (
              <span className="text-[#ff4141] flex items-center gap-1">
                <AlertCircle className="w-3 h-3" /> ERROR
              </span>
            ) : (
              <span className="text-[#ff4141]">EXTRACT VALUE</span>
            )}
          </div>
        ) : (
          <span className="text-[9px] font-mono text-[#00ff41]/30 uppercase">NOMINAL</span>
        )}
      </div>
    </div>
  );
};

