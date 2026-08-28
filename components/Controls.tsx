import React from 'react';
import { MovementMode, WalkPace, Language } from '../types';
import { getTranslation } from '../utils/translations';
import { 
  Play, 
  Pause, 
  Sparkles, 
  Volume2, 
  ArrowUp, 
  ArrowLeft, 
  ArrowRight, 
  Heart, 
  Footprints, 
  Zap, 
  Moon, 
  Compass, 
  Target, 
  CircleDot, 
  Fish, 
  Coffee,
  Package
} from 'lucide-react';

interface ControlsProps {
  movementMode: MovementMode;
  setMovementMode: (mode: MovementMode) => void;
  walkPace: WalkPace;
  setWalkPace: (pace: WalkPace) => void;
  lang: Language;
  onTriggerAction: (action: string) => void;
  onDropItem: (type: 'fish' | 'milk' | 'yarn') => void;
}

export const Controls: React.FC<ControlsProps> = ({
  movementMode,
  setMovementMode,
  walkPace,
  setWalkPace,
  lang,
  onTriggerAction,
  onDropItem,
}) => {
  const t = getTranslation(lang);

  const paces: { id: WalkPace; label: string; icon: React.ReactNode }[] = [
    { id: 'creep', label: t.paceCreep, icon: <Footprints size={16} /> },
    { id: 'walk', label: t.paceWalk, icon: <Footprints size={16} className="text-emerald-500" /> },
    { id: 'trot', label: t.paceTrot, icon: <Zap size={16} className="text-amber-500" /> },
    { id: 'run', label: t.paceRun, icon: <Zap size={16} className="text-rose-500" /> },
    { id: 'sit', label: t.paceSit, icon: <Pause size={16} className="text-blue-500" /> },
    { id: 'sleep', label: t.paceSleep, icon: <Moon size={16} className="text-indigo-400" /> },
  ];

  const modes: { id: MovementMode; label: string; icon: React.ReactNode }[] = [
    { id: 'free_roam', label: t.modeFreeRoam, icon: <Compass size={18} /> },
    { id: 'follow_pointer', label: t.modeFollowPointer, icon: <Target size={18} /> },
    { id: 'laser_chase', label: t.modeLaserChase, icon: <CircleDot size={18} className="text-red-500" /> },
  ];

  return (
    <div className="w-full space-y-4">
      {/* 1. SPEED & GAIT SELECTOR */}
      <div className="bg-white/95 dark:bg-stone-900/95 backdrop-blur-md rounded-2xl p-3 border border-stone-200 dark:border-stone-800 shadow-sm flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-xs font-semibold text-stone-500 dark:text-stone-400 uppercase tracking-wider px-2">
          <Footprints size={16} className="text-amber-500" />
          <span>{lang === 'bn' ? 'গতি ও চলন:' : 'Pace & Gait:'}</span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {paces.map((p) => {
            const isActive = walkPace === p.id;
            return (
              <button
                key={p.id}
                id={`pace-btn-${p.id}`}
                onClick={() => setWalkPace(p.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium transition-all ${
                  isActive
                    ? 'bg-amber-500 text-white shadow-md shadow-amber-500/20 font-bold scale-[1.03]'
                    : 'bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300 hover:bg-stone-200 dark:hover:bg-stone-700'
                }`}
              >
                {p.icon}
                <span>{p.label.split('(')[0].trim()}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. INTERACTION DOCK & TOYS */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
        {/* Play & Movement Modes */}
        <div className="lg:col-span-5 bg-white/95 dark:bg-stone-900/95 backdrop-blur-md rounded-2xl p-3 border border-stone-200 dark:border-stone-800 shadow-sm flex items-center justify-around gap-1.5">
          {modes.map((m) => {
            const isActive = movementMode === m.id;
            return (
              <button
                key={m.id}
                id={`mode-btn-${m.id}`}
                onClick={() => setMovementMode(m.id)}
                className={`flex-1 flex flex-col items-center justify-center gap-1 py-2 px-2 rounded-xl text-xs font-medium transition-all ${
                  isActive
                    ? 'bg-stone-900 dark:bg-stone-100 text-white dark:text-stone-900 shadow-md font-bold'
                    : 'text-stone-600 dark:text-stone-400 hover:bg-stone-100 dark:hover:bg-stone-800'
                }`}
              >
                {m.icon}
                <span className="text-[11px] text-center leading-tight whitespace-nowrap">{m.label}</span>
              </button>
            );
          })}
        </div>

        {/* Quick Action Buttons (Feed, Pet, Meow, Jump) */}
        <div className="lg:col-span-7 bg-white/95 dark:bg-stone-900/95 backdrop-blur-md rounded-2xl p-3 border border-stone-200 dark:border-stone-800 shadow-sm flex flex-wrap items-center justify-between gap-2">
          {/* Feed Fish */}
          <button
            id="action-feed-fish"
            onClick={() => onDropItem('fish')}
            className="flex-1 min-w-[90px] flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-sky-50 dark:bg-sky-950/40 text-sky-700 dark:text-sky-300 hover:bg-sky-100 dark:hover:bg-sky-900/50 border border-sky-200 dark:border-sky-800 text-xs font-semibold transition-all active:scale-95"
          >
            <Fish size={16} className="text-sky-500" />
            <span>{t.actionFeedFish}</span>
          </button>

          {/* Milk Bowl */}
          <button
            id="action-feed-milk"
            onClick={() => onDropItem('milk')}
            className="flex-1 min-w-[90px] flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 hover:bg-amber-100 dark:hover:bg-amber-900/50 border border-amber-200 dark:border-amber-800 text-xs font-semibold transition-all active:scale-95"
          >
            <Coffee size={16} className="text-amber-500" />
            <span>{t.actionFeedMilk}</span>
          </button>

          {/* Yarn Ball */}
          <button
            id="action-drop-yarn"
            onClick={() => onDropItem('yarn')}
            className="flex-1 min-w-[90px] flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300 hover:bg-rose-100 dark:hover:bg-rose-900/50 border border-rose-200 dark:border-rose-800 text-xs font-semibold transition-all active:scale-95"
          >
            <Package size={16} className="text-rose-500" />
            <span>{t.actionDropYarn}</span>
          </button>

          {/* Pet Cat */}
          <button
            id="action-pet-cat"
            onClick={() => onTriggerAction('pet')}
            className="flex-1 min-w-[80px] flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-pink-50 dark:bg-pink-950/40 text-pink-700 dark:text-pink-300 hover:bg-pink-100 dark:hover:bg-pink-900/50 border border-pink-200 dark:border-pink-800 text-xs font-semibold transition-all active:scale-95"
          >
            <Heart size={16} className="text-pink-500 fill-pink-500" />
            <span>{t.actionPet}</span>
          </button>

          {/* Meow Sound */}
          <button
            id="action-meow-cat"
            onClick={() => onTriggerAction('meow')}
            className="flex-1 min-w-[80px] flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-900/50 border border-emerald-200 dark:border-emerald-800 text-xs font-semibold transition-all active:scale-95"
          >
            <Volume2 size={16} className="text-emerald-500" />
            <span>{t.actionMeow}</span>
          </button>

          {/* Jump */}
          <button
            id="action-jump-cat"
            onClick={() => onTriggerAction('jump')}
            className="flex-1 min-w-[70px] flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-purple-50 dark:bg-purple-950/40 text-purple-700 dark:text-purple-300 hover:bg-purple-100 dark:hover:bg-purple-900/50 border border-purple-200 dark:border-purple-800 text-xs font-semibold transition-all active:scale-95"
          >
            <ArrowUp size={16} className="text-purple-500" />
            <span>{t.actionJump}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
