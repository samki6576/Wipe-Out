import React, { useState } from 'react';
import { X, BookOpen, HelpCircle, Sparkles } from 'lucide-react';
import { PLACE_VALUE_NAMES, PLACE_VALUE_MULTIPLIERS } from '../utils/mathEngine';
import { soundEngine } from '../utils/audio';

interface PlaceValueGuideProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PlaceValueGuide: React.FC<PlaceValueGuideProps> = ({ isOpen, onClose }) => {
  const [demoDigit, setDemoDigit] = useState<number>(7);
  const [demoPosIndex, setDemoPosIndex] = useState<number>(2); // Hundreds

  if (!isOpen) return null;

  const demoMultiplier = PLACE_VALUE_MULTIPLIERS[demoPosIndex];
  const demoWipeValue = demoDigit * demoMultiplier;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#05070a]/90 backdrop-blur-md font-mono select-none">
      <div className="w-full max-w-2xl bg-[#05070a] border border-[#00ff41]/50 p-6 shadow-[0_0_50px_rgba(0,255,65,0.2)] relative overflow-hidden max-h-[90vh] flex flex-col text-[#00ff41]">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#00ff41]/30 pb-4 mb-4">
          <div className="flex items-center space-x-2 text-[#00ff41] font-bold">
            <BookOpen className="w-5 h-5 text-[#00ff41]" />
            <span className="text-base sm:text-lg tracking-wider uppercase">
              FIELD MANUAL // PLACE VALUE PURGE
            </span>
          </div>

          <button
            onClick={() => {
              soundEngine.playClick();
              onClose();
            }}
            className="p-1.5 bg-[#0a200f]/40 hover:bg-[#00ff41]/20 border border-[#00ff41]/40 text-[#00ff41] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto space-y-6 pr-1 text-[#00ff41]/80 text-xs sm:text-sm font-mono">
          {/* Core Concept */}
          <div className="bg-[#0a200f]/40 border border-[#00ff41]/30 p-4">
            <h3 className="text-[#00ff41] font-bold text-sm uppercase mb-2 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#00ff41]" />
              How To Play "Wipeout"
            </h3>
            <p className="text-[#00ff41]/80 leading-relaxed mb-3">
              Each number is made of individual digit sectors. When mission control prompts you to purge a sector (e.g. the <span className="text-[#ff4141] font-bold">Tens</span> sector with digit <span className="text-white font-bold">7</span>), you must enter the full value of that digit in its place!
            </p>
            <div className="p-3 bg-[#05070a] border border-[#00ff41]/40 text-[#00ff41] text-xs">
              <strong>Formula:</strong> Wipe Value = (Target Digit) × (Place Value Multiplier)
            </div>
          </div>

          {/* Interactive Calculator Simulator */}
          <div className="bg-[#0a200f]/40 border border-[#00ff41]/40 p-4 space-y-3">
            <h4 className="text-[#00ff41] font-bold text-xs uppercase flex items-center gap-1.5">
              <HelpCircle className="w-4 h-4 text-[#00ff41]" />
              Interactive Place Value Calculator
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] text-[#00ff41]/70 mb-1">
                  1. Select Target Digit (1-9):
                </label>
                <div className="flex flex-wrap gap-1">
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
                    <button
                      key={num}
                      onClick={() => {
                        soundEngine.playClick();
                        setDemoDigit(num);
                      }}
                      className={`px-2.5 py-1 font-mono font-bold text-xs transition ${
                        demoDigit === num
                          ? 'bg-[#00ff41] text-[#05070a]'
                          : 'bg-[#05070a] text-[#00ff41] border border-[#00ff41]/30 hover:bg-[#00ff41]/20'
                      }`}
                    >
                      {num}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-[11px] text-[#00ff41]/70 mb-1">
                  2. Select Place Position:
                </label>
                <select
                  value={demoPosIndex}
                  onChange={(e) => {
                    soundEngine.playClick();
                    setDemoPosIndex(parseInt(e.target.value, 10));
                  }}
                  className="w-full bg-[#05070a] border border-[#00ff41]/40 text-[#00ff41] font-mono text-xs p-2 focus:border-[#00ff41] outline-none"
                >
                  {PLACE_VALUE_NAMES.map((name, idx) => (
                    <option key={name} value={idx}>
                      {name} (×{PLACE_VALUE_MULTIPLIERS[idx].toLocaleString()})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Live Calculation Output */}
            <div className="p-3 bg-[#05070a] border border-[#00ff41] text-center font-mono">
              <span className="text-xs text-[#00ff41]/60 block mb-1">REQUIRED WIPE VALUE:</span>
              <span className="text-2xl font-black text-white drop-shadow-[0_0_10px_#00ff41]">
                {demoDigit} × {demoMultiplier.toLocaleString()} = {demoWipeValue.toLocaleString()}
              </span>
            </div>
          </div>

          {/* Place Value Quick Reference Matrix */}
          <div className="bg-[#0a200f]/40 border border-[#00ff41]/30 p-4">
            <h4 className="text-[#00ff41] font-bold text-xs uppercase mb-3">
              Place Value Cheat Sheet
            </h4>
            <div className="overflow-x-auto">
              <table className="w-full text-left font-mono text-xs text-[#00ff41]/80">
                <thead>
                  <tr className="border-b border-[#00ff41]/30 text-[#00ff41]/60">
                    <th className="pb-2">Place Name</th>
                    <th className="pb-2">Multiplier</th>
                    <th className="pb-2">Zeros Added</th>
                    <th className="pb-2">Example for Digit '5'</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#00ff41]/20">
                  {PLACE_VALUE_NAMES.map((name, i) => (
                    <tr key={name} className="hover:bg-[#00ff41]/10">
                      <td className="py-2 text-[#00ff41] font-bold">{name}</td>
                      <td className="py-2">10^{i}</td>
                      <td className="py-2 text-[#00ff41]/60">{i} Zeros</td>
                      <td className="py-2 text-white font-bold">
                        {(5 * PLACE_VALUE_MULTIPLIERS[i]).toLocaleString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Footer Close Button */}
        <div className="mt-4 pt-3 border-t border-[#00ff41]/30 flex justify-end">
          <button
            onClick={() => {
              soundEngine.playClick();
              onClose();
            }}
            className="px-6 py-2.5 bg-[#00ff41] hover:brightness-110 text-[#05070a] font-mono font-bold uppercase transition"
          >
            UNDERSTOOD // RETURN TO MISSION
          </button>
        </div>
      </div>
    </div>
  );
};

