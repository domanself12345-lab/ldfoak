import React, { useState } from 'react';
import { Tracker, COLORS, BG_COLORS, TrackerColor, BORDER_COLORS } from '../types';
import VerticalSlider from './VerticalSlider';
import { MoreVertical, Trash2, Settings2, Check, RotateCcw, Plus } from 'lucide-react';

interface TrackerCardProps {
  tracker: Tracker;
  onUpdate: (id: string, updates: Partial<Tracker>) => void;
  onDelete: (id: string) => void;
}

const TrackerCard: React.FC<TrackerCardProps> = ({ tracker, onUpdate, onDelete }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [showMenu, setShowMenu] = useState(false);

  const handleSliderChange = (newValue: number) => {
    onUpdate(tracker.id, { value: newValue });
  };

  const increment = () => {
    const newValue = Math.min(tracker.max, tracker.value + tracker.step);
    onUpdate(tracker.id, { value: newValue });
  };

  const toggleEdit = () => {
    setIsEditing(!isEditing);
    setShowMenu(false);
  };

  const handleColorSelect = (color: TrackerColor) => {
    onUpdate(tracker.id, { color });
  };

  return (
    <div className={`group relative bg-white rounded-3xl p-5 shadow-sm hover:shadow-lg transition-all duration-300 border border-transparent hover:border-gray-100 flex flex-col h-[500px]`}>
      
      {/* Header */}
      <div className="flex justify-between items-start mb-4 z-10">
        <div className="flex-1 pr-2">
          {isEditing ? (
            <input
              type="text"
              value={tracker.title}
              onChange={(e) => onUpdate(tracker.id, { title: e.target.value })}
              className="w-full text-lg font-bold text-gray-800 border-b-2 border-gray-200 focus:border-black outline-none bg-transparent"
              autoFocus
            />
          ) : (
            <h3 className="text-lg font-bold text-gray-800 truncate" title={tracker.title}>{tracker.title}</h3>
          )}
          <p className="text-sm text-gray-400">{tracker.value} / {tracker.max} {tracker.unit}</p>
        </div>
        
        <div className="relative">
          <button 
            onClick={() => setShowMenu(!showMenu)} 
            className="p-2 rounded-full hover:bg-gray-50 text-gray-400 hover:text-gray-600 transition-colors"
          >
            <MoreVertical size={20} />
          </button>
          
          {showMenu && (
            <div className="absolute right-0 top-10 w-32 bg-white rounded-xl shadow-xl border border-gray-100 py-2 z-50 animate-in fade-in zoom-in-95 duration-100">
              <button 
                onClick={toggleEdit} 
                className="w-full text-left px-4 py-2 text-sm text-gray-600 hover:bg-gray-50 flex items-center gap-2"
              >
                <Settings2 size={14} /> Edit
              </button>
              <button 
                onClick={() => {
                  onUpdate(tracker.id, { value: 0 });
                  setShowMenu(false);
                }} 
                className="w-full text-left px-4 py-2 text-sm text-gray-600 hover:bg-gray-50 flex items-center gap-2"
              >
                <RotateCcw size={14} /> Reset
              </button>
              <div className="h-px bg-gray-100 my-1"></div>
              <button 
                onClick={() => onDelete(tracker.id)} 
                className="w-full text-left px-4 py-2 text-sm text-red-500 hover:bg-red-50 flex items-center gap-2"
              >
                <Trash2 size={14} /> Delete
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col items-center justify-center relative">
        {isEditing ? (
          <div className="w-full h-full flex flex-col gap-4 animate-in fade-in slide-in-from-bottom-4 duration-300">
             <div className="space-y-1">
                <label className="text-xs font-semibold text-gray-400 uppercase">Max Value</label>
                <input
                    type="number"
                    value={tracker.max}
                    onChange={(e) => onUpdate(tracker.id, { max: Number(e.target.value) })}
                    className="w-full p-2 bg-gray-50 rounded-lg text-sm border focus:border-black outline-none"
                />
             </div>
             <div className="space-y-1">
                <label className="text-xs font-semibold text-gray-400 uppercase">Step Size</label>
                <input
                    type="number"
                    value={tracker.step}
                    onChange={(e) => onUpdate(tracker.id, { step: Number(e.target.value) })}
                    className="w-full p-2 bg-gray-50 rounded-lg text-sm border focus:border-black outline-none"
                />
             </div>
             <div className="space-y-1">
                <label className="text-xs font-semibold text-gray-400 uppercase">Unit</label>
                <input
                    type="text"
                    value={tracker.unit}
                    onChange={(e) => onUpdate(tracker.id, { unit: e.target.value })}
                    className="w-full p-2 bg-gray-50 rounded-lg text-sm border focus:border-black outline-none"
                    placeholder="e.g. km, mins, pages"
                />
             </div>
             <div className="space-y-1">
                <label className="text-xs font-semibold text-gray-400 uppercase">Color</label>
                <div className="flex flex-wrap gap-2 mt-1">
                  {(Object.keys(COLORS) as TrackerColor[]).map((c) => (
                    <button
                      key={c}
                      onClick={() => handleColorSelect(c)}
                      className={`w-6 h-6 rounded-full ${COLORS[c]} ${tracker.color === c ? 'ring-2 ring-offset-2 ring-black' : ''}`}
                    />
                  ))}
                </div>
             </div>
             <button 
                onClick={() => setIsEditing(false)}
                className="mt-auto w-full py-2 bg-black text-white rounded-lg text-sm font-medium hover:bg-gray-800 transition-colors"
             >
                Done
             </button>
          </div>
        ) : (
          <>
            <VerticalSlider 
                value={tracker.value} 
                max={tracker.max} 
                color={tracker.color} 
                onChange={handleSliderChange} 
            />
            
            {/* Action Button */}
            <button
                onClick={increment}
                disabled={tracker.value >= tracker.max}
                className={`mt-6 flex items-center justify-center gap-2 w-full py-3 rounded-xl font-medium transition-all transform active:scale-95 ${
                    tracker.value >= tracker.max 
                    ? 'bg-gray-100 text-gray-400 cursor-not-allowed' 
                    : `${BG_COLORS[tracker.color]} hover:opacity-80`
                }`}
            >
                <Plus size={18} />
                <span>Add {tracker.step}</span>
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default TrackerCard;
