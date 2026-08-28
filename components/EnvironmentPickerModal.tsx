import React from 'react';
import { EnvironmentSettings, EnvironmentTheme, WeatherType, TimeOfDay, Language } from '../types';
import { getTranslation } from '../utils/translations';
import { X, Sun, Sunset, Moon, CloudRain, Snowflake, Flower2, Sparkles, Trees, Home, Building2, Cherry } from 'lucide-react';

interface EnvironmentPickerModalProps {
  isOpen: boolean;
  onClose: () => void;
  environment: EnvironmentSettings;
  onUpdate: (updated: Partial<EnvironmentSettings>) => void;
  lang: Language;
}

export const EnvironmentPickerModal: React.FC<EnvironmentPickerModalProps> = ({
  isOpen,
  onClose,
  environment,
  onUpdate,
  lang,
}) => {
  if (!isOpen) return null;
  const t = getTranslation(lang);

  const themes: { id: EnvironmentTheme; label: string; icon: React.ReactNode; bg: string }[] = [
    { id: 'garden', label: t.envGarden, icon: <Trees size={20} className="text-emerald-500" />, bg: 'from-emerald-500/20 to-lime-500/20' },
    { id: 'living_room', label: t.envLivingRoom, icon: <Home size={20} className="text-amber-500" />, bg: 'from-amber-500/20 to-orange-500/20' },
    { id: 'rooftop', label: t.envRooftop, icon: <Building2 size={20} className="text-indigo-500" />, bg: 'from-indigo-500/20 to-purple-500/20' },
    { id: 'sakura_park', label: t.envSakuraPark, icon: <Cherry size={20} className="text-pink-500" />, bg: 'from-pink-500/20 to-rose-500/20' },
  ];

  const times: { id: TimeOfDay; label: string; icon: React.ReactNode }[] = [
    { id: 'day', label: t.timeDay, icon: <Sun size={18} className="text-amber-500" /> },
    { id: 'sunset', label: t.timeSunset, icon: <Sunset size={18} className="text-orange-500" /> },
    { id: 'night', label: t.timeNight, icon: <Moon size={18} className="text-indigo-400" /> },
  ];

  const weathers: { id: WeatherType; label: string; icon: React.ReactNode }[] = [
    { id: 'clear', label: t.weatherClear, icon: <Sun size={18} className="text-amber-400" /> },
    { id: 'rain', label: t.weatherRain, icon: <CloudRain size={18} className="text-sky-400" /> },
    { id: 'sakura_petals', label: t.weatherSakura, icon: <Flower2 size={18} className="text-pink-400" /> },
    { id: 'snow', label: t.weatherSnow, icon: <Snowflake size={18} className="text-cyan-300" /> },
    { id: 'fireflies', label: t.weatherFireflies, icon: <Sparkles size={18} className="text-yellow-300" /> },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white dark:bg-stone-900 w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-3xl shadow-2xl border border-stone-200 dark:border-stone-800 animate-in zoom-in-95 duration-200 flex flex-col">
        {/* Header */}
        <div className="p-5 border-b border-stone-100 dark:border-stone-800 flex items-center justify-between sticky top-0 bg-white/95 dark:bg-stone-900/95 backdrop-blur-md z-10">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-emerald-100 dark:bg-emerald-950/50 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
              <Trees size={20} />
            </div>
            <div>
              <h2 className="text-lg font-bold text-stone-900 dark:text-white">{t.environment}</h2>
              <p className="text-xs text-stone-500 dark:text-stone-400">{lang === 'bn' ? 'দৃশ্যপট, আবহাওয়া ও আলোর পরিবেশ' : 'Scene scenery, weather and time of day'}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full text-stone-400 hover:text-stone-600 dark:hover:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* 1. Theme / Scene */}
          <div>
            <label className="block text-xs font-semibold text-stone-600 dark:text-stone-300 uppercase tracking-wider mb-3">
              {lang === 'bn' ? 'দৃশ্যপট / লোকেশন' : 'Scene Scenery'}
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {themes.map((th) => {
                const isSelected = environment.theme === th.id;
                return (
                  <button
                    key={th.id}
                    onClick={() => onUpdate({ theme: th.id })}
                    className={`flex items-center gap-3 p-3.5 rounded-2xl border text-left transition-all ${
                      isSelected
                        ? 'border-emerald-500 bg-emerald-50/50 dark:bg-emerald-950/20 ring-2 ring-emerald-500/30'
                        : 'border-stone-200 dark:border-stone-800 hover:border-stone-300 dark:hover:border-stone-700 bg-stone-50/50 dark:bg-stone-800/30'
                    }`}
                  >
                    <div className="p-2 rounded-xl bg-white dark:bg-stone-800 shadow-sm shrink-0">
                      {th.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-bold text-stone-900 dark:text-white">{th.label}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2. Time of Day */}
          <div>
            <label className="block text-xs font-semibold text-stone-600 dark:text-stone-300 uppercase tracking-wider mb-3">
              {t.timeOfDay}
            </label>
            <div className="grid grid-cols-3 gap-2.5">
              {times.map((ti) => {
                const isSelected = environment.timeOfDay === ti.id;
                return (
                  <button
                    key={ti.id}
                    onClick={() => onUpdate({ timeOfDay: ti.id })}
                    className={`flex flex-col items-center justify-center p-3 rounded-2xl border text-center transition-all ${
                      isSelected
                        ? 'border-emerald-500 bg-emerald-50/50 dark:bg-emerald-950/20 ring-2 ring-emerald-500/30'
                        : 'border-stone-200 dark:border-stone-800 hover:border-stone-300 dark:hover:border-stone-700 bg-stone-50/50 dark:bg-stone-800/30'
                    }`}
                  >
                    <span className="mb-1">{ti.icon}</span>
                    <span className="text-xs font-semibold text-stone-800 dark:text-stone-200">{ti.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3. Weather / Atmosphere */}
          <div>
            <label className="block text-xs font-semibold text-stone-600 dark:text-stone-300 uppercase tracking-wider mb-3">
              {t.weather}
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {weathers.map((w) => {
                const isSelected = environment.weather === w.id;
                return (
                  <button
                    key={w.id}
                    onClick={() => onUpdate({ weather: w.id })}
                    className={`flex items-center gap-2.5 p-3 rounded-2xl border text-left transition-all ${
                      isSelected
                        ? 'border-emerald-500 bg-emerald-50/50 dark:bg-emerald-950/20 ring-2 ring-emerald-500/30'
                        : 'border-stone-200 dark:border-stone-800 hover:border-stone-300 dark:hover:border-stone-700 bg-stone-50/50 dark:bg-stone-800/30'
                    }`}
                  >
                    <span className="shrink-0">{w.icon}</span>
                    <span className="text-xs font-semibold text-stone-800 dark:text-stone-200 line-clamp-1">{w.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-5 border-t border-stone-100 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-800/30 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-lg shadow-emerald-600/20 transition-all"
          >
            {lang === 'bn' ? 'ঠিক আছে / প্রয়োগ' : 'Done & Apply'}
          </button>
        </div>
      </div>
    </div>
  );
};
