import React, { useState, useEffect } from 'react';
import { Tracker, TrackerColor } from './types';
import TrackerCard from './components/TrackerCard';
import { Plus, LayoutGrid, Award } from 'lucide-react';
import { v4 as uuidv4 } from 'uuid';

// Simple UUID generator fallback if v4 import fails (though most envs support it, just to be safe in pure browser without buffer)
const generateId = () => Math.random().toString(36).substr(2, 9);

const App: React.FC = () => {
  const [trackers, setTrackers] = useState<Tracker[]>(() => {
    const saved = localStorage.getItem('progress-trackers');
    if (saved) {
      return JSON.parse(saved);
    }
    return [
      {
        id: '1',
        title: 'Water Intake',
        value: 1200,
        max: 2500,
        step: 250,
        unit: 'ml',
        color: 'blue'
      },
      {
        id: '2',
        title: 'Daily Steps',
        value: 4500,
        max: 10000,
        step: 500,
        unit: 'steps',
        color: 'emerald'
      },
       {
        id: '3',
        title: 'Reading',
        value: 12,
        max: 50,
        step: 5,
        unit: 'pages',
        color: 'indigo'
      }
    ];
  });

  useEffect(() => {
    localStorage.setItem('progress-trackers', JSON.stringify(trackers));
  }, [trackers]);

  const addTracker = () => {
    const newTracker: Tracker = {
      id: generateId(),
      title: 'New Goal',
      value: 0,
      max: 100,
      step: 10,
      unit: '%',
      color: 'violet',
    };
    setTrackers([...trackers, newTracker]);
  };

  const updateTracker = (id: string, updates: Partial<Tracker>) => {
    setTrackers(prev => prev.map(t => t.id === id ? { ...t, ...updates } : t));
  };

  const deleteTracker = (id: string) => {
    setTrackers(prev => prev.filter(t => t.id !== id));
  };

  const totalProgress = trackers.length > 0 
    ? trackers.reduce((acc, curr) => acc + (Math.min(curr.value, curr.max) / curr.max), 0) / trackers.length
    : 0;

  return (
    <div className="min-h-screen bg-gray-50/50 text-gray-900 pb-20">
      
      {/* Navbar / Header */}
      <header className="sticky top-0 z-40 w-full bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-black text-white p-1.5 rounded-lg">
                <LayoutGrid size={20} />
            </div>
            <h1 className="text-xl font-bold tracking-tight text-gray-900">TrackFlow</h1>
          </div>
          
          <div className="flex items-center gap-4">
             <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-gray-100 rounded-full text-xs font-medium text-gray-600">
                <Award size={14} className="text-amber-500" />
                <span>Overall: {Math.round(totalProgress * 100)}%</span>
             </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        
        {/* Intro */}
        <div className="mb-10">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Your Progress</h2>
            <p className="text-gray-500 max-w-2xl">
                Track your habits, goals, and daily tasks with simple vertical sliders. 
                Drag to adjust or click to increment.
            </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {trackers.map(tracker => (
            <TrackerCard 
              key={tracker.id} 
              tracker={tracker} 
              onUpdate={updateTracker} 
              onDelete={deleteTracker} 
            />
          ))}

          {/* Add Button Card */}
          <button 
            onClick={addTracker}
            className="group h-[500px] border-2 border-dashed border-gray-200 rounded-3xl flex flex-col items-center justify-center gap-4 text-gray-400 hover:text-gray-600 hover:border-gray-300 hover:bg-white transition-all duration-200"
          >
            <div className="w-16 h-16 rounded-full bg-gray-50 group-hover:bg-gray-100 flex items-center justify-center transition-colors">
              <Plus size={32} />
            </div>
            <span className="font-medium text-lg">Add New Tracker</span>
          </button>
        </div>

        {trackers.length === 0 && (
             <div className="text-center py-20">
                <p className="text-gray-400 mb-4">No trackers yet. Start by adding one!</p>
             </div>
        )}

      </main>
    </div>
  );
};

export default App;
