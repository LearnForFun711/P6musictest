import React from 'react';

interface RecorderFingeringProps {
  fingering: boolean[]; // [back, 1, 2, 3, 4, 5, 6, 7]
  size?: number;
}

export const RecorderFingering: React.FC<RecorderFingeringProps> = ({ fingering, size = 280 }) => {
  const holeRadius = 7;
  const spacing = 22;
  const startY = 40;
  const centerX = 40;

  return (
    <div className="flex flex-col items-center p-6 bg-stone-50 rounded-2xl border border-stone-200 shadow-sm">
      <svg width={120} height={size} viewBox="0 0 120 260">
        {/* Recorder Body */}
        <rect x="25" y="10" width="30" height="240" rx="15" fill="#f3f4f6" stroke="#d1d5db" strokeWidth="2" />
        
        {/* Thumb Hole (Back) */}
        <circle 
          cx="10" 
          cy={startY} 
          r={holeRadius} 
          fill={fingering[0] ? "#1f2937" : "#ffffff"} 
          stroke="#1f2937" 
          strokeWidth="2" 
        />
        <text x="5" y={startY - 12} fontSize="10" className="fill-stone-400 font-bold">T</text>

        {/* Front Holes 1-7 */}
        {[1, 2, 3, 4, 5, 6, 7].map((num, index) => (
          <circle 
            key={num}
            cx={centerX} 
            cy={startY + index * spacing} 
            r={holeRadius} 
            fill={fingering[num] ? "#1f2937" : "#ffffff"} 
            stroke="#1f2937" 
            strokeWidth="2" 
          />
        ))}

        {/* Left Hand Bracket (Holes 1-3) */}
        <path d={`M 65 ${startY - 5} L 75 ${startY - 5} L 75 ${startY + 2 * spacing + 5} L 65 ${startY + 2 * spacing + 5}`} fill="none" stroke="#9ca3af" strokeWidth="1.5" />
        <text x="82" y={startY + spacing + 5} fontSize="14" className="fill-stone-600 font-bold">左</text>

        {/* Right Hand Bracket (Holes 4-7) */}
        <path d={`M 65 ${startY + 3 * spacing - 5} L 75 ${startY + 3 * spacing - 5} L 75 ${startY + 6 * spacing + 5} L 65 ${startY + 6 * spacing + 5}`} fill="none" stroke="#9ca3af" strokeWidth="1.5" />
        <text x="82" y={startY + 4.5 * spacing + 5} fontSize="14" className="fill-stone-600 font-bold">右</text>
      </svg>
      <p className="mt-4 text-[10px] text-stone-400 font-mono uppercase tracking-[0.2em]">Finger Chart</p>
    </div>
  );
};
