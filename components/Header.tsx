import React from 'react';
import { Language, EnvironmentSettings, CatCustomization } from '../types';
import { getTranslation } from '../utils/translations';
import { Sparkles, Trees, Volume2, VolumeX, Camera, Globe, HelpCircle } from 'lucide-react';
import confetti from 'canvas-confetti';

interface HeaderProps {
  lang: Language;
  setLang: (lang: Language) => void;
  environment: EnvironmentSettings;
  setEnvironment: (updater: (prev: EnvironmentSettings) => EnvironmentSettings) => void;
  onOpenCustomizer: () => void;
  onOpenEnvironment: () => void;
  customization: CatCustomization;
}

export const Header: React.FC<HeaderProps> = ({
  lang,
  setLang,
  environment,
  setEnvironment,
  onOpenCustomizer,
  onOpenEnvironment,
  customization,
}) => {
  const t = getTranslation(lang);

  const toggleSound = () => {
    setEnvironment((prev) => ({ ...prev, soundEnabled: !prev.soundEnabled }));
  };

  const toggleLanguage = () => {
    setLang(lang === 'bn' ? 'en' : 'bn');
  };

  const handleCelebration = () => {
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.6 },
    });
  };

  return (
    <header className="w-full bg-white/95 dark:bg-stone-900/95 backdrop-blur-md rounded-3xl p-3 sm:p-4 border border-stone-200 dark:border-stone-800 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-3">
      {/* Brand & Cat Name */}
      <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-start">
        <div 
          onClick={handleCelebration}
          className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-amber-500 to-orange-400 flex items-center justify-center text-white shadow-lg shadow-amber-500/20 cursor-pointer active:scale-95 transition-transform"
        >
          <span className="text-2xl select-none">🐾</span>
        </div>
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-base sm:text-lg font-bold text-stone-900 dark:text-white leading-tight">
              {customization.name || (lang === 'bn' ? 'হাঁটা বিড়াল' : 'Walking Cat')}
            </h1>
            <span className="px-2 py-0.5 rounded-full bg-amber-100 dark:bg-amber-950/50 text-amber-700 dark:text-amber-300 text-[10px] font-bold">
              {lang === 'bn' ? 'সিমুলেটর' : 'Interactive'}
            </span>
          </div>
          <p className="text-xs text-stone-500 dark:text-stone-400">
            {lang === 'bn' ? 'স্মুথ মোশন ও কিউট পোষা বিড়াল' : 'Fluid walking procedural physics'}
          </p>
        </div>
      </div>

      {/* Action Navigation Buttons */}
      <div className="flex items-center gap-2 w-full sm:w-auto justify-end flex-wrap">
        {/* Customize Cat Button */}
        <button
          id="btn-open-customizer"
          onClick={onOpenCustomizer}
          className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 hover:bg-amber-100 dark:hover:bg-amber-900/50 border border-amber-200 dark:border-amber-800 text-xs font-semibold transition-all shadow-sm active:scale-95"
        >
          <Sparkles size={15} className="text-amber-500" />
          <span>{t.customizeCat}</span>
        </button>

        {/* Environment Button */}
        <button
          id="btn-open-environment"
          onClick={onOpenEnvironment}
          className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-900/50 border border-emerald-200 dark:border-emerald-800 text-xs font-semibold transition-all shadow-sm active:scale-95"
        >
          <Trees size={15} className="text-emerald-500" />
          <span>{t.environment.split('&')[0]}</span>
        </button>

        {/* Audio Mute Toggle */}
        <button
          id="btn-toggle-sound"
          onClick={toggleSound}
          title={environment.soundEnabled ? t.soundOn : t.soundOff}
          className={`p-2 rounded-xl border text-xs font-semibold transition-all ${
            environment.soundEnabled
              ? 'bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300 border-stone-200 dark:border-stone-700'
              : 'bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400 border-rose-200 dark:border-rose-800'
          }`}
        >
          {environment.soundEnabled ? <Volume2 size={16} /> : <VolumeX size={16} />}
        </button>

        {/* Bilingual Toggle (বাংলা / EN) */}
        <button
          id="btn-toggle-language"
          onClick={toggleLanguage}
          className="flex items-center gap-1 px-3 py-2 rounded-xl bg-stone-100 dark:bg-stone-800 hover:bg-stone-200 dark:hover:bg-stone-700 text-stone-700 dark:text-stone-300 border border-stone-200 dark:border-stone-700 text-xs font-bold transition-all shadow-sm"
        >
          <Globe size={14} className="text-stone-500" />
          <span>{lang === 'bn' ? 'English' : 'বাংলা'}</span>
        </button>
      </div>
    </header>
  );
};
