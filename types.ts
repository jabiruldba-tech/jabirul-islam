/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type Language = 'bn' | 'en';

export type CatBreed = 'orange_tabby' | 'calico' | 'tuxedo' | 'siamese' | 'black_panther' | 'pure_white' | 'british_grey';

export type CatAccessory = 'none' | 'bell_collar' | 'red_bowtie' | 'wizard_hat' | 'sunglasses' | 'flower_crown' | 'party_hat' | 'warm_scarf';

export type MovementMode = 'free_roam' | 'follow_pointer' | 'laser_chase' | 'yarn_play' | 'manual_control';

export type WalkPace = 'creep' | 'walk' | 'trot' | 'run' | 'sit' | 'sleep';

export type EnvironmentTheme = 'garden' | 'living_room' | 'rooftop' | 'sakura_park';

export type WeatherType = 'clear' | 'rain' | 'sakura_petals' | 'snow' | 'fireflies';

export type TimeOfDay = 'day' | 'sunset' | 'night';

export type CatAction = 'walk' | 'jump' | 'pounce' | 'meow' | 'purr' | 'stretch' | 'sleep' | 'sit' | 'lick_paw' | 'eat' | 'scratched';

export interface CatCustomization {
  name: string;
  breed: CatBreed;
  primaryColor: string;
  secondaryColor: string;
  eyeColor: string;
  accessory: CatAccessory;
  sizeMultiplier: number; // 0.8 to 1.3
}

export interface CatStats {
  stepsCount: number;
  distanceMeters: number;
  happiness: number; // 0-100
  energy: number; // 0-100
  treatsEaten: number;
  meowCount: number;
  pouncesCount: number;
}

export interface InteractiveItem {
  id: string;
  type: 'yarn' | 'fish' | 'milk' | 'laser' | 'butterfly' | 'feather';
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
  active: boolean;
  angle?: number;
  bounceCount?: number;
}

export interface EnvironmentSettings {
  theme: EnvironmentTheme;
  weather: WeatherType;
  timeOfDay: TimeOfDay;
  soundEnabled: boolean;
  backgroundMusic: boolean;
}
