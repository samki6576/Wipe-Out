import React from 'react';

interface CRTOverlayProps {
  enabled: boolean;
}

export const CRTOverlay: React.FC<CRTOverlayProps> = ({ enabled }) => {
  if (!enabled) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden select-none">
      {/* Scanline overlay */}
      <div 
        className="absolute inset-0 opacity-[0.12] bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%)] bg-[length:100%_4px]" 
      />
      
      {/* CRT Vignette shadow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_60%,rgba(0,10,5,0.6)_100%)]" />

      {/* Subtle screen flicker effect */}
      <div className="absolute inset-0 bg-emerald-500/5 animate-pulse mix-blend-overlay pointer-events-none" />
    </div>
  );
};
