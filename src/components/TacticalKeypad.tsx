import React, { useEffect } from 'react';
import { Delete, RotateCcw, Zap } from 'lucide-react';
import { soundEngine } from '../utils/audio';

interface TacticalKeypadProps {
  currentInput: string;
  onKeyPress: (key: string) => void;
  onBackspace: () => void;
  onClear: () => void;
  onWipe: () => void;
  isProcessing: boolean;
  disabled: boolean;
}

export const TacticalKeypad: React.FC<TacticalKeypadProps> = ({
  currentInput,
  onKeyPress,
  onBackspace,
  onClear,
  onWipe,
  isProcessing,
  disabled,
}) => {
  // Format formatted numeric input display
  const formattedDisplay = currentInput
    ? parseInt(currentInput, 10).toLocaleString()
    : '0';

  // Physical keyboard support
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (disabled || isProcessing) return;

      if (e.key >= '0' && e.key <= '9') {
        soundEngine.playClick();
        onKeyPress(e.key);
      } else if (e.key === 'Backspace') {
        soundEngine.playClick();
        onBackspace();
      } else if (e.key === 'Enter') {
        soundEngine.playClick();
        onWipe();
      } else if (e.key === 'c' || e.key === 'C' || e.key === 'Escape') {
        soundEngine.playClick();
        onClear();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [disabled, isProcessing, onKeyPress, onBackspace, onWipe, onClear]);

  const handleButtonClick = (key: string) => {
    if (disabled || isProcessing) return;
    soundEngine.playClick();
    onKeyPress(key);
  };

  return (
    <div className="w-full max-w-xl mx-auto bg-[#05070a] border border-[#00ff41]/40 p-4 sm:p-5 shadow-[0_0_25px_rgba(0,255,65,0.2)] font-mono select-none">
      {/* Input Display Bar */}
      <div className="mb-5 bg-[#0a200f]/40 border border-[#00ff41]/40 p-3 sm:p-4 text-center relative shadow-[inset_0_0_15px_rgba(0,255,65,0.15)]">
        <div className="text-[11px] uppercase tracking-widest text-[#00ff41]/60 mb-1">
          Encryption Input // Magnitude
        </div>
        <div className="text-4xl sm:text-6xl font-bold tracking-[0.15em] text-white flex items-center justify-center gap-1 min-h-[3.5rem]">
          <span>{formattedDisplay}</span>
          <span className="animate-pulse text-[#00ff41] drop-shadow-[0_0_10px_#00ff41]">_</span>
        </div>
      </div>

      {/* Grid Controls Layout */}
      <div className="flex flex-col sm:flex-row gap-4">
        {/* Number Keypad Grid */}
        <div className="grid grid-cols-4 gap-2 flex-1">
          {/* Row 1 */}
          <button
            onClick={() => handleButtonClick('7')}
            disabled={disabled || isProcessing}
            className="h-13 sm:h-15 border border-[#00ff41]/40 flex items-center justify-center text-xl sm:text-2xl font-bold text-[#00ff41] bg-[#05070a] hover:bg-[#00ff41]/10 active:bg-[#00ff41]/30 transition-colors shadow-[0_0_8px_rgba(0,255,65,0.1)]"
          >
            7
          </button>
          <button
            onClick={() => handleButtonClick('8')}
            disabled={disabled || isProcessing}
            className="h-13 sm:h-15 border border-[#00ff41]/40 flex items-center justify-center text-xl sm:text-2xl font-bold text-[#00ff41] bg-[#05070a] hover:bg-[#00ff41]/10 active:bg-[#00ff41]/30 transition-colors shadow-[0_0_8px_rgba(0,255,65,0.1)]"
          >
            8
          </button>
          <button
            onClick={() => handleButtonClick('9')}
            disabled={disabled || isProcessing}
            className="h-13 sm:h-15 border border-[#00ff41]/40 flex items-center justify-center text-xl sm:text-2xl font-bold text-[#00ff41] bg-[#05070a] hover:bg-[#00ff41]/10 active:bg-[#00ff41]/30 transition-colors shadow-[0_0_8px_rgba(0,255,65,0.1)]"
          >
            9
          </button>
          <button
            onClick={() => {
              soundEngine.playClick();
              onBackspace();
            }}
            disabled={disabled || isProcessing}
            className="h-13 sm:h-15 border border-[#ff4141]/50 text-[#ff4141] bg-[#411010]/30 hover:bg-[#ff4141]/20 flex items-center justify-center text-sm font-bold uppercase transition-colors"
            title="Backspace"
          >
            <Delete className="w-5 h-5" />
          </button>

          {/* Row 2 */}
          <button
            onClick={() => handleButtonClick('4')}
            disabled={disabled || isProcessing}
            className="h-13 sm:h-15 border border-[#00ff41]/40 flex items-center justify-center text-xl sm:text-2xl font-bold text-[#00ff41] bg-[#05070a] hover:bg-[#00ff41]/10 active:bg-[#00ff41]/30 transition-colors shadow-[0_0_8px_rgba(0,255,65,0.1)]"
          >
            4
          </button>
          <button
            onClick={() => handleButtonClick('5')}
            disabled={disabled || isProcessing}
            className="h-13 sm:h-15 border border-[#00ff41]/40 flex items-center justify-center text-xl sm:text-2xl font-bold text-[#00ff41] bg-[#05070a] hover:bg-[#00ff41]/10 active:bg-[#00ff41]/30 transition-colors shadow-[0_0_8px_rgba(0,255,65,0.1)]"
          >
            5
          </button>
          <button
            onClick={() => handleButtonClick('6')}
            disabled={disabled || isProcessing}
            className="h-13 sm:h-15 border border-[#00ff41]/40 flex items-center justify-center text-xl sm:text-2xl font-bold text-[#00ff41] bg-[#05070a] hover:bg-[#00ff41]/10 active:bg-[#00ff41]/30 transition-colors shadow-[0_0_8px_rgba(0,255,65,0.1)]"
          >
            6
          </button>
          <button
            onClick={() => {
              soundEngine.playClick();
              onClear();
            }}
            disabled={disabled || isProcessing}
            className="h-13 sm:h-15 border border-[#00ff41]/30 text-[#00ff41]/70 hover:bg-[#00ff41]/10 flex items-center justify-center text-xs font-bold uppercase tracking-wider transition-colors"
            title="Clear"
          >
            <RotateCcw className="w-4 h-4 mr-1" /> CLR
          </button>

          {/* Row 3 */}
          <button
            onClick={() => handleButtonClick('1')}
            disabled={disabled || isProcessing}
            className="h-13 sm:h-15 border border-[#00ff41]/40 flex items-center justify-center text-xl sm:text-2xl font-bold text-[#00ff41] bg-[#05070a] hover:bg-[#00ff41]/10 active:bg-[#00ff41]/30 transition-colors shadow-[0_0_8px_rgba(0,255,65,0.1)]"
          >
            1
          </button>
          <button
            onClick={() => handleButtonClick('2')}
            disabled={disabled || isProcessing}
            className="h-13 sm:h-15 border border-[#00ff41]/40 flex items-center justify-center text-xl sm:text-2xl font-bold text-[#00ff41] bg-[#05070a] hover:bg-[#00ff41]/10 active:bg-[#00ff41]/30 transition-colors shadow-[0_0_8px_rgba(0,255,65,0.1)]"
          >
            2
          </button>
          <button
            onClick={() => handleButtonClick('3')}
            disabled={disabled || isProcessing}
            className="h-13 sm:h-15 border border-[#00ff41]/40 flex items-center justify-center text-xl sm:text-2xl font-bold text-[#00ff41] bg-[#05070a] hover:bg-[#00ff41]/10 active:bg-[#00ff41]/30 transition-colors shadow-[0_0_8px_rgba(0,255,65,0.1)]"
          >
            3
          </button>
          <button
            onClick={() => handleButtonClick('00')}
            disabled={disabled || isProcessing}
            className="h-13 sm:h-15 border border-[#00ff41]/40 text-[#00ff41] font-bold text-sm hover:bg-[#00ff41]/10 transition-colors"
            title="Add two zeros (×100)"
          >
            00
          </button>

          {/* Row 4 */}
          <button
            onClick={() => handleButtonClick('0')}
            disabled={disabled || isProcessing}
            className="col-span-2 h-13 sm:h-15 border border-[#00ff41]/40 flex items-center justify-center text-xl sm:text-2xl font-bold text-[#00ff41] bg-[#05070a] hover:bg-[#00ff41]/10 active:bg-[#00ff41]/30 transition-colors shadow-[0_0_8px_rgba(0,255,65,0.1)]"
          >
            0
          </button>
          <button
            onClick={() => handleButtonClick('000')}
            disabled={disabled || isProcessing}
            className="col-span-2 h-13 sm:h-15 border border-[#00ff41]/40 text-[#00ff41] font-bold text-sm hover:bg-[#00ff41]/10 transition-colors"
            title="Add three zeros (×1,000)"
          >
            000
          </button>
        </div>

        {/* Big Action Execute Button */}
        <div className="flex sm:flex-col sm:w-44 gap-2">
          <button
            onClick={() => {
              soundEngine.playClick();
              onWipe();
            }}
            disabled={disabled || isProcessing || !currentInput}
            className={`w-full flex-1 min-h-[3.5rem] bg-[#00ff41] text-[#05070a] font-black text-xl sm:text-2xl uppercase tracking-[0.15em] shadow-[0_0_25px_#00ff41] hover:brightness-110 active:translate-y-0.5 transition-all flex flex-row sm:flex-col items-center justify-center gap-2 p-3 ${
              !currentInput || disabled || isProcessing
                ? 'opacity-30 grayscale cursor-not-allowed shadow-none'
                : 'opacity-100'
            }`}
          >
            <Zap className="w-6 h-6 fill-current" />
            <span>Wipe Sector</span>
          </button>
        </div>
      </div>
    </div>
  );
};

