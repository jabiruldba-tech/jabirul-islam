import React, { useRef, useEffect, useCallback } from 'react';
import { CatCustomization, EnvironmentSettings, MovementMode, WalkPace, InteractiveItem, CatStats } from '../types';
import { catAudio } from '../utils/audioSynthesizer';

interface CatCanvasProps {
  customization: CatCustomization;
  environment: EnvironmentSettings;
  movementMode: MovementMode;
  walkPace: WalkPace;
  interactiveItems: InteractiveItem[];
  onRemoveItem: (id: string) => void;
  onUpdateStats: (updater: (prev: CatStats) => CatStats) => void;
  catActionTrigger: { action: string; timestamp: number } | null;
  targetPos: { x: number; y: number } | null;
  setTargetPos: (pos: { x: number; y: number } | null) => void;
  onCatClick: () => void;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  alpha: number;
  life: number;
  maxLife: number;
  type: 'heart' | 'sparkle' | 'crumb' | 'paw' | 'leaf' | 'rain' | 'snow' | 'firefly' | 'sakura';
  rotation?: number;
  rotSpeed?: number;
}

export const CatCanvas: React.FC<CatCanvasProps> = ({
  customization,
  environment,
  movementMode,
  walkPace,
  interactiveItems,
  onRemoveItem,
  onUpdateStats,
  catActionTrigger,
  targetPos,
  setTargetPos,
  onCatClick,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  // Cat physics and kinematics state
  const catStateRef = useRef({
    x: 350,
    y: 0, // Ground level computed dynamically
    vx: 0,
    vy: 0,
    groundY: 0,
    facing: 1 as 1 | -1, // 1 = right, -1 = left
    walkCycle: 0,
    isGrounded: true,
    isJumping: false,
    jumpVelocity: 0,
    state: 'idle' as 'idle' | 'walk' | 'trot' | 'run' | 'sit' | 'sleep' | 'stretch' | 'pounce' | 'eat' | 'pet' | 'meow',
    actionTimer: 0,
    tailAngle: 0,
    tailWagPhase: 0,
    tailSegments: [
      { x: 0, y: 0 },
      { x: 0, y: 0 },
      { x: 0, y: 0 },
      { x: 0, y: 0 },
      { x: 0, y: 0 },
    ],
    eyeBlinkTimer: 3 + Math.random() * 4,
    isBlinking: false,
    mouthOpen: 0,
    headTilt: 0,
    earTwitchL: 0,
    earTwitchR: 0,
    lastStepCycle: 0,
    distanceTraveled: 0,
    stepCounter: 0,
    wanderTargetX: 350,
    wanderTimer: 2,
    targetItem: null as InteractiveItem | null,
    purrActive: false,
    breathePhase: 0,
  });

  const particlesRef = useRef<Particle[]>([]);
  const weatherParticlesRef = useRef<Particle[]>([]);
  const butterfliesRef = useRef<{ x: number; y: number; vx: number; vy: number; wingPhase: number; color: string }[]>([]);
  const yarnTrailRef = useRef<{ x: number; y: number }[]>([]);

  // Handle action triggers (meow, jump, stretch, etc.)
  useEffect(() => {
    if (!catActionTrigger) return;
    const cat = catStateRef.current;
    const { action } = catActionTrigger;

    if (action === 'meow') {
      cat.state = 'meow';
      cat.actionTimer = 0.8;
      cat.mouthOpen = 1;
      catAudio.playMeow('happy');
      onUpdateStats((prev) => ({ ...prev, meowCount: prev.meowCount + 1, happiness: Math.min(100, prev.happiness + 2) }));
      
      // Spawn sound notes
      for (let i = 0; i < 3; i++) {
        particlesRef.current.push({
          x: cat.x + cat.facing * 35,
          y: cat.groundY - 55 - i * 10,
          vx: cat.facing * (1 + Math.random() * 2),
          vy: -1.5 - Math.random() * 1.5,
          size: 14 + Math.random() * 6,
          color: '#fbbf24',
          alpha: 1,
          life: 0,
          maxLife: 1.2,
          type: 'sparkle',
        });
      }
    } else if (action === 'jump' && cat.isGrounded) {
      cat.isGrounded = false;
      cat.isJumping = true;
      cat.vy = -12;
      cat.state = 'walk';
      catAudio.playBounce();
      onUpdateStats((prev) => ({ ...prev, pouncesCount: prev.pouncesCount + 1, energy: Math.max(0, prev.energy - 1) }));
    } else if (action === 'stretch') {
      cat.state = 'stretch';
      cat.actionTimer = 1.6;
      catAudio.playMeow('cute');
      onUpdateStats((prev) => ({ ...prev, happiness: Math.min(100, prev.happiness + 3) }));
    } else if (action === 'pet') {
      cat.state = 'pet';
      cat.actionTimer = 2.0;
      catAudio.startPurr();
      catAudio.playMeow('cute');
      cat.purrActive = true;
      onUpdateStats((prev) => ({ ...prev, happiness: Math.min(100, prev.happiness + 5) }));

      // Hearts burst
      for (let i = 0; i < 8; i++) {
        particlesRef.current.push({
          x: cat.x - 20 + Math.random() * 40,
          y: cat.groundY - 40 - Math.random() * 30,
          vx: (Math.random() - 0.5) * 2,
          vy: -1 - Math.random() * 2,
          size: 16 + Math.random() * 10,
          color: '#ec4899',
          alpha: 1,
          life: 0,
          maxLife: 1.5,
          type: 'heart',
        });
      }
    } else if (action === 'purr') {
      catAudio.startPurr();
      cat.purrActive = true;
      setTimeout(() => {
        catAudio.stopPurr();
        cat.purrActive = false;
      }, 3000);
    }
  }, [catActionTrigger, onUpdateStats]);

  // Butterflies initialization
  useEffect(() => {
    butterfliesRef.current = [
      { x: 150, y: 200, vx: 1.2, vy: 0.5, wingPhase: 0, color: '#f43f5e' },
      { x: 600, y: 180, vx: -1.0, vy: -0.3, wingPhase: 2, color: '#38bdf8' },
      { x: 400, y: 220, vx: 0.8, vy: -0.7, wingPhase: 4, color: '#fbbf24' },
    ];
  }, []);

  // Weather particles init/adjust
  useEffect(() => {
    const particles: Particle[] = [];
    const count = environment.weather === 'rain' ? 80 : environment.weather === 'snow' ? 60 : environment.weather === 'sakura_petals' ? 40 : environment.weather === 'fireflies' ? 25 : 0;
    
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * 1200,
        y: Math.random() * 800,
        vx: environment.weather === 'rain' ? (Math.random() - 0.5) * 1 : (Math.random() - 0.5) * 1.5,
        vy: environment.weather === 'rain' ? 12 + Math.random() * 6 : environment.weather === 'snow' ? 1.5 + Math.random() * 1.5 : environment.weather === 'sakura_petals' ? 2 + Math.random() * 2 : (Math.random() - 0.5) * 0.8,
        size: environment.weather === 'rain' ? 2 : environment.weather === 'snow' ? 3 + Math.random() * 3 : environment.weather === 'sakura_petals' ? 6 + Math.random() * 4 : 4 + Math.random() * 3,
        color: environment.weather === 'rain' ? '#93c5fd' : environment.weather === 'snow' ? '#ffffff' : environment.weather === 'sakura_petals' ? '#fbcfe8' : '#fef08a',
        alpha: 0.4 + Math.random() * 0.6,
        life: Math.random() * 10,
        maxLife: 10,
        type: environment.weather === 'rain' ? 'rain' : environment.weather === 'snow' ? 'snow' : environment.weather === 'sakura_petals' ? 'sakura' : 'firefly',
        rotation: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.05,
      });
    }
    weatherParticlesRef.current = particles;
  }, [environment.weather]);

  // Main game animation loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let lastTime = performance.now();

    const handleResize = () => {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * window.devicePixelRatio;
      canvas.height = rect.height * window.devicePixelRatio;
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    const render = (time: number) => {
      const dt = Math.min((time - lastTime) / 1000, 0.1);
      lastTime = time;

      const width = canvas.width / window.devicePixelRatio;
      const height = canvas.height / window.devicePixelRatio;
      const groundY = height * 0.76;
      catStateRef.current.groundY = groundY;

      // 1. UPDATE CAT PHYSICS & BEHAVIOR
      updateCat(dt, width, groundY);

      // 2. UPDATE PARTICLES & ENTITIES
      updateParticles(dt, width, height);

      // 3. DRAW SCENERY & BACKGROUND
      drawBackground(ctx, width, height, groundY);

      // 4. DRAW WEATHER & AMBIENCE
      drawWeather(ctx, width, height);

      // 5. DRAW INTERACTIVE ITEMS (Yarn, Fish, Milk, Laser)
      drawInteractiveItems(ctx);

      // 6. DRAW BUTTERFLIES
      drawButterflies(ctx);

      // 7. DRAW CAT
      drawCat(ctx, catStateRef.current, customization);

      // 8. DRAW FOREGROUND PARTICLES (Hearts, Sparkles, Dust)
      drawParticles(ctx);

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, [customization, environment, movementMode, walkPace, interactiveItems]);

  // Update cat state
  const updateCat = (dt: number, width: number, groundY: number) => {
    const cat = catStateRef.current;
    cat.breathePhase += dt * 3;

    // Action timer countdown
    if (cat.actionTimer > 0) {
      cat.actionTimer -= dt;
      if (cat.actionTimer <= 0) {
        if (cat.state === 'meow' || cat.state === 'pet' || cat.state === 'stretch' || cat.state === 'eat') {
          cat.state = 'idle';
          cat.mouthOpen = 0;
          if (cat.purrActive) {
            catAudio.stopPurr();
            cat.purrActive = false;
          }
        }
      }
    }

    // Eye blinking timer
    cat.eyeBlinkTimer -= dt;
    if (cat.eyeBlinkTimer <= 0) {
      cat.isBlinking = true;
      if (cat.eyeBlinkTimer < -0.15) {
        cat.isBlinking = false;
        cat.eyeBlinkTimer = 2 + Math.random() * 5;
      }
    }

    // Ear twitches
    if (Math.random() < 0.01) {
      cat.earTwitchL = 0.3;
    } else {
      cat.earTwitchL = Math.max(0, cat.earTwitchL - dt * 2);
    }
    if (Math.random() < 0.01) {
      cat.earTwitchR = 0.3;
    } else {
      cat.earTwitchR = Math.max(0, cat.earTwitchR - dt * 2);
    }

    // Jumping gravity
    if (!cat.isGrounded) {
      cat.vy += 28 * dt; // gravity
      cat.y += cat.vy;
      if (cat.y >= 0) {
        cat.y = 0;
        cat.vy = 0;
        cat.isGrounded = true;
        cat.isJumping = false;
        catAudio.playFootstep();
        
        // Landing dust particles
        for (let i = 0; i < 5; i++) {
          particlesRef.current.push({
            x: cat.x - 20 + Math.random() * 40,
            y: groundY - 2,
            vx: (Math.random() - 0.5) * 3,
            vy: -0.5 - Math.random() * 1,
            size: 4 + Math.random() * 3,
            color: '#d6d3d1',
            alpha: 0.8,
            life: 0,
            maxLife: 0.5,
            type: 'paw',
          });
        }
      }
    }

    // Determine target location based on mode
    let targetX = cat.x;
    let targetSpeed = 0;
    let targetPaceMultiplier = 1;

    if (walkPace === 'creep') targetPaceMultiplier = 0.5;
    else if (walkPace === 'walk') targetPaceMultiplier = 1.0;
    else if (walkPace === 'trot') targetPaceMultiplier = 1.6;
    else if (walkPace === 'run') targetPaceMultiplier = 2.4;

    // Check for interactive items on ground (fish, milk, yarn)
    const reachableItem = interactiveItems.find(item => item.active && Math.abs(item.x - cat.x) < 350);

    if (reachableItem && movementMode !== 'manual_control') {
      targetX = reachableItem.x;
      const dist = Math.abs(targetX - cat.x);

      if (dist < 35 && cat.state !== 'eat') {
        // Cat reached the food/toy!
        if (reachableItem.type === 'fish' || reachableItem.type === 'milk') {
          cat.state = 'eat';
          cat.actionTimer = 2.0;
          cat.mouthOpen = 0.8;
          catAudio.playCrunch();
          onRemoveItem(reachableItem.id);
          onUpdateStats(prev => ({
            ...prev,
            treatsEaten: prev.treatsEaten + 1,
            happiness: Math.min(100, prev.happiness + 10),
            energy: Math.min(100, prev.energy + 15),
          }));

          // Food crumbs and heart
          for (let i = 0; i < 6; i++) {
            particlesRef.current.push({
              x: cat.x + cat.facing * 25,
              y: groundY - 15,
              vx: (Math.random() - 0.5) * 3,
              vy: -2 - Math.random() * 2,
              size: 4 + Math.random() * 4,
              color: reachableItem.type === 'fish' ? '#f97316' : '#ffffff',
              alpha: 1,
              life: 0,
              maxLife: 0.8,
              type: 'crumb',
            });
          }
        } else if (reachableItem.type === 'yarn') {
          // Cat bats yarn ball!
          reachableItem.vx = cat.facing * (6 + Math.random() * 5);
          reachableItem.vy = -5 - Math.random() * 3;
          catAudio.playBounce();
          cat.state = 'pounce';
          cat.actionTimer = 0.5;
          onUpdateStats(prev => ({ ...prev, pouncesCount: prev.pouncesCount + 1, happiness: Math.min(100, prev.happiness + 4) }));
        }
      }
    } else if (movementMode === 'follow_pointer' && targetPos) {
      targetX = targetPos.x;
    } else if (movementMode === 'laser_chase' && targetPos) {
      targetX = targetPos.x;
      targetPaceMultiplier = 2.2; // Cat runs excitement for laser
    } else if (movementMode === 'free_roam') {
      cat.wanderTimer -= dt;
      if (cat.wanderTimer <= 0) {
        cat.wanderTimer = 3 + Math.random() * 5;
        cat.wanderTargetX = 80 + Math.random() * (width - 160);
      }
      targetX = cat.wanderTargetX;
    }

    if (walkPace === 'sit') {
      cat.state = 'sit';
      targetSpeed = 0;
    } else if (walkPace === 'sleep') {
      cat.state = 'sleep';
      targetSpeed = 0;
    } else if (cat.actionTimer > 0 && (cat.state === 'eat' || cat.state === 'stretch' || cat.state === 'pet')) {
      targetSpeed = 0;
    } else {
      const dx = targetX - cat.x;
      if (Math.abs(dx) > 15) {
        cat.facing = dx > 0 ? 1 : -1;
        const baseSpeed = 90 * targetPaceMultiplier;
        cat.vx = cat.facing * baseSpeed;
        cat.x += cat.vx * dt;
        cat.x = Math.max(60, Math.min(width - 60, cat.x));

        // Determine walk/trot/run state
        if (targetPaceMultiplier >= 2.0) cat.state = 'run';
        else if (targetPaceMultiplier >= 1.4) cat.state = 'trot';
        else if (targetPaceMultiplier <= 0.6) cat.state = 'walk';
        else cat.state = 'walk';

        // Animate walk cycle
        const cycleSpeed = (baseSpeed / 50) * Math.PI * 2;
        cat.walkCycle += cycleSpeed * dt;

        // Step sound & distance tracking
        const currentStep = Math.floor(cat.walkCycle / Math.PI);
        if (currentStep > cat.lastStepCycle) {
          cat.lastStepCycle = currentStep;
          cat.stepCounter++;
          cat.distanceTraveled += 0.4;
          if (customization.accessory === 'bell_collar') {
            catAudio.playBell();
          } else {
            catAudio.playFootstep();
          }

          onUpdateStats(prev => ({
            ...prev,
            stepsCount: prev.stepsCount + 1,
            distanceMeters: Math.round((prev.distanceMeters + 0.4) * 10) / 10,
          }));

          // Paw print particle
          particlesRef.current.push({
            x: cat.x - cat.facing * 10,
            y: groundY + 4,
            vx: 0,
            vy: 0,
            size: 5,
            color: '#a8a29e',
            alpha: 0.4,
            life: 0,
            maxLife: 2.5,
            type: 'paw',
          });
        }
      } else {
        cat.vx = 0;
        if (cat.state !== 'meow' && cat.state !== 'pet' && cat.state !== 'stretch' && cat.state !== 'eat') {
          cat.state = 'idle';
        }
      }
    }

    // Tail spring physics
    cat.tailWagPhase += dt * (cat.state === 'run' ? 12 : cat.state === 'walk' ? 6 : 2.5);
    const targetTailAngle = cat.state === 'run' ? -0.4 : cat.state === 'sleep' ? 0.8 : Math.sin(cat.tailWagPhase) * 0.35;
    cat.tailAngle += (targetTailAngle - cat.tailAngle) * 0.1;
  };

  // Update particles
  const updateParticles = (dt: number, width: number, height: number) => {
    // Action/effect particles
    particlesRef.current.forEach(p => {
      p.life += dt;
      p.x += p.vx;
      p.y += p.vy;
      p.alpha = Math.max(0, 1 - p.life / p.maxLife);
    });
    particlesRef.current = particlesRef.current.filter(p => p.life < p.maxLife);

    // Weather particles
    weatherParticlesRef.current.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      if (p.rotation !== undefined && p.rotSpeed !== undefined) {
        p.rotation += p.rotSpeed;
      }
      if (p.y > height) {
        p.y = -10;
        p.x = Math.random() * width;
      }
      if (p.x < 0) p.x = width;
      if (p.x > width) p.x = 0;
    });

    // Butterflies flutter
    butterfliesRef.current.forEach(b => {
      b.wingPhase += dt * 15;
      b.x += b.vx + Math.sin(b.wingPhase * 0.5) * 0.8;
      b.y += b.vy + Math.cos(b.wingPhase * 0.5) * 0.6;
      if (b.x < 30 || b.x > width - 30) b.vx *= -1;
      if (b.y < 80 || b.y > height * 0.65) b.vy *= -1;
    });

    // Yarn trail
    const yarn = interactiveItems.find(i => i.type === 'yarn' && i.active);
    if (yarn) {
      yarnTrailRef.current.push({ x: yarn.x, y: yarn.y });
      if (yarnTrailRef.current.length > 30) {
        yarnTrailRef.current.shift();
      }
    }
  };

  // Draw Background Environment
  const drawBackground = (ctx: CanvasRenderingContext2D, width: number, height: number, groundY: number) => {
    const { theme, timeOfDay } = environment;

    // Sky gradient
    const skyGradient = ctx.createLinearGradient(0, 0, 0, groundY);
    if (timeOfDay === 'day') {
      skyGradient.addColorStop(0, '#bae6fd');
      skyGradient.addColorStop(1, '#e0f2fe');
    } else if (timeOfDay === 'sunset') {
      skyGradient.addColorStop(0, '#f97316');
      skyGradient.addColorStop(0.5, '#fb923c');
      skyGradient.addColorStop(1, '#fed7aa');
    } else {
      // Night
      skyGradient.addColorStop(0, '#0f172a');
      skyGradient.addColorStop(0.7, '#1e1b4b');
      skyGradient.addColorStop(1, '#312e81');
    }
    ctx.fillStyle = skyGradient;
    ctx.fillRect(0, 0, width, groundY);

    // Celestial body (Sun or Moon)
    if (timeOfDay === 'day') {
      ctx.fillStyle = '#fef08a';
      ctx.shadowColor = '#facc15';
      ctx.shadowBlur = 30;
      ctx.beginPath();
      ctx.arc(width - 120, 80, 36, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;
    } else if (timeOfDay === 'sunset') {
      ctx.fillStyle = '#ffedd5';
      ctx.shadowColor = '#ea580c';
      ctx.shadowBlur = 40;
      ctx.beginPath();
      ctx.arc(width * 0.4, groundY - 40, 48, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;
    } else {
      // Crescent Moon
      ctx.fillStyle = '#fef9c3';
      ctx.shadowColor = '#fef08a';
      ctx.shadowBlur = 20;
      ctx.beginPath();
      ctx.arc(width - 140, 70, 26, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#0f172a';
      ctx.shadowBlur = 0;
      ctx.beginPath();
      ctx.arc(width - 150, 64, 22, 0, Math.PI * 2);
      ctx.fill();
    }

    // Theme specifics
    if (theme === 'garden') {
      // Distant rolling hills
      ctx.fillStyle = timeOfDay === 'night' ? '#064e3b' : '#86efac';
      ctx.beginPath();
      ctx.ellipse(width * 0.3, groundY, width * 0.5, 120, 0, Math.PI, 0);
      ctx.fill();
      ctx.fillStyle = timeOfDay === 'night' ? '#022c22' : '#4ade80';
      ctx.beginPath();
      ctx.ellipse(width * 0.8, groundY, width * 0.6, 90, 0, Math.PI, 0);
      ctx.fill();

      // Wooden fence
      ctx.fillStyle = timeOfDay === 'night' ? '#334155' : '#d97706';
      for (let x = 20; x < width; x += 45) {
        ctx.fillRect(x, groundY - 55, 12, 55);
        ctx.beginPath();
        ctx.moveTo(x, groundY - 55);
        ctx.lineTo(x + 6, groundY - 65);
        ctx.lineTo(x + 12, groundY - 55);
        ctx.fill();
      }
      ctx.fillRect(0, groundY - 40, width, 8);
      ctx.fillRect(0, groundY - 20, width, 8);

      // Lawn / Floor
      const lawnGrad = ctx.createLinearGradient(0, groundY, 0, height);
      lawnGrad.addColorStop(0, timeOfDay === 'night' ? '#064e3b' : '#22c55e');
      lawnGrad.addColorStop(1, timeOfDay === 'night' ? '#022c22' : '#15803d');
      ctx.fillStyle = lawnGrad;
      ctx.fillRect(0, groundY, width, height - groundY);

      // Grass blades & flowers
      ctx.fillStyle = timeOfDay === 'night' ? '#047857' : '#16a34a';
      for (let x = 10; x < width; x += 18) {
        ctx.beginPath();
        ctx.moveTo(x, groundY);
        ctx.quadraticCurveTo(x - 4, groundY - 12, x - 8, groundY - 18);
        ctx.lineTo(x + 4, groundY);
        ctx.fill();
      }
      // Daisies
      for (let x = 40; x < width; x += 90) {
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(x, groundY + 18, 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#eab308';
        ctx.beginPath();
        ctx.arc(x, groundY + 18, 2.5, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (theme === 'living_room') {
      // Wallpaper with subtle stripes
      ctx.fillStyle = timeOfDay === 'night' ? '#1e293b' : '#fef3c7';
      ctx.fillRect(0, 0, width, groundY);

      // Window in background
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(width * 0.5 - 90, 40, 180, 140);
      ctx.strokeStyle = '#78350f';
      ctx.lineWidth = 6;
      ctx.strokeRect(width * 0.5 - 90, 40, 180, 140);
      ctx.beginPath();
      ctx.moveTo(width * 0.5, 40);
      ctx.lineTo(width * 0.5, 180);
      ctx.moveTo(width * 0.5 - 90, 110);
      ctx.lineTo(width * 0.5 + 90, 110);
      ctx.stroke();

      // Floorboards (Warm parquet wood)
      const woodGrad = ctx.createLinearGradient(0, groundY, 0, height);
      woodGrad.addColorStop(0, '#b45309');
      woodGrad.addColorStop(1, '#78350f');
      ctx.fillStyle = woodGrad;
      ctx.fillRect(0, groundY, width, height - groundY);

      // Wood plank lines
      ctx.strokeStyle = 'rgba(67, 20, 7, 0.4)';
      ctx.lineWidth = 2;
      for (let y = groundY; y < height; y += 22) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Baseboard molding
      ctx.fillStyle = '#451a03';
      ctx.fillRect(0, groundY - 14, width, 14);

      // Cozy Rug
      ctx.fillStyle = '#fda4af';
      ctx.beginPath();
      ctx.ellipse(width * 0.5, groundY + 35, 180, 30, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#f43f5e';
      ctx.lineWidth = 3;
      ctx.stroke();
    } else if (theme === 'rooftop') {
      // City skyline silhouettes
      ctx.fillStyle = '#090d16';
      const buildingWidth = 60;
      for (let x = 0; x < width; x += buildingWidth) {
        const bHeight = 80 + Math.sin(x * 0.05) * 50 + (x % 3) * 30;
        ctx.fillRect(x, groundY - bHeight, buildingWidth - 6, bHeight);
        // Windows
        ctx.fillStyle = Math.random() > 0.3 ? '#fef08a' : '#334155';
        for (let wy = groundY - bHeight + 15; wy < groundY - 20; wy += 20) {
          ctx.fillRect(x + 10, wy, 8, 10);
          ctx.fillRect(x + 26, wy, 8, 10);
        }
        ctx.fillStyle = '#090d16';
      }

      // Rooftop brick floor
      const brickGrad = ctx.createLinearGradient(0, groundY, 0, height);
      brickGrad.addColorStop(0, '#334155');
      brickGrad.addColorStop(1, '#1e293b');
      ctx.fillStyle = brickGrad;
      ctx.fillRect(0, groundY, width, height - groundY);

      // Rooftop ledge
      ctx.fillStyle = '#475569';
      ctx.fillRect(0, groundY - 16, width, 16);
    } else if (theme === 'sakura_park') {
      // Distant pagoda / bridge silhouette
      ctx.fillStyle = timeOfDay === 'night' ? '#1e1b4b' : '#f472b6';
      ctx.beginPath();
      ctx.arc(width * 0.2, groundY, 120, Math.PI, 0);
      ctx.fill();

      // Cherry tree trunk & branches
      ctx.fillStyle = '#3f2e24';
      ctx.beginPath();
      ctx.moveTo(width - 80, groundY);
      ctx.quadraticCurveTo(width - 120, groundY - 140, width - 150, groundY - 220);
      ctx.lineTo(width - 110, groundY - 220);
      ctx.quadraticCurveTo(width - 70, groundY - 120, width - 40, groundY);
      ctx.fill();

      // Fluffy pink blossom foliage
      ctx.fillStyle = 'rgba(244, 114, 182, 0.85)';
      ctx.beginPath();
      ctx.arc(width - 160, groundY - 220, 60, 0, Math.PI * 2);
      ctx.arc(width - 110, groundY - 250, 75, 0, Math.PI * 2);
      ctx.arc(width - 60, groundY - 210, 55, 0, Math.PI * 2);
      ctx.fill();

      // Stone path
      const stoneGrad = ctx.createLinearGradient(0, groundY, 0, height);
      stoneGrad.addColorStop(0, '#a8a29e');
      stoneGrad.addColorStop(1, '#78716c');
      ctx.fillStyle = stoneGrad;
      ctx.fillRect(0, groundY, width, height - groundY);

      // Fallen petals on floor
      ctx.fillStyle = '#fbcfe8';
      for (let x = 20; x < width; x += 35) {
        ctx.beginPath();
        ctx.ellipse(x, groundY + 15 + (x % 20), 6, 3, 0.4, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  };

  // Draw Weather
  const drawWeather = (ctx: CanvasRenderingContext2D, width: number, height: number) => {
    weatherParticlesRef.current.forEach(p => {
      ctx.save();
      ctx.globalAlpha = p.alpha;
      ctx.fillStyle = p.color;

      if (p.type === 'rain') {
        ctx.strokeStyle = p.color;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(p.x + p.vx, p.y + p.vy);
        ctx.stroke();
      } else if (p.type === 'snow') {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      } else if (p.type === 'sakura') {
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation || 0);
        ctx.beginPath();
        ctx.ellipse(0, 0, p.size, p.size * 0.5, 0, 0, Math.PI * 2);
        ctx.fill();
      } else if (p.type === 'firefly') {
        ctx.shadowColor = '#fef08a';
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      }
      ctx.restore();
    });
  };

  // Draw Interactive Items
  const drawInteractiveItems = (ctx: CanvasRenderingContext2D) => {
    // Yarn Trail
    if (yarnTrailRef.current.length > 1) {
      ctx.strokeStyle = '#f43f5e';
      ctx.lineWidth = 3;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(yarnTrailRef.current[0].x, yarnTrailRef.current[0].y);
      for (let i = 1; i < yarnTrailRef.current.length; i++) {
        ctx.lineTo(yarnTrailRef.current[i].x, yarnTrailRef.current[i].y);
      }
      ctx.stroke();
    }

    interactiveItems.forEach(item => {
      if (!item.active) return;
      ctx.save();
      ctx.translate(item.x, item.y);

      if (item.type === 'yarn') {
        // Yarn ball with textured swirls
        ctx.fillStyle = '#f43f5e';
        ctx.beginPath();
        ctx.arc(0, 0, item.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#fda4af';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(0, 0, item.radius * 0.6, 0.4, 2.5);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(0, 0, item.radius * 0.8, 3.2, 5.5);
        ctx.stroke();
      } else if (item.type === 'fish') {
        // Bouncy fish treat
        ctx.fillStyle = '#38bdf8';
        ctx.beginPath();
        ctx.ellipse(0, 0, 18, 9, 0, 0, Math.PI * 2);
        ctx.fill();
        // Tail fin
        ctx.beginPath();
        ctx.moveTo(-16, 0);
        ctx.lineTo(-26, -10);
        ctx.lineTo(-26, 10);
        ctx.closePath();
        ctx.fill();
        // Eye
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(8, -3, 3, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#0f172a';
        ctx.beginPath();
        ctx.arc(9, -3, 1.5, 0, Math.PI * 2);
        ctx.fill();
      } else if (item.type === 'milk') {
        // Milk saucer
        ctx.fillStyle = '#38bdf8';
        ctx.beginPath();
        ctx.ellipse(0, 4, 22, 10, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.ellipse(0, 2, 18, 7, 0, 0, Math.PI * 2);
        ctx.fill();
      } else if (item.type === 'laser') {
        // Glowing laser dot
        ctx.fillStyle = '#ef4444';
        ctx.shadowColor = '#ff0000';
        ctx.shadowBlur = 18;
        ctx.beginPath();
        ctx.arc(0, 0, 6, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(0, 0, 2.5, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
    });
  };

  // Draw Butterflies
  const drawButterflies = (ctx: CanvasRenderingContext2D) => {
    butterfliesRef.current.forEach(b => {
      ctx.save();
      ctx.translate(b.x, b.y);
      const wingScale = Math.sin(b.wingPhase);

      ctx.fillStyle = b.color;
      // Left wing
      ctx.beginPath();
      ctx.ellipse(-8 * Math.abs(wingScale), -4, 9 * Math.abs(wingScale), 7, -0.3, 0, Math.PI * 2);
      ctx.fill();
      // Right wing
      ctx.beginPath();
      ctx.ellipse(8 * Math.abs(wingScale), -4, 9 * Math.abs(wingScale), 7, 0.3, 0, Math.PI * 2);
      ctx.fill();

      // Body
      ctx.fillStyle = '#1e293b';
      ctx.beginPath();
      ctx.ellipse(0, 0, 2.5, 7, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });
  };

  // Draw Procedural Rigged Cat
  const drawCat = (
    ctx: CanvasRenderingContext2D,
    cat: typeof catStateRef.current,
    cust: CatCustomization
  ) => {
    ctx.save();

    const scale = cust.sizeMultiplier || 1.0;
    const posX = cat.x;
    const posY = cat.groundY + cat.y;

    // Ground Shadow
    const shadowStretch = cat.isGrounded ? 1.0 : Math.max(0.3, 1.0 - Math.abs(cat.y) / 100);
    ctx.fillStyle = 'rgba(0, 0, 0, 0.22)';
    ctx.beginPath();
    ctx.ellipse(posX, cat.groundY + 4, 45 * scale * shadowStretch, 12 * scale * shadowStretch, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.translate(posX, posY);
    ctx.scale(cat.facing * scale, scale);

    // Color palettes by breed
    let coatMain = '#f97316'; // Ginger base
    let coatDark = '#c2410c'; // Ginger stripes
    let coatBelly = '#ffedd5'; // Cream belly
    let eyeCol = cust.eyeColor || '#22c55e'; // Green

    if (cust.breed === 'calico') {
      coatMain = '#ffffff';
      coatDark = '#ea580c';
      coatBelly = '#ffffff';
    } else if (cust.breed === 'tuxedo') {
      coatMain = '#09090b';
      coatDark = '#09090b';
      coatBelly = '#ffffff';
    } else if (cust.breed === 'siamese') {
      coatMain = '#e2d9cc';
      coatDark = '#3e2723';
      coatBelly = '#f5ede0';
      eyeCol = '#0284c7'; // Sapphire blue
    } else if (cust.breed === 'black_panther') {
      coatMain = '#09090b';
      coatDark = '#18181b';
      coatBelly = '#09090b';
      eyeCol = '#10b981'; // Emerald
    } else if (cust.breed === 'pure_white') {
      coatMain = '#ffffff';
      coatDark = '#f1f5f9';
      coatBelly = '#ffffff';
      eyeCol = '#38bdf8';
    } else if (cust.breed === 'british_grey') {
      coatMain = '#64748b';
      coatDark = '#475569';
      coatBelly = '#94a3b8';
      eyeCol = '#f59e0b';
    }

    if (cust.primaryColor) coatMain = cust.primaryColor;
    if (cust.secondaryColor) coatDark = cust.secondaryColor;

    // Kinematic phase calculations for 4 legs (Diagonal walk cycle)
    const isMoving = cat.state === 'walk' || cat.state === 'trot' || cat.state === 'run';
    const cycle = cat.walkCycle;

    // Quadruped phase offsets:
    // Back Left (BL): 0
    // Front Left (FL): PI * 0.75
    // Back Right (BR): PI
    // Front Right (FR): PI * 1.75
    const legFL = isMoving ? Math.sin(cycle + Math.PI * 0.75) : 0;
    const legFR = isMoving ? Math.sin(cycle + Math.PI * 1.75) : 0;
    const legBL = isMoving ? Math.sin(cycle) : 0;
    const legBR = isMoving ? Math.sin(cycle + Math.PI) : 0;

    const spineBob = isMoving ? Math.abs(Math.sin(cycle * 2)) * 3 : Math.sin(cat.breathePhase) * 1.5;

    // HELPER: Draw Leg
    const drawLeg = (baseX: number, baseY: number, phaseSin: number, isFar: boolean) => {
      ctx.save();
      const legColor = isFar ? coatDark : coatMain;
      ctx.fillStyle = legColor;
      ctx.strokeStyle = legColor;
      ctx.lineWidth = 10;
      ctx.lineCap = 'round';

      if (cat.state === 'sit' || cat.state === 'sleep') {
        // Tucked sitting legs
        ctx.beginPath();
        ctx.ellipse(baseX, baseY - 6, 12, 8, 0.3, 0, Math.PI * 2);
        ctx.fill();
        // Paw
        ctx.fillStyle = coatBelly;
        ctx.beginPath();
        ctx.ellipse(baseX + 10, baseY - 2, 7, 5, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
        return;
      }

      const hipAngle = phaseSin * 0.45;
      const kneeAngle = Math.max(0, -phaseSin * 0.6);

      const upperLen = 16;
      const lowerLen = 16;

      const kneeX = baseX + Math.sin(hipAngle) * upperLen;
      const kneeY = baseY + Math.cos(hipAngle) * upperLen;

      const pawX = kneeX + Math.sin(hipAngle + kneeAngle) * lowerLen;
      const pawY = kneeY + Math.cos(hipAngle + kneeAngle) * lowerLen;

      // Leg segment
      ctx.beginPath();
      ctx.moveTo(baseX, baseY);
      ctx.lineTo(kneeX, kneeY);
      ctx.lineTo(pawX, pawY);
      ctx.stroke();

      // Paw with cute socks/pads
      ctx.fillStyle = cust.breed === 'tuxedo' || cust.breed === 'calico' ? '#ffffff' : legColor;
      ctx.beginPath();
      ctx.ellipse(pawX + 2, pawY, 7, 4.5, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    };

    // 1. DRAW FAR LEGS (Back Right & Front Right)
    drawLeg(-22, -20 - spineBob, legBR, true);
    drawLeg(18, -22 - spineBob, legFR, true);

    // 2. DRAW TAIL
    ctx.save();
    ctx.strokeStyle = cust.breed === 'siamese' ? '#3e2723' : coatMain;
    ctx.lineWidth = 9;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    const tailRootX = -32;
    const tailRootY = -28 - spineBob;
    const wag = cat.tailAngle;

    ctx.beginPath();
    ctx.moveTo(tailRootX, tailRootY);
    ctx.quadraticCurveTo(
      tailRootX - 25,
      tailRootY - 20 + wag * 25,
      tailRootX - 35,
      tailRootY - 45 - wag * 15
    );
    ctx.stroke();

    // Tail tip color (for Siamese or Calico)
    if (cust.breed === 'calico') {
      ctx.strokeStyle = '#ea580c';
      ctx.beginPath();
      ctx.arc(tailRootX - 35, tailRootY - 45 - wag * 15, 5, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();

    // 3. DRAW TORSO / BODY
    ctx.save();
    ctx.fillStyle = coatMain;
    const bodyY = -26 - spineBob;

    // Body shape (smooth curved torso)
    ctx.beginPath();
    ctx.ellipse(0, bodyY, 34, 20, 0.05, 0, Math.PI * 2);
    ctx.fill();

    // Belly fluff (cream / white undercoat)
    ctx.fillStyle = coatBelly;
    ctx.beginPath();
    ctx.ellipse(2, bodyY + 6, 26, 12, 0.05, 0, Math.PI * 2);
    ctx.fill();

    // Tabby Stripes / Calico Patches on Body
    if (cust.breed === 'orange_tabby') {
      ctx.strokeStyle = coatDark;
      ctx.lineWidth = 3.5;
      ctx.lineCap = 'round';
      // Stripe 1
      ctx.beginPath();
      ctx.moveTo(-18, bodyY - 18);
      ctx.quadraticCurveTo(-15, bodyY - 5, -12, bodyY);
      ctx.stroke();
      // Stripe 2
      ctx.beginPath();
      ctx.moveTo(-5, bodyY - 20);
      ctx.quadraticCurveTo(-2, bodyY - 5, 0, bodyY);
      ctx.stroke();
      // Stripe 3
      ctx.beginPath();
      ctx.moveTo(10, bodyY - 18);
      ctx.quadraticCurveTo(12, bodyY - 5, 14, bodyY);
      ctx.stroke();
    } else if (cust.breed === 'calico') {
      // Orange & Black Calico spots
      ctx.fillStyle = '#ea580c';
      ctx.beginPath();
      ctx.ellipse(-14, bodyY - 8, 12, 8, 0.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#1e293b';
      ctx.beginPath();
      ctx.ellipse(12, bodyY - 6, 10, 7, -0.2, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // 4. DRAW NEAR LEGS (Back Left & Front Left)
    drawLeg(-18, -20 - spineBob, legBL, false);
    drawLeg(22, -22 - spineBob, legFL, false);

    // 5. DRAW HEAD & FACE
    ctx.save();
    const headX = 28;
    const headY = -42 - spineBob;
    const tilt = cat.headTilt + (cat.state === 'meow' ? -0.15 : 0);

    ctx.translate(headX, headY);
    ctx.rotate(tilt);

    // EARS
    const drawEar = (earX: number, earY: number, twitch: number, isInner: boolean) => {
      ctx.save();
      ctx.fillStyle = isInner ? '#fbcfe8' : cust.breed === 'siamese' ? '#3e2723' : coatMain;
      ctx.beginPath();
      ctx.moveTo(earX - 7, earY);
      ctx.lineTo(earX - 2, earY - 18 - twitch * 10);
      ctx.lineTo(earX + 10, earY - 2);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };

    // Left Ear (Outer + Inner)
    drawEar(-10, -10, cat.earTwitchL, false);
    drawEar(-9, -10, cat.earTwitchL, true);

    // Right Ear (Outer + Inner)
    drawEar(6, -12, cat.earTwitchR, false);
    drawEar(7, -12, cat.earTwitchR, true);

    // Head Base Circle
    ctx.fillStyle = coatMain;
    ctx.beginPath();
    ctx.arc(0, 0, 20, 0, Math.PI * 2);
    ctx.fill();

    // Siamese Face Mask / Tuxedo Snout / Tabby Forehead M
    if (cust.breed === 'siamese') {
      ctx.fillStyle = '#3e2723';
      ctx.beginPath();
      ctx.ellipse(6, 4, 12, 10, 0, 0, Math.PI * 2);
      ctx.fill();
    } else if (cust.breed === 'tuxedo') {
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.ellipse(8, 6, 9, 8, 0, 0, Math.PI * 2);
      ctx.fill();
    } else if (cust.breed === 'orange_tabby') {
      // "M" marking on forehead
      ctx.strokeStyle = coatDark;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-4, -12);
      ctx.lineTo(0, -7);
      ctx.lineTo(4, -12);
      ctx.lineTo(8, -7);
      ctx.stroke();
    }

    // EYES
    const drawEye = (ex: number, ey: number) => {
      ctx.save();
      if (cat.isBlinking || cat.state === 'sleep') {
        // Closed happy curved eye line
        ctx.strokeStyle = '#1e293b';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(ex, ey + 1, 4.5, 0.2, Math.PI - 0.2);
        ctx.stroke();
      } else {
        // Almond Eye
        ctx.fillStyle = eyeCol;
        ctx.beginPath();
        ctx.ellipse(ex, ey, 5.5, 6.5, 0.1, 0, Math.PI * 2);
        ctx.fill();

        // Pupil (Vertical slit or round circle)
        ctx.fillStyle = '#0f172a';
        ctx.beginPath();
        ctx.ellipse(ex + 1, ey, 2, 5, 0, 0, Math.PI * 2);
        ctx.fill();

        // Eye shine sparkle
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(ex - 1.5, ey - 2, 1.8, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    };

    drawEye(2, -3);
    drawEye(13, -3);

    // Cute Pink Snout / Nose
    ctx.fillStyle = '#f472b6';
    ctx.beginPath();
    ctx.moveTo(8, 4);
    ctx.lineTo(13, 4);
    ctx.lineTo(10.5, 7.5);
    ctx.closePath();
    ctx.fill();

    // Mouth / Meow animation
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 1.8;
    if (cat.mouthOpen > 0.2) {
      ctx.fillStyle = '#f43f5e';
      ctx.beginPath();
      ctx.ellipse(10.5, 10, 4 * cat.mouthOpen, 5 * cat.mouthOpen, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.arc(8, 8, 3, 0.1, Math.PI - 0.1);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(13, 8, 3, 0.1, Math.PI - 0.1);
      ctx.stroke();
    }

    // Whiskers
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
    ctx.lineWidth = 1.4;
    // Right whiskers
    ctx.beginPath();
    ctx.moveTo(14, 5);
    ctx.lineTo(28, 2);
    ctx.moveTo(14, 7);
    ctx.lineTo(29, 8);
    ctx.moveTo(14, 9);
    ctx.lineTo(27, 14);
    // Left whiskers
    ctx.moveTo(4, 5);
    ctx.lineTo(-8, 3);
    ctx.moveTo(4, 7);
    ctx.lineTo(-9, 8);
    ctx.stroke();

    // 6. ACCESSORIES OUTFITS
    if (cust.accessory === 'bell_collar') {
      // Red Collar Strap
      ctx.strokeStyle = '#dc2626';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.arc(0, 16, 12, 0.4, Math.PI - 0.4);
      ctx.stroke();
      // Golden Bell
      ctx.fillStyle = '#eab308';
      ctx.shadowColor = '#ca8a04';
      ctx.shadowBlur = 4;
      ctx.beginPath();
      ctx.arc(5, 22, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;
    } else if (cust.accessory === 'red_bowtie') {
      ctx.fillStyle = '#ef4444';
      ctx.beginPath();
      ctx.moveTo(4, 18);
      ctx.lineTo(-4, 14);
      ctx.lineTo(-4, 22);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(4, 18);
      ctx.lineTo(12, 14);
      ctx.lineTo(12, 22);
      ctx.closePath();
      ctx.fill();
      // Center knot
      ctx.fillStyle = '#991b1b';
      ctx.beginPath();
      ctx.arc(4, 18, 3, 0, Math.PI * 2);
      ctx.fill();
    } else if (cust.accessory === 'wizard_hat') {
      ctx.fillStyle = '#6b21a8';
      ctx.beginPath();
      ctx.ellipse(0, -18, 16, 5, 0, 0, Math.PI * 2);
      ctx.fill();
      // Cone
      ctx.beginPath();
      ctx.moveTo(-12, -18);
      ctx.lineTo(10, -48);
      ctx.lineTo(12, -18);
      ctx.closePath();
      ctx.fill();
      // Golden star buckle
      ctx.fillStyle = '#facc15';
      ctx.fillRect(-10, -22, 20, 4);
    } else if (cust.accessory === 'sunglasses') {
      ctx.fillStyle = '#0f172a';
      ctx.beginPath();
      ctx.ellipse(3, -2, 7, 5, 0.1, 0, Math.PI * 2);
      ctx.ellipse(14, -2, 7, 5, 0.1, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#e2e8f0';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(10, -2);
      ctx.lineTo(7, -2);
      ctx.stroke();
    } else if (cust.accessory === 'flower_crown') {
      // Crown of tiny blossoms
      const flowers = [-10, -4, 2, 8, 14];
      flowers.forEach(fx => {
        ctx.fillStyle = '#f472b6';
        ctx.beginPath();
        ctx.arc(fx, -14, 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#fef08a';
        ctx.beginPath();
        ctx.arc(fx, -14, 1.8, 0, Math.PI * 2);
        ctx.fill();
      });
    } else if (cust.accessory === 'party_hat') {
      ctx.fillStyle = '#3b82f6';
      ctx.beginPath();
      ctx.moveTo(-8, -16);
      ctx.lineTo(0, -42);
      ctx.lineTo(8, -16);
      ctx.closePath();
      ctx.fill();
      // Pompom
      ctx.fillStyle = '#f43f5e';
      ctx.beginPath();
      ctx.arc(0, -44, 4, 0, Math.PI * 2);
      ctx.fill();
    } else if (cust.accessory === 'warm_scarf') {
      ctx.fillStyle = '#b91c1c';
      ctx.beginPath();
      ctx.ellipse(0, 16, 18, 8, 0.1, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillRect(-4, 16, 8, 16);
    }

    ctx.restore(); // end head
    ctx.restore(); // end cat transform
  };

  // Draw Foreground Particles (Hearts, Sparkles, Dust)
  const drawParticles = (ctx: CanvasRenderingContext2D) => {
    particlesRef.current.forEach(p => {
      ctx.save();
      ctx.globalAlpha = p.alpha;
      ctx.fillStyle = p.color;

      if (p.type === 'heart') {
        ctx.translate(p.x, p.y);
        const s = p.size * 0.08;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.bezierCurveTo(-5 * s, -12 * s, -16 * s, -4 * s, 0, 10 * s);
        ctx.bezierCurveTo(16 * s, -4 * s, 5 * s, -12 * s, 0, 0);
        ctx.fill();
      } else if (p.type === 'sparkle') {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * 0.4, 0, Math.PI * 2);
        ctx.fill();
      } else if (p.type === 'crumb' || p.type === 'paw') {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    });
  };

  // Handle User Interactions (Clicks/Taps on Canvas)
  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const clickY = e.clientY - rect.top;

    const cat = catStateRef.current;
    const catScreenX = cat.x;
    const catScreenY = cat.groundY + cat.y;

    // Check if clicked directly on the cat (Petting interaction)
    const distToCat = Math.hypot(clickX - catScreenX, clickY - catScreenY);
    if (distToCat < 60) {
      onCatClick();
      return;
    }

    // Set walking target position
    setTargetPos({ x: clickX, y: clickY });
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (movementMode === 'laser_chase' || movementMode === 'follow_pointer') {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      const posX = e.clientX - rect.left;
      const posY = e.clientY - rect.top;
      setTargetPos({ x: posX, y: posY });
    }
  };

  return (
    <div className="relative w-full h-full min-h-[420px] rounded-3xl overflow-hidden shadow-2xl border-4 border-stone-800/10 dark:border-stone-100/10 select-none bg-stone-900">
      <canvas
        ref={canvasRef}
        onClick={handleCanvasClick}
        onPointerMove={handlePointerMove}
        className="w-full h-full block cursor-pointer touch-none"
      />
    </div>
  );
};
