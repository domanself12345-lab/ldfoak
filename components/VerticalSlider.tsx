import React, { useRef, useState, useEffect } from 'react';
import { TrackerColor, COLORS } from '../types';

interface VerticalSliderProps {
  value: number;
  max: number;
  color: TrackerColor;
  onChange: (newValue: number) => void;
  onCommit?: (finalValue: number) => void; // Called when drag ends
}

const VerticalSlider: React.FC<VerticalSliderProps> = ({ value, max, color, onChange, onCommit }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  // Calculate percentage for display
  const percentage = Math.min(100, Math.max(0, (value / max) * 100));

  const handleInteraction = (clientY: number) => {
    if (!containerRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();
    const height = rect.height;
    const relativeY = clientY - rect.top;
    
    // Vertical slider: 0 is at bottom, Max is at top.
    // relativeY is 0 at top. 
    // So 100% is relativeY = 0. 0% is relativeY = height.
    
    let newPercentage = 1 - (relativeY / height);
    newPercentage = Math.min(1, Math.max(0, newPercentage));
    
    const newValue = Math.round(newPercentage * max);
    onChange(newValue);
  };

  const handlePointerDown = (e: React.PointerEvent) => {
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    handleInteraction(e.clientY);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (isDragging) {
      handleInteraction(e.clientY);
    }
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (isDragging) {
      setIsDragging(false);
      e.currentTarget.releasePointerCapture(e.pointerId);
      if (onCommit) onCommit(value);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center h-64 w-full py-4">
      <div 
        ref={containerRef}
        className="relative h-full w-12 sm:w-16 bg-gray-100 rounded-full overflow-hidden cursor-pointer touch-none shadow-inner transition-colors hover:bg-gray-200"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
      >
        {/* Background Track Markers (Optional for visual scale) */}
        <div className="absolute inset-0 flex flex-col justify-between py-2 pointer-events-none opacity-20">
             {[...Array(5)].map((_, i) => (
                <div key={i} className="w-full h-px bg-gray-400 mx-auto" style={{ width: '40%' }}></div>
             ))}
        </div>

        {/* Fill Bar */}
        <div 
          className={`absolute bottom-0 left-0 right-0 rounded-b-full transition-all duration-75 ease-out ${COLORS[color]} ${isDragging ? 'brightness-110' : ''}`}
          style={{ height: `${percentage}%` }}
        >
          {/* Top highlight/sheen */}
          <div className="absolute top-0 left-0 right-0 h-px bg-white/30"></div>
        </div>

        {/* Thumb / Handle (Visual only, follows top of bar) */}
        <div 
            className="absolute left-1/2 -translate-x-1/2 w-full flex justify-center pointer-events-none transition-all duration-75 ease-out"
            style={{ bottom: `calc(${percentage}% - 12px)` }}
        >
            <div className="w-8 h-6 sm:w-10 sm:h-8 bg-white shadow-md rounded-full flex items-center justify-center text-[10px] sm:text-xs font-bold text-gray-600 border border-gray-100">
                {Math.round(percentage)}%
            </div>
        </div>
      </div>
    </div>
  );
};

export default VerticalSlider;
