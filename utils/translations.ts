/**
 * Bilingual Bengali (বাংলা) & English dictionary for the Walking Cat application
 */

import { Language } from '../types';

export const translations = {
  bn: {
    appTitle: 'হাঁটা বিড়াল - Walking Cat',
    appSubtitle: 'ইন্টারেক্টিভ কিউট বিড়ালের হাঁটার সিমুলেটর',
    
    // Status & Stats
    statusWalking: 'বিড়ালটি হাঁটছে...',
    statusTrotting: 'বিড়ালটি দ্রুত হাঁটছে!',
    statusRunning: 'বিড়ালটি দৌড়াচ্ছে!',
    statusCreeping: 'বিড়ালটি গুটি গুটি পায়ে এগোচ্ছে...',
    statusSitting: 'বিড়ালটি বসে আছে',
    statusSleeping: 'বিড়ালটি মিষ্টি ঘুমে বিভোর 💤',
    statusPouncing: 'বিড়ালটি শিকারের ওপর ঝাঁপ দিল!',
    statusEating: 'বিড়ালটি মজা করে খাচ্ছে! 🐟',
    statusPetting: 'বিড়ালটি আদর পেয়ে ঘরঘর (Purr) করছে ❤️',
    statusMeowing: 'বিড়ালটি ডাকছে: মিউ! 🐾',
    
    // Controls & Modes
    modeFreeRoam: 'স্বাধীন ঘোরাঘুরি',
    modeFollowPointer: 'কার্সার অনুসরণ',
    modeLaserChase: 'লেজার পয়েন্টার খেলনা',
    modeYarnPlay: 'সুতার বল / খেলনা',
    modeManualControl: 'ম্যানুয়াল কন্ট্রোল (কীবোর্ড/বাটন)',
    
    // Speeds
    paceCreep: 'মৃদু হাঁটা (Creep)',
    paceWalk: 'স্বাভাবিক হাঁটা (Walk)',
    paceTrot: 'দ্রুত পদচারণা (Trot)',
    paceRun: 'ছুটোছুটি / দৌড় (Run)',
    paceSit: 'বসে বিশ্রাম (Sit)',
    paceSleep: 'ঘুম (Sleep)',

    // Actions
    actionMeow: 'মিউ ডাক (Meow)',
    actionJump: 'লাফ দেওয়া (Jump)',
    actionStretch: 'আড়মোড়া ভাঙা',
    actionPet: 'আদর করো (Pet)',
    actionFeedFish: 'মাছ খাওয়াও 🐟',
    actionFeedMilk: 'দুধ দাও 🥛',
    actionDropYarn: 'সুতার বল ফেলো 🧶',
    actionSpawnButterfly: 'প্রজাপতি ওড়াও 🦋',
    actionLaser: 'লেজার লাইট মারো 🔴',

    // Stats
    steps: 'মোট পদক্ষেপ',
    distance: 'দূরত্ব',
    meters: 'মিটার',
    happiness: 'আনন্দের মাত্রা',
    energy: 'শক্তি',
    treatsEaten: 'খাওয়া খাবার',
    meows: 'মিউ ডাকের সংখ্যা',

    // Customization
    customizeCat: 'বিড়াল সাজাও',
    catName: 'বিড়ালের নাম',
    catBreed: 'বিড়ালের জাত / রঙ',
    breeds: {
      orange_tabby: 'কমলা বাঘের মতো হুলো (Ginger Tabby)',
      calico: 'ক্যালিকো তিনরঙা বিড়াল (Calico)',
      tuxedo: 'টাক্সিডো সাদা-কালো (Tuxedo)',
      siamese: 'শিয়ামি বিড়াল (Siamese)',
      black_panther: 'কালো বিড়াল (Black Panther)',
      pure_white: 'দুধসাদা লোমশ বিড়াল (Pure White)',
      british_grey: 'ধূসর বিড়াল (British Grey)',
    },
    accessories: {
      none: 'কোনোটি নয়',
      bell_collar: 'ঘণ্টির কলার 🔔',
      red_bowtie: 'লাল বোটাই 🎀',
      wizard_hat: 'যাদুকরের টুপি 🧙‍♂️',
      sunglasses: 'স্টাইলিশ রোদচশমা 🕶️',
      flower_crown: 'ফুলের মুকুট 🌸',
      party_hat: 'জন্মদিনের টুপি 🥳',
      warm_scarf: 'উলের মাফলার 🧣',
    },
    accessoryLabel: 'পোশাক ও গহনা',
    eyeColor: 'চোখের রঙ',
    catSize: 'বিড়ালের আকার',

    // Environment
    environment: 'পরিবেশ ও দৃশ্যপট',
    envLivingRoom: 'আরামদায়ক বসার ঘর 🛋️',
    envGarden: 'সবুজ ফুলের বাগান 🌷',
    envRooftop: 'ছাদের ওপর রাতের আকাশ 🌙',
    envSakuraPark: 'চেরি ব্লসম পার্ক 🌸',
    timeOfDay: 'দিনের সময়',
    timeDay: 'উজ্জ্বল দিন ☀️',
    timeSunset: 'গোধূলি বিকেল 🌅',
    timeNight: 'চাঁদনি রাত 🌌',
    weather: 'আবহাওয়া',
    weatherClear: 'পরিষ্কার 🌤️',
    weatherRain: 'বৃষ্টি 🌧️',
    weatherSakura: 'ফুলের পাপড়ি ঝরা 🌸',
    weatherSnow: 'তুষারপাত ❄️',
    weatherFireflies: 'জোনাকি পোকা ✨',

    // Audio & Tools
    sound: 'সাউন্ড ও ডাক',
    soundOn: 'শব্দ চালু',
    soundOff: 'শব্দ বন্ধ',
    takeSnapshot: 'ছবি তোলো / সেভ করো',
    snapshotSaved: 'বিড়ালের ছবি সফলভাবে সেভ হয়েছে!',
    keyboardHelp: 'কীবোর্ড নির্দেশিকা: বাম (←) / ডান (→) হাঁটতে, ওপর (↑) লাফাতে, Space চাপলে ডাকবে, S চাপলে বসবে।',
    hintClickToWalk: 'স্ক্রিনে যেকোনো জায়গায় ক্লিক বা স্পর্শ করলে বিড়ালটি হেঁটে আসবে!',
  },
  en: {
    appTitle: 'Walking Cat - হাঁটা বিড়াল',
    appSubtitle: 'Interactive Cute Walking Cat Simulator',
    
    // Status & Stats
    statusWalking: 'Cat is walking along...',
    statusTrotting: 'Cat is trotting briskly!',
    statusRunning: 'Cat is zooming / sprinting!',
    statusCreeping: 'Cat is sneaking quietly...',
    statusSitting: 'Cat is sitting comfortably.',
    statusSleeping: 'Cat is taking a sweet nap 💤',
    statusPouncing: 'Cat pounced on target!',
    statusEating: 'Cat is munching a delicious treat! 🐟',
    statusPetting: 'Cat loves the petting and is purring ❤️',
    statusMeowing: 'Cat says: Meow! 🐾',
    
    // Controls & Modes
    modeFreeRoam: 'Free Roam',
    modeFollowPointer: 'Follow Pointer',
    modeLaserChase: 'Laser Pointer Chase',
    modeYarnPlay: 'Yarn Ball / Toys',
    modeManualControl: 'Manual Keys / Buttons',
    
    // Speeds
    paceCreep: 'Creep / Sneak',
    paceWalk: 'Normal Walk',
    paceTrot: 'Brisk Trot',
    paceRun: 'Sprint / Run',
    paceSit: 'Sit & Rest',
    paceSleep: 'Sleep Nap',

    // Actions
    actionMeow: 'Meow Voice',
    actionJump: 'Jump',
    actionStretch: 'Stretch',
    actionPet: 'Pet Cat',
    actionFeedFish: 'Feed Fish 🐟',
    actionFeedMilk: 'Serve Milk 🥛',
    actionDropYarn: 'Drop Yarn 🧶',
    actionSpawnButterfly: 'Flutter Butterfly 🦋',
    actionLaser: 'Laser Dot 🔴',

    // Stats
    steps: 'Total Steps',
    distance: 'Distance',
    meters: 'm',
    happiness: 'Happiness',
    energy: 'Energy',
    treatsEaten: 'Treats Eaten',
    meows: 'Meow Calls',

    // Customization
    customizeCat: 'Customize Cat',
    catName: 'Cat Name',
    catBreed: 'Breed / Coat Pattern',
    breeds: {
      orange_tabby: 'Ginger Tabby',
      calico: 'Calico Tricolor',
      tuxedo: 'Tuxedo Black & White',
      siamese: 'Siamese Pointed',
      black_panther: 'Black Panther Void',
      pure_white: 'Pure White Fluff',
      british_grey: 'British Shorthair Grey',
    },
    accessories: {
      none: 'None',
      bell_collar: 'Golden Bell Collar 🔔',
      red_bowtie: 'Red Bowtie 🎀',
      wizard_hat: 'Wizard Hat 🧙‍♂️',
      sunglasses: 'Cool Sunglasses 🕶️',
      flower_crown: 'Flower Crown 🌸',
      party_hat: 'Party Hat 🥳',
      warm_scarf: 'Winter Wool Scarf 🧣',
    },
    accessoryLabel: 'Accessories & Outfits',
    eyeColor: 'Eye Color',
    catSize: 'Cat Scale',

    // Environment
    environment: 'Environment & Scene',
    envLivingRoom: 'Cozy Living Room 🛋️',
    envGarden: 'Sunny Meadow Garden 🌷',
    envRooftop: 'City Twilight Rooftop 🌙',
    envSakuraPark: 'Sakura Blossom Park 🌸',
    timeOfDay: 'Time of Day',
    timeDay: 'Bright Daylight ☀️',
    timeSunset: 'Golden Sunset 🌅',
    timeNight: 'Starry Night 🌌',
    weather: 'Atmosphere / Weather',
    weatherClear: 'Clear Sky 🌤️',
    weatherRain: 'Gentle Rain 🌧️',
    weatherSakura: 'Falling Petals 🌸',
    weatherSnow: 'Gentle Snowfall ❄️',
    weatherFireflies: 'Glowing Fireflies ✨',

    // Audio & Tools
    sound: 'Sound & Meows',
    soundOn: 'Sound ON',
    soundOff: 'Sound OFF',
    takeSnapshot: 'Snapshot Photo',
    snapshotSaved: 'Cat snapshot saved successfully!',
    keyboardHelp: 'Keyboard: Arrow Left (←) / Right (→) to walk, Up (↑) to jump, Space for meow, S to sit.',
    hintClickToWalk: 'Click or tap anywhere on the screen to make the cat walk towards that spot!',
  }
};

export const getTranslation = (lang: Language) => translations[lang];
