import React from 'react';
import { CatStats, Language } from '../types';
import { getTranslation } from '../utils/translations';
import { Footprints, Heart, Zap, Fish, Volume2, Award, Smile } from 'lucide-react';

interface CatStatsCardProps {
  stats: CatStats;
  lang: Language;
  catName: string;
}

export const CatStatsCard: React.FC<CatStatsCardProps> = ({
  stats,
  lang,
  catName,
}) => {
  const t = getTranslation(lang);

  return (
    <div className="bg-white/95 dark:bg-stone-900/95 backdrop-blur-md rounded-3xl p-4 border border-stone-200 dark:border-stone-800 shadow-sm space-y-4">
      {/* Title & Name */}
      <div className="flex items-center justify-between border-b border-stone-100 dark:border-stone-800 pb-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-amber-100 dark:bg-amber-950/50 flex items-center justify-center text-amber-600 dark:text-amber-400 font-bold text-sm">
            🐱
          </div>
          <div>
            <h3 className="font-bold text-sm text-stone-900 dark:text-white leading-tight">
              {catName || (lang === 'bn' ? 'আমার বিড়াল' : 'My Cat')}
            </h3>
            <p className="text-[11px] text-stone-500 dark:text-stone-400">
              {lang === 'bn' ? 'সক্রিয়তা ও স্বাস্থ্য পরিসংখ্যান' : 'Activity & Wellness'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-rose-600 dark:text-rose-400 text-xs font-bold">
          <Smile size={14} />
          <span>{stats.happiness}%</span>
        </div>
      </div>

      {/* Happiness & Energy Bars */}
      <div className="space-y-2.5">
        {/* Happiness Bar */}
        <div>
          <div className="flex justify-between text-xs font-semibold text-stone-600 dark:text-stone-300 mb-1">
            <span className="flex items-center gap-1">
              <Heart size={13} className="text-rose-500 fill-rose-500" />
              {t.happiness}
            </span>
            <span className="font-mono text-[11px] text-rose-500">{stats.happiness}/100</span>
          </div>
          <div className="w-full h-2 bg-stone-100 dark:bg-stone-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-pink-500 to-rose-500 rounded-full transition-all duration-500"
              style={{ width: `${stats.happiness}%` }}
            />
          </div>
        </div>

        {/* Energy Bar */}
        <div>
          <div className="flex justify-between text-xs font-semibold text-stone-600 dark:text-stone-300 mb-1">
            <span className="flex items-center gap-1">
              <Zap size={13} className="text-amber-500" />
              {t.energy}
            </span>
            <span className="font-mono text-[11px] text-amber-500">{stats.energy}/100</span>
          </div>
          <div className="w-full h-2 bg-stone-100 dark:bg-stone-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-amber-400 to-amber-500 rounded-full transition-all duration-500"
              style={{ width: `${stats.energy}%` }}
            />
          </div>
        </div>
      </div>

      {/* Numeric Stats Grid */}
      <div className="grid grid-cols-2 gap-2 pt-1">
        {/* Steps */}
        <div className="p-2.5 rounded-2xl bg-stone-50 dark:bg-stone-800/50 border border-stone-100 dark:border-stone-800 flex items-center gap-2.5">
          <div className="p-1.5 rounded-xl bg-emerald-100 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400">
            <Footprints size={16} />
          </div>
          <div>
            <p className="text-[10px] text-stone-500 dark:text-stone-400 uppercase font-semibold leading-none mb-1">
              {t.steps}
            </p>
            <p className="text-xs font-bold text-stone-900 dark:text-white font-mono">
              {stats.stepsCount.toLocaleString()}
            </p>
          </div>
        </div>

        {/* Distance */}
        <div className="p-2.5 rounded-2xl bg-stone-50 dark:bg-stone-800/50 border border-stone-100 dark:border-stone-800 flex items-center gap-2.5">
          <div className="p-1.5 rounded-xl bg-sky-100 dark:bg-sky-950/40 text-sky-600 dark:text-sky-400">
            <Award size={16} />
          </div>
          <div>
            <p className="text-[10px] text-stone-500 dark:text-stone-400 uppercase font-semibold leading-none mb-1">
              {t.distance}
            </p>
            <p className="text-xs font-bold text-stone-900 dark:text-white font-mono">
              {stats.distanceMeters} {t.meters}
            </p>
          </div>
        </div>

        {/* Treats */}
        <div className="p-2.5 rounded-2xl bg-stone-50 dark:bg-stone-800/50 border border-stone-100 dark:border-stone-800 flex items-center gap-2.5">
          <div className="p-1.5 rounded-xl bg-orange-100 dark:bg-orange-950/40 text-orange-600 dark:text-orange-400">
            <Fish size={16} />
          </div>
          <div>
            <p className="text-[10px] text-stone-500 dark:text-stone-400 uppercase font-semibold leading-none mb-1">
              {t.treatsEaten}
            </p>
            <p className="text-xs font-bold text-stone-900 dark:text-white font-mono">
              {stats.treatsEaten}
            </p>
          </div>
        </div>

        {/* Meows */}
        <div className="p-2.5 rounded-2xl bg-stone-50 dark:bg-stone-800/50 border border-stone-100 dark:border-stone-800 flex items-center gap-2.5">
          <div className="p-1.5 rounded-xl bg-purple-100 dark:bg-purple-950/40 text-purple-600 dark:text-purple-400">
            <Volume2 size={16} />
          </div>
          <div>
            <p className="text-[10px] text-stone-500 dark:text-stone-400 uppercase font-semibold leading-none mb-1">
              {t.meows}
            </p>
            <p className="text-xs font-bold text-stone-900 dark:text-white font-mono">
              {stats.meowCount}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
