/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback, useRef } from 'react';
import { 
  Language, 
  CatBreed, 
  CatAccessory, 
  MovementMode, 
  WalkPace, 
  EnvironmentSettings, 
  CatCustomization, 
  CatStats, 
  InteractiveItem 
} from './types';
import { getTranslation } from './utils/translations';
import { catAudio } from './utils/audioSynthesizer';
import { CatCanvas } from './components/CatCanvas';
import { Header } from './components/Header';
import { Controls } from './components/Controls';
import { CatCustomizerModal } from './components/CatCustomizerModal';
import { EnvironmentPickerModal } from './components/EnvironmentPickerModal';
import { CatStatsCard } from './components/CatStatsCard';
import { 
  Sparkles, 
  Footprints, 
  Heart, 
  Fish, 
  Smile, 
  HelpCircle, 
  Info,
  Layers,
  Compass,
  Zap,
  MousePointer2
} from 'lucide-react';
import confetti from 'canvas-confetti';

export const App: React.FC = () => {
  const [lang, setLang] = useState<Language>('bn');
  const t = getTranslation(lang);

  // Cat Customization State
  const [customization, setCustomization] = useState<CatCustomization>({
    name: 'টম বিড়াল (Tom)',
    breed: 'orange_tabby',
    primaryColor: '#f97316',
    secondaryColor: '#c2410c',
    eyeColor: '#22c55e',
    accessory: 'bell_collar',
    sizeMultiplier: 1.0,
  });

  // Environment Settings State
  const [environment, setEnvironment] = useState<EnvironmentSettings>({
    theme: 'garden',
    weather: 'clear',
    timeOfDay: 'day',
    soundEnabled: true,
    backgroundMusic: false,
  });

  // Controls & Modes
  const [movementMode, setMovementMode] = useState<MovementMode>('free_roam');
  const [walkPace, setWalkPace] = useState<WalkPace>('walk');

  // Stats
  const [stats, setStats] = useState<CatStats>({
    stepsCount: 0,
    distanceMeters: 0,
    happiness: 85,
    energy: 90,
    treatsEaten: 0,
    meowCount: 0,
    pouncesCount: 0,
  });

  // Interactive items in world (fish, milk, yarn, laser)
  const [interactiveItems, setInteractiveItems] = useState<InteractiveItem[]>([]);
  const [targetPos, setTargetPos] = useState<{ x: number; y: number } | null>(null);

  // Action trigger signal
  const [catActionTrigger, setCatActionTrigger] = useState<{ action: string; timestamp: number } | null>(null);

  // Modal open states
  const [isCustomizerOpen, setIsCustomizerOpen] = useState<boolean>(false);
  const [isEnvironmentOpen, setIsEnvironmentOpen] = useState<boolean>(false);
  const [showHelpBanner, setShowHelpBanner] = useState<boolean>(true);

  // Sync sound engine
  useEffect(() => {
    catAudio.setSoundEnabled(environment.soundEnabled);
  }, [environment.soundEnabled]);

  // Action dispatch helper
  const triggerCatAction = useCallback((action: string) => {
    setCatActionTrigger({ action, timestamp: Date.now() });
  }, []);

  // Drop interactive items onto the canvas floor
  const handleDropItem = useCallback((type: 'fish' | 'milk' | 'yarn') => {
    const newItem: InteractiveItem = {
      id: `${type}-${Date.now()}`,
      type,
      x: 100 + Math.random() * 500,
      y: 0, // canvas will resolve to floor
      vx: 0,
      vy: 0,
      radius: type === 'yarn' ? 14 : 10,
      color: type === 'yarn' ? '#f43f5e' : type === 'fish' ? '#38bdf8' : '#ffffff',
      active: true,
    };

    setInteractiveItems((prev) => [...prev.filter(item => item.type !== type), newItem]);

    if (type === 'fish') {
      catAudio.playBounce();
    } else if (type === 'yarn') {
      catAudio.playBounce();
    }
  }, []);

  const handleRemoveItem = useCallback((id: string) => {
    setInteractiveItems((prev) => prev.filter((item) => item.id !== id));
  }, []);

  // Handle Cat Click (Petting)
  const handleCatClick = useCallback(() => {
    triggerCatAction('pet');
  }, [triggerCatAction]);

  // Keyboard shortcut listener for interactive walking
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't intercept if user is typing in an input
      if (['input', 'textarea'].includes((e.target as HTMLElement)?.tagName?.toLowerCase())) return;

      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        setWalkPace('walk');
        setTargetPos(prev => ({ x: (prev?.x || 300) - 80, y: 0 }));
      } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        setWalkPace('walk');
        setTargetPos(prev => ({ x: (prev?.x || 300) + 80, y: 0 }));
      } else if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W' || e.key === ' ') {
        e.preventDefault();
        triggerCatAction('jump');
      } else if (e.key === 'm' || e.key === 'M') {
        triggerCatAction('meow');
      } else if (e.key === 's' || e.key === 'S') {
        setWalkPace(prev => prev === 'sit' ? 'walk' : 'sit');
      } else if (e.key === 'p' || e.key === 'P') {
        triggerCatAction('pet');
      } else if (e.key === 'f' || e.key === 'F') {
        handleDropItem('fish');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [triggerCatAction, handleDropItem]);

  return (
    <div className="min-h-screen bg-stone-100 dark:bg-stone-950 text-stone-900 dark:text-stone-100 font-sans selection:bg-amber-500 selection:text-white pb-8">
      {/* Decorative ambient background blur */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden opacity-30 dark:opacity-20 z-0">
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-amber-400 rounded-full blur-3xl" />
        <div className="absolute top-1/2 -right-32 w-96 h-96 bg-emerald-400 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-3 sm:px-6 pt-4 sm:pt-6 space-y-4 sm:space-y-6">
        {/* Header Bar */}
        <Header
          lang={lang}
          setLang={setLang}
          environment={environment}
          setEnvironment={setEnvironment}
          onOpenCustomizer={() => setIsCustomizerOpen(true)}
          onOpenEnvironment={() => setIsEnvironmentOpen(true)}
          customization={customization}
        />

        {/* Main Stage Grid: Left Canvas + Right Stats & Quick Badges */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6">
          {/* Main Stage Canvas (Col 8/12 on large screens) */}
          <div className="lg:col-span-8 flex flex-col gap-4">
            {/* Interactive Cat Stage Canvas Container */}
            <div className="w-full h-[440px] sm:h-[500px] lg:h-[540px]">
              <CatCanvas
                customization={customization}
                environment={environment}
                movementMode={movementMode}
                walkPace={walkPace}
                interactiveItems={interactiveItems}
                onRemoveItem={handleRemoveItem}
                onUpdateStats={setStats}
                catActionTrigger={catActionTrigger}
                targetPos={targetPos}
                setTargetPos={setTargetPos}
                onCatClick={handleCatClick}
              />
            </div>

            {/* Controls Bar & Gait Speed Dock */}
            <Controls
              movementMode={movementMode}
              setMovementMode={setMovementMode}
              walkPace={walkPace}
              setWalkPace={setWalkPace}
              lang={lang}
              onTriggerAction={triggerCatAction}
              onDropItem={handleDropItem}
            />
          </div>

          {/* Sidebar (Col 4/12): Cat Wellness Stats & Quick Guide */}
          <div className="lg:col-span-4 space-y-4">
            {/* Cat Stats Card */}
            <CatStatsCard
              stats={stats}
              lang={lang}
              catName={customization.name}
            />

            {/* Quick Interactive Info Card */}
            {showHelpBanner && (
              <div className="bg-white/95 dark:bg-stone-900/95 backdrop-blur-md rounded-3xl p-4 border border-stone-200 dark:border-stone-800 shadow-sm space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs font-bold text-amber-600 dark:text-amber-400">
                    <HelpCircle size={16} />
                    <span>{lang === 'bn' ? 'ব্যবহারবিধি ও টিপস' : 'How to Play'}</span>
                  </div>
                  <button
                    onClick={() => setShowHelpBanner(false)}
                    className="text-[11px] text-stone-400 hover:text-stone-600 dark:hover:text-stone-200"
                  >
                    {lang === 'bn' ? 'লুকান' : 'Dismiss'}
                  </button>
                </div>

                <ul className="text-xs text-stone-600 dark:text-stone-300 space-y-2 leading-relaxed">
                  <li className="flex items-start gap-2">
                    <span className="text-amber-500 font-bold shrink-0">1.</span>
                    <span>{t.hintClickToWalk}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-amber-500 font-bold shrink-0">2.</span>
                    <span>{lang === 'bn' ? 'বিড়ালের গায়ে সরাসরি ক্লিক করলে সে আদর পেয়ে ঘরঘর (Purr) শব্দ করবে।' : 'Click directly on the cat to pet and hear it purr happily.'}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-amber-500 font-bold shrink-0">3.</span>
                    <span>{lang === 'bn' ? 'লেজার পয়েন্টার মোড সিলেক্ট করে মাউস নাড়ালে বিড়ালটি লেজারের পিছু দৌড়াবে!' : 'Select Laser mode and move your mouse to watch the cat sprint after the red dot!'}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-amber-500 font-bold shrink-0">4.</span>
                    <span>{t.keyboardHelp}</span>
                  </li>
                </ul>
              </div>
            )}

            {/* Breed Quick Preview Card */}
            <div className="bg-white/95 dark:bg-stone-900/95 backdrop-blur-md rounded-3xl p-4 border border-stone-200 dark:border-stone-800 shadow-sm space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-stone-900 dark:text-white flex items-center gap-1.5">
                  <Sparkles size={14} className="text-amber-500" />
                  {lang === 'bn' ? 'জনপ্রিয় জাতের তালিকা' : 'Quick Coat Presets'}
                </span>
                <button
                  onClick={() => setIsCustomizerOpen(true)}
                  className="text-xs font-semibold text-amber-600 dark:text-amber-400 hover:underline"
                >
                  {lang === 'bn' ? 'সব দেখুন →' : 'View All →'}
                </button>
              </div>

              <div className="grid grid-cols-2 gap-2">
                {[
                  { breed: 'orange_tabby' as CatBreed, label: lang === 'bn' ? 'কমলা হুলো' : 'Ginger Tabby', emoji: '🐈' },
                  { breed: 'calico' as CatBreed, label: lang === 'bn' ? 'ক্যালিকো' : 'Calico', emoji: '🐱' },
                  { breed: 'tuxedo' as CatBreed, label: lang === 'bn' ? 'টাক্সিডো' : 'Tuxedo', emoji: '🤵' },
                  { breed: 'siamese' as CatBreed, label: lang === 'bn' ? 'শিয়ামি' : 'Siamese', emoji: '💎' },
                ].map((item) => (
                  <button
                    key={item.breed}
                    onClick={() => setCustomization(prev => ({ ...prev, breed: item.breed }))}
                    className={`flex items-center gap-2 p-2.5 rounded-2xl border text-xs font-semibold transition-all ${
                      customization.breed === item.breed
                        ? 'border-amber-500 bg-amber-50 dark:bg-amber-950/30 text-amber-900 dark:text-amber-200'
                        : 'border-stone-200 dark:border-stone-800 hover:border-stone-300 text-stone-700 dark:text-stone-300 bg-stone-50/50 dark:bg-stone-800/20'
                    }`}
                  >
                    <span>{item.emoji}</span>
                    <span className="truncate">{item.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modals */}
      <CatCustomizerModal
        isOpen={isCustomizerOpen}
        onClose={() => setIsCustomizerOpen(false)}
        customization={customization}
        onUpdate={(updated) => setCustomization(prev => ({ ...prev, ...updated }))}
        lang={lang}
      />

      <EnvironmentPickerModal
        isOpen={isEnvironmentOpen}
        onClose={() => setIsEnvironmentOpen(false)}
        environment={environment}
        onUpdate={(updated) => setEnvironment(prev => ({ ...prev, ...updated }))}
        lang={lang}
      />
    </div>
  );
};

export default App;
