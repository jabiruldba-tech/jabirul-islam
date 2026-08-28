import React from 'react';
import { CatCustomization, CatBreed, CatAccessory, Language } from '../types';
import { getTranslation } from '../utils/translations';
import { X, Sparkles, Wand2, Check } from 'lucide-react';

interface CatCustomizerModalProps {
  isOpen: boolean;
  onClose: () => void;
  customization: CatCustomization;
  onUpdate: (updated: Partial<CatCustomization>) => void;
  lang: Language;
}

export const CatCustomizerModal: React.FC<CatCustomizerModalProps> = ({
  isOpen,
  onClose,
  customization,
  onUpdate,
  lang,
}) => {
  if (!isOpen) return null;
  const t = getTranslation(lang);

  const breeds: { id: CatBreed; label: string; previewColor: string; accentColor: string }[] = [
    { id: 'orange_tabby', label: t.breeds.orange_tabby, previewColor: '#f97316', accentColor: '#c2410c' },
    { id: 'calico', label: t.breeds.calico, previewColor: '#ffffff', accentColor: '#ea580c' },
    { id: 'tuxedo', label: t.breeds.tuxedo, previewColor: '#09090b', accentColor: '#ffffff' },
    { id: 'siamese', label: t.breeds.siamese, previewColor: '#e2d9cc', accentColor: '#3e2723' },
    { id: 'black_panther', label: t.breeds.black_panther, previewColor: '#09090b', accentColor: '#10b981' },
    { id: 'pure_white', label: t.breeds.pure_white, previewColor: '#ffffff', accentColor: '#38bdf8' },
    { id: 'british_grey', label: t.breeds.british_grey, previewColor: '#64748b', accentColor: '#f59e0b' },
  ];

  const accessories: { id: CatAccessory; label: string; emoji: string }[] = [
    { id: 'none', label: t.accessories.none, emoji: '🐾' },
    { id: 'bell_collar', label: t.accessories.bell_collar, emoji: '🔔' },
    { id: 'red_bowtie', label: t.accessories.red_bowtie, emoji: '🎀' },
    { id: 'wizard_hat', label: t.accessories.wizard_hat, emoji: '🧙‍♂️' },
    { id: 'sunglasses', label: t.accessories.sunglasses, emoji: '🕶️' },
    { id: 'flower_crown', label: t.accessories.flower_crown, emoji: '🌸' },
    { id: 'party_hat', label: t.accessories.party_hat, emoji: '🥳' },
    { id: 'warm_scarf', label: t.accessories.warm_scarf, emoji: '🧣' },
  ];

  const eyeColors = [
    { label: 'Emerald Green', color: '#22c55e' },
    { label: 'Sapphire Blue', color: '#0284c7' },
    { label: 'Amber Gold', color: '#f59e0b' },
    { label: 'Amethyst Violet', color: '#a855f7' },
    { label: 'Ruby Copper', color: '#e11d48' },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white dark:bg-stone-900 w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-3xl shadow-2xl border border-stone-200 dark:border-stone-800 animate-in zoom-in-95 duration-200 flex flex-col">
        {/* Header */}
        <div className="p-5 border-b border-stone-100 dark:border-stone-800 flex items-center justify-between sticky top-0 bg-white/95 dark:bg-stone-900/95 backdrop-blur-md z-10">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-amber-100 dark:bg-amber-950/50 flex items-center justify-center text-amber-600 dark:text-amber-400">
              <Sparkles size={20} />
            </div>
            <div>
              <h2 className="text-lg font-bold text-stone-900 dark:text-white">{t.customizeCat}</h2>
              <p className="text-xs text-stone-500 dark:text-stone-400">{lang === 'bn' ? 'জাত, রঙ, পোশাক ও স্টাইল নির্বাচন করো' : 'Choose breed, coat pattern, and cute outfits'}</p>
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
          {/* 1. Name Tag */}
          <div>
            <label className="block text-xs font-semibold text-stone-600 dark:text-stone-300 uppercase tracking-wider mb-2">
              {t.catName}
            </label>
            <input
              type="text"
              value={customization.name}
              onChange={(e) => onUpdate({ name: e.target.value })}
              placeholder="e.g. পুসি / Tom / Mochi"
              className="w-full px-4 py-2.5 rounded-2xl border border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-stone-800/60 text-stone-900 dark:text-white font-medium focus:ring-2 focus:ring-amber-500 focus:outline-none text-sm transition-all"
            />
          </div>

          {/* 2. Breed Selection */}
          <div>
            <label className="block text-xs font-semibold text-stone-600 dark:text-stone-300 uppercase tracking-wider mb-3">
              {t.catBreed}
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {breeds.map((b) => {
                const isSelected = customization.breed === b.id;
                return (
                  <button
                    key={b.id}
                    onClick={() => onUpdate({ breed: b.id })}
                    className={`flex items-center gap-3 p-3 rounded-2xl border text-left transition-all ${
                      isSelected
                        ? 'border-amber-500 bg-amber-50/50 dark:bg-amber-950/20 ring-2 ring-amber-500/30'
                        : 'border-stone-200 dark:border-stone-800 hover:border-stone-300 dark:hover:border-stone-700 bg-stone-50/50 dark:bg-stone-800/30'
                    }`}
                  >
                    <div
                      className="w-8 h-8 rounded-full border-2 border-stone-300 dark:border-stone-600 shadow-inner flex items-center justify-center shrink-0"
                      style={{ backgroundColor: b.previewColor }}
                    >
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: b.accentColor }} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-bold text-stone-900 dark:text-white truncate">{b.label}</p>
                    </div>
                    {isSelected && <Check size={16} className="text-amber-500 shrink-0" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3. Accessories / Outfits */}
          <div>
            <label className="block text-xs font-semibold text-stone-600 dark:text-stone-300 uppercase tracking-wider mb-3">
              {t.accessoryLabel}
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {accessories.map((a) => {
                const isSelected = customization.accessory === a.id;
                return (
                  <button
                    key={a.id}
                    onClick={() => onUpdate({ accessory: a.id })}
                    className={`flex flex-col items-center justify-center p-3 rounded-2xl border text-center transition-all ${
                      isSelected
                        ? 'border-amber-500 bg-amber-50/50 dark:bg-amber-950/20 ring-2 ring-amber-500/30'
                        : 'border-stone-200 dark:border-stone-800 hover:border-stone-300 dark:hover:border-stone-700 bg-stone-50/50 dark:bg-stone-800/30'
                    }`}
                  >
                    <span className="text-2xl mb-1">{a.emoji}</span>
                    <span className="text-xs font-semibold text-stone-800 dark:text-stone-200 line-clamp-1">
                      {a.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 4. Eye Color */}
          <div>
            <label className="block text-xs font-semibold text-stone-600 dark:text-stone-300 uppercase tracking-wider mb-3">
              {t.eyeColor}
            </label>
            <div className="flex items-center gap-3">
              {eyeColors.map((ec) => {
                const isSelected = customization.eyeColor === ec.color;
                return (
                  <button
                    key={ec.color}
                    onClick={() => onUpdate({ eyeColor: ec.color })}
                    title={ec.label}
                    className={`w-9 h-9 rounded-full transition-transform flex items-center justify-center ${
                      isSelected ? 'scale-110 ring-4 ring-amber-500/40 ring-offset-2 dark:ring-offset-stone-900' : 'hover:scale-105'
                    }`}
                    style={{ backgroundColor: ec.color }}
                  >
                    {isSelected && <Check size={14} className="text-white drop-shadow" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 5. Cat Scale / Size */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-xs font-semibold text-stone-600 dark:text-stone-300 uppercase tracking-wider">
                {t.catSize}
              </label>
              <span className="text-xs text-stone-500 font-mono">
                {Math.round((customization.sizeMultiplier || 1.0) * 100)}%
              </span>
            </div>
            <input
              type="range"
              min="0.75"
              max="1.35"
              step="0.05"
              value={customization.sizeMultiplier || 1.0}
              onChange={(e) => onUpdate({ sizeMultiplier: parseFloat(e.target.value) })}
              className="w-full accent-amber-500 cursor-pointer"
            />
          </div>
        </div>

        {/* Footer */}
        <div className="p-5 border-t border-stone-100 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-800/30 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-sm shadow-lg shadow-amber-500/20 transition-all"
          >
            {lang === 'bn' ? 'ঠিক আছে / সংরক্ষণ' : 'Done & Apply'}
          </button>
        </div>
      </div>
    </div>
  );
};
