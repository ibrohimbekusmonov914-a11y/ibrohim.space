
      import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  Atom,
  Code2,
  Gamepad2,
  Trophy,
  User,
  Volume2,
  VolumeX,
  Flame,
  Sparkles,
  CheckCircle2,
  Circle,
  Play,
  RotateCcw,
  Shield,
  Cpu,
  Terminal,
  Zap,
  Award,
  ChevronRight,
  Star,
  Activity,
  Sliders,
  Compass,
  Layers,
  Radio,
  Cloud,
  X,
  Orbit
} from 'lucide-react';

/**
 * ============================================================================
 * 1. WEB AUDIO API QUANTUM SYNTHESIZER (UI, Ambient Hum & Game SFX)
 * ============================================================================
 */
class QuantumSoundEngine {
  constructor() {
    this.ctx = null;
    this.muted = false;
    this.uiEnabled = true;
    this.sfxEnabled = true;
    this.ambientEnabled = false;
    this.ambientNodes = null;
    this.volume = 0.4;
  }

  init() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  setMuted(mute) {
    this.muted = mute;
    if (mute) {
      this.stopAmbient();
    } else if (this.ambientEnabled) {
      this.startAmbient();
    }
  }

  setVolume(vol) {
    this.volume = Math.max(0, Math.min(1, vol));
    if (this.ambientNodes && this.ctx) {
      this.ambientNodes.gain.gain.setTargetAtTime(0.045 * this.volume, this.ctx.currentTime, 0.1);
    }
  }

  toggleAmbient(enable) {
    this.ambientEnabled = enable;
    if (enable && !this.muted) {
      this.startAmbient();
    } else {
      this.stopAmbient();
    }
  }

  startAmbient() {
    this.init();
    if (!this.ctx || this.ambientNodes || this.muted) return;
    try {
      const now = this.ctx.currentTime;
      const osc1 = this.ctx.createOscillator();
      const osc2 = this.ctx.createOscillator();
      const filter = this.ctx.createBiquadFilter();
      const gain = this.ctx.createGain();

      osc1.type = 'sine';
      osc1.frequency.setValueAtTime(65.41, now); // C2 deep space hum
      osc2.type = 'triangle';
      osc2.frequency.setValueAtTime(98.0, now); // G2 fifth harmonic

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(220, now);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.045 * this.volume, now + 0.8);

      osc1.connect(filter);
      osc2.connect(filter);
      filter.connect(gain);
      gain.connect(this.ctx.destination);

      osc1.start(now);
      osc2.start(now);
      this.ambientNodes = { osc1, osc2, gain };
    } catch (_) {}
  }

  stopAmbient() {
    if (!this.ambientNodes || !this.ctx) return;
    try {
      const now = this.ctx.currentTime;
      this.ambientNodes.gain.gain.setTargetAtTime(0.0001, now, 0.1);
      const nodes = this.ambientNodes;
      setTimeout(() => {
        try {
          nodes.osc1.stop();
          nodes.osc2.stop();
        } catch (_) {}
      }, 250);
    } catch (_) {}
    this.ambientNodes = null;
  }

  playHover() {
    if (this.muted || !this.uiEnabled) return;
    this.init();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(760, now);
    osc.frequency.exponentialRampToValueAtTime(1120, now + 0.04);

    gain.gain.setValueAtTime(0.05 * this.volume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.04);

    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.045);
  }

  playClick() {
    if (this.muted || !this.uiEnabled) return;
    this.init();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(580, now);
    osc.frequency.exponentialRampToValueAtTime(1380, now + 0.075);

    gain.gain.setValueAtTime(0.16 * this.volume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);

    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.085);
  }

  playWarp() {
    if (this.muted || !this.uiEnabled) return;
    this.init();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(180, now);
    osc.frequency.exponentialRampToValueAtTime(720, now + 0.15);
    osc.frequency.exponentialRampToValueAtTime(280, now + 0.3);

    gain.gain.setValueAtTime(0.01, now);
    gain.gain.linearRampToValueAtTime(0.16 * this.volume, now + 0.12);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.31);

    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.32);
  }

  playCollect() {
    if (this.muted || !this.sfxEnabled) return;
    this.init();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(880, now);
    osc.frequency.exponentialRampToValueAtTime(1760, now + 0.12);

    gain.gain.setValueAtTime(0.16 * this.volume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.13);

    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.14);
  }

  playExplosion() {
    if (this.muted || !this.sfxEnabled) return;
    this.init();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const bufferSize = this.ctx.sampleRate * 0.24;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (this.ctx.sampleRate * 0.065));
    }
    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(520, now);
    filter.frequency.exponentialRampToValueAtTime(75, now + 0.24);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.28 * this.volume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);
    noise.start(now);
  }

  playLevelUp() {
    if (this.muted || !this.sfxEnabled) return;
    this.init();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const chord = [523.25, 659.25, 783.99, 1046.5, 1318.5];
    chord.forEach((freq, idx) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now + idx * 0.05);
      gain.gain.setValueAtTime(0.14 * this.volume, now + idx * 0.05);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.05 + 0.25);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now + idx * 0.05);
      osc.stop(now + idx * 0.05 + 0.26);
    });
  }

  playError() {
    if (this.muted || !this.sfxEnabled) return;
    this.init();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(175, now);
    osc.frequency.linearRampToValueAtTime(85, now + 0.22);
    gain.gain.setValueAtTime(0.18 * this.volume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.23);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.24);
  }
}

const sfx = new QuantumSoundEngine();

/**
 * ============================================================================
 * 2. IBROHIM_IT.SPACE CURRICULUM, THEMES & INITIAL LEADERBOARD DATA
 * ============================================================================
 */
const INITIAL_COURSES = [
  {
    id: 'modern-frontend',
    category: 'Frontend',
    title: 'Modern Frontend & React Architecture',
    level: 'Track 01 • UI/UX & SPA Engineering',
    badge: 'Quantum UI Architect',
    xpPerLesson: 150,
    description:
      'Next-gen HTML5, Tailwind CSS, TypeScript va ultra-tez React ilovalarini 60fps animatsiyalar bilan qurish.',
    lessons: [
      {
        id: 'fe-1',
        title: '01. Virtual DOM, Fiber Engine va React 19 Asoslari',
        duration: '50 daq',
        completed: true,
        syllabus:
          'React rendering sikli, Fiber arxitekturasi, komponentlar kompozitsiyasi va tezkor state boshqaruvi.'
      },
      {
        id: 'fe-2',
        title: '02. Cyber-Glassmorphism & Tailwind Responsive UI',
        duration: '65 daq',
        completed: true,
        syllabus:
          'Zamonaviy shaffof qatlamlar, CSS Grid/Flexbox tizimlari va har qanday ekranga moslashuvchi dizayn.'
      },
      {
        id: 'fe-3',
        title: '03. Custom Hooks, Web Audio API & HTML5 Canvas',
        duration: '80 daq',
        completed: false,
        syllabus:
          'Brauzerda ovoz sintezi yaratish, 60fps grafik animatsiyalar va qayta ishlatiluvchi React hooklar.'
      },
      {
        id: 'fe-4',
        title: '04. Production Optimization & State Architecture',
        duration: '90 daq',
        completed: false,
        syllabus:
          'Memoization, Lazy Loading, Bundle optimizatsiyasi va real loyihani bulutli serverga joylash.'
      }
    ]
  },
  {
    id: 'ai-python',
    category: 'AI & Python',
    title: 'AI & Python Engineering',
    level: 'Track 02 • Neural & Backend Systems',
    badge: 'Neural Core Engineer',
    xpPerLesson: 150,
    description:
      'Python algoritmlari, yuqori tezlikdagi FastAPI serverlar, neyron tarmoqlar va LLM AI agentlarini yaratish.',
    lessons: [
      {
        id: 'ai-1',
        title: '01. Python 3.13 Core & Asinxron Dasturlash (Asyncio)',
        duration: '55 daq',
        completed: true,
        syllabus:
          'Generatordan tortib asinxron korutinlargacha: minglab so‘rovlarni bir vaqtda qayta ishlash.'
      },
      {
        id: 'ai-2',
        title: '02. FastAPI & Yuqori Yuklamali REST / WebSocket API',
        duration: '70 daq',
        completed: false,
        syllabus:
          'Pydantic validatsiya, JWT autentifikatsiya va real-vaqt rejimida ishlovchi backend arxitekturasi.'
      },
      {
        id: 'ai-3',
        title: '03. LLM Integratsiyasi, RAG va Aqlli AI Agentlar',
        duration: '85 daq',
        completed: false,
        syllabus:
          'Vector ma’lumotlar bazalari, prompt engineering va shaxsiy AI yordamchi tizimlarini ishga tushirish.'
      },
      {
        id: 'ai-4',
        title: '04. Computer Vision va Neyron Tarmoq Modellari',
        duration: '95 daq',
        completed: false,
        syllabus:
          'Tasvir va videolarni real vaqtda tahlil qiluvchi deep-learning modellarini o‘qitish.'
      }
    ]
  },
  {
    id: 'cyber-pentest',
    category: 'Cyber Security',
    title: 'Cyber Security & Pentesting',
    level: 'Track 03 • Offensive & Defensive Ops',
    badge: 'Zero-Day Phantom',
    xpPerLesson: 150,
    description:
      'Tarmoq xavfsizligi, kriptografiya, veb-ilovalarni pentesting qilish va tizimlarni kiberhujumlardan himoyalash.',
    lessons: [
      {
        id: 'cs-1',
        title: '01. Linux Kernel, Tarmoq Protokollari va Paket Tahlili',
        duration: '60 daq',
        completed: false,
        syllabus:
          'TCP/IP stekini chuqur o‘rganish, Wireshark tahlili va Linux serverlarni xavfsiz sozlash.'
      },
      {
        id: 'cs-2',
        title: '02. Veb-Zaifliklar (OWASP Top 10) va Pentesting Lab',
        duration: '75 daq',
        completed: false,
        syllabus:
          'SQLi, XSS, SSRF va autentifikatsiya zaifliklarini aniqlash hamda ularni yopish texnikasi.'
      },
      {
        id: 'cs-3',
        title: '03. Zamonaviy Kriptografiya & Zero-Trust Arxitektura',
        duration: '85 daq',
        completed: false,
        syllabus:
          'End-to-end shifrlash, raqamli imzolar va korporativ tarmoqlarni kiber-mudofaa qilish.'
      }
    ]
  },
  {
    id: 'fullstack-cloud',
    category: 'Full-Stack & Cloud',
    title: 'Full-Stack & Cloud Architecture',
    level: 'Track 04 • DevOps & Distributed Systems',
    badge: 'Cloud Commander',
    xpPerLesson: 150,
    description:
      'Node.js/PostgreSQL, Docker konteynerlar, Kubernetes klasterlari va global miqyosda masshtablanuvchi tizimlar.',
    lessons: [
      {
        id: 'fc-1',
        title: '01. PostgreSQL, Redis Caching va Ma’lumotlar Modellash',
        duration: '60 daq',
        completed: true,
        syllabus:
          'Indekslash, tezkor SQL so‘rovlar va Redis yordamida millisekundlik javob tezligiga erishish.'
      },
      {
        id: 'fc-2',
        title: '02. Docker, CI/CD Pipeline va Avtomatlashtirish',
        duration: '75 daq',
        completed: false,
        syllabus:
          'Loyihalarni konteynerlash, GitHub Actions orqali avtomatik testlash va nol-uzilishli deploy.'
      },
      {
        id: 'fc-3',
        title: '03. Microservices, Load Balancing va Cloud Security',
        duration: '90 daq',
        completed: false,
        syllabus:
          'Nginx reverse-proxy, gorizontal masshtablash va yuqori barqarorlikka ega bulutli infratuzilma.'
      }
    ]
  }
];

const INITIAL_LEADERBOARD = [
  { id: 1, name: 'Ibrohim_Founder', track: 'Full-Stack & Cloud', xp: 5400, streak: 32, badge: 'Space Architect', online: true, respects: 64 },
  { id: 2, name: 'Malika_Neural', track: 'AI & Python', xp: 4890, streak: 25, badge: 'AI Vanguard', online: true, respects: 51 },
  { id: 3, name: 'Temur_ZeroDay', track: 'Cyber Security', xp: 4520, streak: 21, badge: 'Cyber Sentinel', online: true, respects: 43 },
  { id: 4, name: 'Diyor_React', track: 'Frontend', xp: 4150, streak: 17, badge: '60FPS Wizard', online: false, respects: 36 },
  { id: 5, name: 'Zarina_Cloud', track: 'Full-Stack & Cloud', xp: 3820, streak: 14, badge: 'DevOps Pro', online: true, respects: 29 },
  { id: 6, name: 'Kamron_Py', track: 'AI & Python', xp: 3490, streak: 11, badge: 'Data Hacker', online: false, respects: 22 }
];

const ACCENT_THEMES = {
  cyan: {
    id: 'cyan',
    name: 'Cyber Cyan',
    primary: '#00f0ff',
    secondary: '#3b82f6',
    glow: 'rgba(0, 240, 255, 0.32)',
    badgeClass: 'bg-cyan-500/15 text-cyan-300 border-cyan-400/40',
    btnGradient: 'from-[#00f0ff] via-[#0ea5e9] to-[#6366f1]',
    btnText: 'text-slate-950'
  },
  violet: {
    id: 'violet',
    name: 'Royal Violet',
    primary: '#a855f7',
    secondary: '#ec4899',
    glow: 'rgba(168, 85, 247, 0.35)',
    badgeClass: 'bg-purple-500/15 text-purple-300 border-purple-400/40',
    btnGradient: 'from-[#a855f7] via-[#8b5cf6] to-[#ec4899]',
    btnText: 'text-white'
  },
  emerald: {
    id: 'emerald',
    name: 'Emerald Matrix',
    primary: '#10b981',
    secondary: '#06b6d4',
    glow: 'rgba(16, 185, 129, 0.32)',
    badgeClass: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/40',
    btnGradient: 'from-[#10b981] via-[#14b8a6] to-[#06b6d4]',
    btnText: 'text-slate-950'
  },
  gold: {
    id: 'gold',
    name: 'Solar Gold',
    primary: '#f59e0b',
    secondary: '#f97316',
    glow: 'rgba(245, 158, 11, 0.34)',
    badgeClass: 'bg-amber-500/15 text-amber-300 border-amber-400/40',
    btnGradient: 'from-[#fbbf24] via-[#f59e0b] to-[#ea580c]',
    btnText: 'text-slate-950'
  }
};

/**
 * ============================================================================
 * 3. INTERACTIVE 60FPS QUANTUM CONSTELLATION & 3D WIREFRAME HOLOGRAM CORE
 * ============================================================================
 */
const QuantumHologramCanvas = ({ primaryColor, secondaryColor }) => {
  const canvasRef = useRef(null);
  const pointerRef = useRef({ x: 0, y: 0, active: false });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;
    let rotX = 0.35;
    let rotY = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    // 3D Geodesic / Icosahedron-inspired Quantum Node Sphere
    const nodes3D = [];
    const numNodes = 42;
    const goldenRatio = (1 + Math.sqrt(5)) / 2;
    for (let i = 0; i < numNodes; i++) {
      const theta = (2 * Math.PI * i) / goldenRatio;
      const phi = Math.acos(1 - (2 * (i + 0.5)) / numNodes);
      nodes3D.push({
        x: Math.cos(theta) * Math.sin(phi),
        y: Math.sin(theta) * Math.sin(phi),
        z: Math.cos(phi)
      });
    }

    // Background floating quantum particles
    const bgStars = Array.from({ length: 65 }, () => ({
      x: Math.random(),
      y: Math.random(),
      vx: (Math.random() - 0.5) * 0.0007,
      vy: (Math.random() - 0.5) * 0.0007,
      size: Math.random() * 1.6 + 0.5
    }));

    const render = (time) => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const w = parent.clientWidth;
      const h = parent.clientHeight;
      const cx = w / 2;
      const cy = h / 2;
      const radius = Math.min(w, h) * 0.3;

      ctx.clearRect(0, 0, w, h);

      // Ambient radial core glow
      const glowGrad = ctx.createRadialGradient(cx, cy, radius * 0.1, cx, cy, radius * 1.75);
      glowGrad.addColorStop(0, primaryColor + '38');
      glowGrad.addColorStop(0.55, secondaryColor + '16');
      glowGrad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = glowGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.75, 0, Math.PI * 2);
      ctx.fill();

      // Constellation starfield with mouse attraction lines
      bgStars.forEach((s) => {
        s.x = (s.x + s.vx + 1) % 1;
        s.y = (s.y + s.vy + 1) % 1;
        const sx = s.x * w;
        const sy = s.y * h;

        ctx.fillStyle = 'rgba(255,255,255,0.45)';
        ctx.beginPath();
        ctx.arc(sx, sy, s.size, 0, Math.PI * 2);
        ctx.fill();

        if (pointerRef.current.active) {
          const dist = Math.hypot(sx - pointerRef.current.x, sy - pointerRef.current.y);
          if (dist < 110) {
            ctx.strokeStyle = primaryColor + '55';
            ctx.lineWidth = 0.9;
            ctx.beginPath();
            ctx.moveTo(sx, sy);
            ctx.lineTo(pointerRef.current.x, pointerRef.current.y);
            ctx.stroke();
          }
        }
      });

      // Mouse-reactive rotation velocity
      const targetVelY = pointerRef.current.active
        ? ((pointerRef.current.x - cx) / w) * 0.045
        : 0.0085;
      const targetVelX = pointerRef.current.active
        ? ((pointerRef.current.y - cy) / h) * 0.035
        : 0.0035;

      rotY += targetVelY;
      rotX += targetVelX;

      // Project 3D vertices to 2D
      const projected = nodes3D.map((n) => {
        // Rotate around X
        const y1 = n.y * Math.cos(rotX) - n.z * Math.sin(rotX);
        const z1 = n.y * Math.sin(rotX) + n.z * Math.cos(rotX);
        // Rotate around Y
        const x2 = n.x * Math.cos(rotY) + z1 * Math.sin(rotY);
        const z2 = -n.x * Math.sin(rotY) + z1 * Math.cos(rotY);

        const scale = 2.4 / (2.4 - z2);
        return {
          x: cx + x2 * radius * scale,
          y: cy + y1 * radius * scale,
          z: z2,
          scale
        };
      });

      // Draw holographic wireframe connections
      for (let i = 0; i < projected.length; i++) {
        for (let j = i + 1; j < projected.length; j++) {
          const p1 = projected[i];
          const p2 = projected[j];
          const d = Math.hypot(p1.x - p2.x, p1.y - p2.y);
          if (d < radius * 0.72) {
            const alpha = Math.max(0.08, (1 - d / (radius * 0.72)) * 0.55);
            ctx.strokeStyle = p1.z > 0 ? primaryColor : secondaryColor;
            ctx.globalAlpha = alpha;
            ctx.lineWidth = p1.z > 0 ? 1.35 : 0.75;
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }
      }
      ctx.globalAlpha = 1;

      // Draw glowing quantum vertices
      projected.forEach((p) => {
        const dotR = Math.max(1.8, 3.4 * p.scale);
        ctx.fillStyle = p.z > 0 ? '#ffffff' : primaryColor;
        if (p.z > 0.2) {
          ctx.shadowColor = primaryColor;
          ctx.shadowBlur = 10;
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, dotR, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      // Outer Orbital Gyro Ring
      const pulse = 1 + Math.sin(time * 0.0025) * 0.03;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(time * 0.0005);
      ctx.setLineDash([8, 10]);
      ctx.strokeStyle = primaryColor + '70';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.ellipse(0, 0, radius * 1.45 * pulse, radius * 0.55 * pulse, 0.35, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, [primaryColor, secondaryColor]);

  const handleMove = (e) => {
    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return;
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    pointerRef.current = {
      x: clientX - rect.left,
      y: clientY - rect.top,
      active: true
    };
  };

  return (
    <div
      onMouseMove={handleMove}
      onTouchMove={handleMove}
      onMouseLeave={() => (pointerRef.current.active = false)}
      className="relative w-full h-72 sm:h-80 lg:h-96 flex items-center justify-center cursor-grab active:cursor-grabbing"
    >
      <canvas ref={canvasRef} className="w-full h-full block" />
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 px-3.5 py-1 rounded-full bg-slate-950/75 border border-white/15 backdrop-blur-md text-[11px] font-mono tracking-wider text-cyan-300 flex items-center gap-2 whitespace-nowrap">
        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
        QUANTUM CORE // INTERACTIVE 60FPS
      </div>
    </div>
  );
};

/**
 * ============================================================================
 * 4. MINI-GAME 1: QUANTUM CODE RUNNER / CYBER NEON DODGE (60FPS CANVAS)
 * ============================================================================
 */
const QuantumNeonDodgeGame = ({ onEarnXP, highScore, setHighScore, primaryColor }) => {
  const canvasRef = useRef(null);
  const [status, setStatus] = useState('idle'); // idle | playing | gameover
  const [score, setScore] = useState(0);
  const [integrity, setIntegrity] = useState(100);

  const gameRef = useRef({
    orbX: 240,
    trail: [],
    obstacles: [],
    dataNodes: [],
    particles: [],
    keys: {},
    lastSpawn: 0,
    score: 0,
    integrity: 100,
    running: false
  });

  const startDodgeGame = () => {
    sfx.playClick();
    const w = canvasRef.current ? canvasRef.current.clientWidth : 480;
    gameRef.current = {
      orbX: w / 2,
      trail: [],
      obstacles: [],
      dataNodes: [],
      particles: [],
      keys: {},
      lastSpawn: 0,
      score: 0,
      integrity: 100,
      running: true
    };
    setScore(0);
    setIntegrity(100);
    setStatus('playing');
  };

  useEffect(() => {
    const down = (e) => (gameRef.current.keys[e.key] = true);
    const up = (e) => (gameRef.current.keys[e.key] = false);
    window.addEventListener('keydown', down);
    window.addEventListener('keyup', up);
    return () => {
      window.removeEventListener('keydown', down);
      window.removeEventListener('keyup', up);
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;
    let gridOffset = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const burst = (x, y, color, count = 14) => {
      for (let i = 0; i < count; i++) {
        const a = Math.random() * Math.PI * 2;
        const spd = Math.random() * 4 + 1.2;
        gameRef.current.particles.push({
          x,
          y,
          vx: Math.cos(a) * spd,
          vy: Math.sin(a) * spd,
          life: 1,
          color
        });
      }
    };

    const loop = (timestamp) => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const w = parent.clientWidth;
      const h = parent.clientHeight;
      const g = gameRef.current;

      ctx.clearRect(0, 0, w, h);

      // Moving Neon Perspective Grid
      gridOffset = (gridOffset + (g.running ? 3.2 : 0.8)) % 36;
      ctx.strokeStyle = 'rgba(0, 240, 255, 0.08)';
      ctx.lineWidth = 1;
      for (let gx = 0; gx < w; gx += 36) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, h);
        ctx.stroke();
      }
      for (let gy = gridOffset; gy < h; gy += 36) {
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.lineTo(w, gy);
        ctx.stroke();
      }

      const orbY = h - 38;

      if (g.running) {
        // Keyboard control
        if (g.keys['ArrowLeft'] || g.keys['a'] || g.keys['A']) g.orbX -= 7;
        if (g.keys['ArrowRight'] || g.keys['d'] || g.keys['D']) g.orbX += 7;
        g.orbX = Math.max(20, Math.min(w - 20, g.orbX));

        // Orb energy trail
        g.trail.push({ x: g.orbX, y: orbY, alpha: 0.7 });
        if (g.trail.length > 14) g.trail.shift();
        g.trail.forEach((t) => {
          t.y += 2.6;
          t.alpha *= 0.88;
        });

        // Spawn Firewalls & Glowing Data Nodes
        const interval = Math.max(330, 760 - g.score * 1.4);
        if (timestamp - g.lastSpawn > interval) {
          if (Math.random() < 0.36) {
            g.dataNodes.push({
              x: Math.random() * (w - 40) + 20,
              y: -20,
              r: 11,
              vy: 3.4 + g.score * 0.004,
              pulse: 0
            });
          } else {
            const barW = Math.random() * 58 + 46;
            g.obstacles.push({
              x: Math.random() * (w - barW - 16) + 8,
              y: -22,
              w: barW,
              h: 14,
              vy: 3.8 + g.score * 0.005
            });
          }
          g.lastSpawn = timestamp;
        }

        // Update Data Nodes (Collectibles)
        for (let i = g.dataNodes.length - 1; i >= 0; i--) {
          const dn = g.dataNodes[i];
          dn.y += dn.vy;
          dn.pulse += 0.12;
          if (Math.hypot(dn.x - g.orbX, dn.y - orbY) < dn.r + 15) {
            g.dataNodes.splice(i, 1);
            g.score += 25;
            setScore(g.score);
            sfx.playCollect();
            burst(dn.x, dn.y, '#00f0ff', 14);
            continue;
          }
          if (dn.y > h + 25) {
            g.dataNodes.splice(i, 1);
          }
        }

        // Update Firewall Obstacles
        for (let i = g.obstacles.length - 1; i >= 0; i--) {
          const ob = g.obstacles[i];
          ob.y += ob.vy;

          // Circle vs Rectangle collision
          const closestX = Math.max(ob.x, Math.min(g.orbX, ob.x + ob.w));
          const closestY = Math.max(ob.y, Math.min(orbY, ob.y + ob.h));
          const dist = Math.hypot(g.orbX - closestX, orbY - closestY);

          if (dist < 13) {
            g.obstacles.splice(i, 1);
            g.integrity -= 25;
            setIntegrity(Math.max(0, g.integrity));
            sfx.playExplosion();
            burst(g.orbX, orbY, '#f43f5e', 20);

            if (g.integrity <= 0) {
              g.running = false;
              setStatus('gameover');
              const xpReward = Math.max(30, Math.floor(g.score / 2.5));
              onEarnXP(xpReward);
              if (g.score > highScore) setHighScore(g.score);
            }
            continue;
          }

          if (ob.y > h + 25) {
            g.obstacles.splice(i, 1);
            g.score += 5;
            setScore(g.score);
          }
        }
      }

      // Draw Orb Trail
      g.trail.forEach((t, idx) => {
        ctx.globalAlpha = t.alpha;
        ctx.fillStyle = primaryColor;
        ctx.beginPath();
        ctx.arc(t.x, t.y, (idx / 14) * 10 + 2, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.globalAlpha = 1;

      // Draw Data Nodes
      g.dataNodes.forEach((dn) => {
        const glowR = dn.r + Math.sin(dn.pulse) * 2.5;
        ctx.shadowColor = '#00f0ff';
        ctx.shadowBlur = 14;
        ctx.fillStyle = '#00f0ff';
        ctx.beginPath();
        ctx.moveTo(dn.x, dn.y - glowR);
        ctx.lineTo(dn.x + glowR, dn.y);
        ctx.lineTo(dn.x, dn.y + glowR);
        ctx.lineTo(dn.x - glowR, dn.y);
        ctx.closePath();
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      // Draw Firewall Obstacles
      g.obstacles.forEach((ob) => {
        ctx.shadowColor = '#f43f5e';
        ctx.shadowBlur = 12;
        ctx.fillStyle = 'rgba(244, 63, 94, 0.28)';
        ctx.strokeStyle = '#fb7185';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(ob.x, ob.y, ob.w, ob.h, 6);
        ctx.fill();
        ctx.stroke();
        ctx.shadowBlur = 0;
      });

      // Draw Particles
      for (let i = g.particles.length - 1; i >= 0; i--) {
        const p = g.particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.life -= 0.035;
        if (p.life <= 0) {
          g.particles.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = p.life;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 2.8, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      // Draw Quantum Cyber Orb
      ctx.save();
      ctx.translate(g.orbX, orbY);
      ctx.shadowColor = primaryColor;
      ctx.shadowBlur = 18;
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(0, 0, 12, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = primaryColor;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(0, 0, 16, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, [highScore, onEarnXP, primaryColor, setHighScore]);

  const moveOrb = (e) => {
    if (!gameRef.current.running || !canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    gameRef.current.orbX = Math.max(20, Math.min(rect.width - 20, clientX - rect.left));
  };

  return (
    <div className="rounded-3xl bg-slate-950/70 border border-white/10 backdrop-blur-xl p-5 flex flex-col gap-4 shadow-2xl">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <Orbit className="w-5 h-5 text-cyan-400" />
            Quantum Code Runner
          </h3>
          <p className="text-xs text-slate-400">
            Qizil firewall to‘siqlardan qoching va ko‘k Data-tugunlarni yig‘ing
          </p>
        </div>
        <div className="flex items-center gap-2.5 text-xs font-mono">
          <span className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-cyan-300">
            BALL: <strong className="text-white">{score}</strong>
          </span>
          <span className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-amber-300">
            REKORD: <strong className="text-white">{highScore}</strong>
          </span>
        </div>
      </div>

      {/* Shield Integrity Bar */}
      <div className="w-full h-2 rounded-full bg-white/5 border border-white/10 overflow-hidden">
        <div
          className="h-full transition-all duration-200 bg-gradient-to-r from-rose-500 via-amber-400 to-cyan-400"
          style={{ width: `${integrity}%` }}
        />
      </div>

      <div
        onMouseMove={moveOrb}
        onTouchMove={moveOrb}
        className="relative w-full h-72 sm:h-80 rounded-2xl overflow-hidden bg-[#040711] border border-white/10 cursor-ew-resize select-none touch-none"
      >
        <canvas ref={canvasRef} className="w-full h-full block" />

        {status !== 'playing' && (
          <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm flex flex-col items-center justify-center p-5 text-center">
            <div className="w-14 h-14 rounded-2xl bg-cyan-500/15 border border-cyan-400/40 flex items-center justify-center mb-3">
              <Atom className="w-7 h-7 text-cyan-400" />
            </div>
            <h4 className="text-xl font-extrabold text-white mb-1">
              {status === 'gameover' ? 'Firewall To‘qnashuvi!' : 'Cyber Neon Dodge'}
            </h4>
            <p className="text-xs sm:text-sm text-slate-300 max-w-xs mb-4">
              {status === 'gameover'
                ? `Natija: ${score} ball. Hisobingizga +${Math.max(30, Math.floor(score / 2.5))} XP qo‘shildi!`
                : 'Sichqoncha, barmoq yoki ← → tugmalari orqali kvant sharini boshqaring.'}
            </p>
            <button
              onClick={startDodgeGame}
              className="px-6 py-2.5 rounded-xl font-bold text-sm text-slate-950 bg-gradient-to-r from-cyan-300 to-blue-400 shadow-lg shadow-cyan-500/30 hover:scale-105 active:scale-95 transition flex items-center gap-2"
            >
              {status === 'gameover' ? <RotateCcw className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              {status === 'gameover' ? 'Qayta Boshlash' : 'O‘yinni Boshlash'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

/**
 * ============================================================================
 * 5. MINI-GAME 2: HACK THE MATRIX / NEURAL REFLEX (WITH COMBO MULTIPLIER)
 * ============================================================================
 */
const HackTheMatrixGame = ({ onEarnXP, highReflex, setHighReflex }) => {
  const [playing, setPlaying] = useState(false);
  const [activeCell, setActiveCell] = useState(null);
  const [isDecoy, setIsDecoy] = useState(false);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(1);
  const [timeLeft, setTimeLeft] = useState(20);
  const [summary, setSummary] = useState(null);

  const nextNode = useCallback((excludeIdx) => {
    let idx = Math.floor(Math.random() * 16);
    if (idx === excludeIdx) idx = (idx + 7) % 16;
    setActiveCell(idx);
    setIsDecoy(Math.random() < 0.2);
  }, []);

  const startMatrix = () => {
    sfx.playClick();
    setScore(0);
    setCombo(1);
    setTimeLeft(20);
    setSummary(null);
    setPlaying(true);
    nextNode(-1);
  };

  useEffect(() => {
    if (!playing) return;
    const interval = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          clearInterval(interval);
          setPlaying(false);
          setActiveCell(null);
          sfx.playLevelUp();
          setScore((finalScore) => {
            const xpEarned = Math.max(25, finalScore * 3);
            onEarnXP(xpEarned);
            setSummary({ score: finalScore, xp: xpEarned });
            if (finalScore > highReflex) setHighReflex(finalScore);
            return finalScore;
          });
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [highReflex, onEarnXP, playing, setHighReflex]);

  // Auto-skip red decoy nodes after 750ms
  useEffect(() => {
    if (!playing || !isDecoy) return;
    const timeout = setTimeout(() => {
      nextNode(activeCell);
    }, 750);
    return () => clearTimeout(timeout);
  }, [activeCell, isDecoy, nextNode, playing]);

  const handleNodePress = (idx) => {
    if (!playing) return;
    if (idx === activeCell) {
      if (isDecoy) {
        sfx.playError();
        setCombo(1);
        setScore((s) => Math.max(0, s - 3));
      } else {
        sfx.playCollect();
        setScore((s) => s + combo);
        setCombo((c) => Math.min(5, c + 1));
      }
      nextNode(idx);
    } else {
      sfx.playHover();
      setCombo(1);
    }
  };

  return (
    <div className="rounded-3xl bg-slate-950/70 border border-white/10 backdrop-blur-xl p-5 flex flex-col gap-4 shadow-2xl">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <Terminal className="w-5 h-5 text-purple-400" />
            Hack the Matrix
          </h3>
          <p className="text-xs text-slate-400">
            <span className="text-emerald-300 font-semibold">Yashil tugunlarni</span> ketma-ket bosing (x5 Combo),{' '}
            <span className="text-rose-400 font-semibold">Qizil tuzoqlardan</span> saqlaning!
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs font-mono">
          <span className="px-2 py-1 rounded-lg bg-white/5 border border-white/10 text-emerald-300">
            {timeLeft}s
          </span>
          <span className="px-2 py-1 rounded-lg bg-purple-500/20 border border-purple-400/40 text-purple-200">
            x{combo}
          </span>
          <span className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-cyan-300">
            BALL: <strong className="text-white">{score}</strong>
          </span>
          <span className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-amber-300">
            REKORD: <strong className="text-white">{highReflex}</strong>
          </span>
        </div>
      </div>

      <div className="relative w-full h-72 sm:h-80 rounded-2xl bg-[#040711] border border-white/10 p-3 sm:p-4 flex items-center justify-center">
        <div className="grid grid-cols-4 gap-2.5 w-full h-full max-w-md">
          {Array.from({ length: 16 }).map((_, idx) => {
            const lit = playing && idx === activeCell;
            return (
              <button
                key={idx}
                onClick={() => handleNodePress(idx)}
                className={`rounded-xl border transition-all duration-100 flex items-center justify-center font-mono text-xs sm:text-sm font-bold ${
                  lit
                    ? isDecoy
                      ? 'bg-rose-500/30 border-rose-400 text-rose-200 shadow-[0_0_22px_rgba(244,63,94,0.65)] scale-105'
                      : 'bg-emerald-400/30 border-emerald-300 text-emerald-100 shadow-[0_0_22px_rgba(16,185,129,0.65)] scale-105'
                    : 'bg-white/[0.03] border-white/10 text-slate-600 hover:border-white/20'
                }`}
              >
                {lit ? (isDecoy ? 'TRAP' : 'NODE') : `0x${idx.toString(16).toUpperCase()}`}
              </button>
            );
          })}
        </div>

        {!playing && (
          <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm rounded-2xl flex flex-col items-center justify-center p-5 text-center">
            <div className="w-14 h-14 rounded-2xl bg-purple-500/20 border border-purple-400/40 flex items-center justify-center mb-3">
              <Zap className="w-7 h-7 text-purple-400" />
            </div>
            <h4 className="text-xl font-extrabold text-white mb-1">
              {summary ? `Matritsa Buzildi: ${summary.score} ball!` : 'Neural Reflex Arena'}
            </h4>
            <p className="text-xs sm:text-sm text-slate-300 max-w-xs mb-4">
              {summary
                ? `Ajoyib reaksiya! Sizga +${summary.xp} XP mukofot berildi.`
                : '20 soniya ichida yashil tugunlarni xatosiz bosib maksimal kombo to‘plang.'}
            </p>
            <button
              onClick={startMatrix}
              className="px-6 py-2.5 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-purple-500 to-pink-500 shadow-lg shadow-purple-500/30 hover:scale-105 active:scale-95 transition flex items-center gap-2"
            >
              {summary ? <RotateCcw className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              {summary ? 'Qayta O‘ynash' : 'Hujumni Boshlash'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

/**
 * ============================================================================
 * 6. MAIN APPLICATION: IBROHIM_IT.SPACE (5-PAGE NEXT-GEN PORTAL)
 * ============================================================================
 */
export default function App() {
  const [activePage, setActivePage] = useState('home'); // home | courses | arcade | leaderboard | profile
  const [muted, setMuted] = useState(false);
  const [uiSound, setUiSound] = useState(true);
  const [gameSfx, setGameSfx] = useState(true);
  const [ambientHum, setAmbientHum] = useState(false);
  const [volume, setVolume] = useState(0.45);
  const [themeKey, setThemeKey] = useState('cyan');

  // Student Profile & Progression State
  const [username, setUsername] = useState('Ibrohim_Dev');
  const [specialty, setSpecialty] = useState('Full-Stack & AI Engineer');
  const [avatarIdx, setAvatarIdx] = useState(0);
  const [xp, setXp] = useState(2650);
  const [streak, setStreak] = useState(16);
  const [courses, setCourses] = useState(INITIAL_COURSES);
  const [categoryFilter, setCategoryFilter] = useState('Barchasi');
  const [syllabusModal, setSyllabusModal] = useState(null);

  // Arcade Records
  const [dodgeHighScore, setDodgeHighScore] = useState(340);
  const [reflexHighScore, setReflexHighScore] = useState(24);

  // Leaderboard & Toast
  const [students, setStudents] = useState(INITIAL_LEADERBOARD);
  const [toast, setToast] = useState(null);

  // 3D Tilt state for Holographic ID Card
  const [cardTilt, setCardTilt] = useState({ rx: 0, ry: 0 });

  const theme = ACCENT_THEMES[themeKey];

  const notify = useCallback((message) => {
    setToast(message);
    setTimeout(() => {
      setToast((prev) => (prev === message ? null : prev));
    }, 3200);
  }, []);

  const navigate = (page) => {
    if (page === activePage) return;
    sfx.playWarp();
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleMute = () => {
    const next = !muted;
    setMuted(next);
    sfx.setMuted(next);
    if (!next) sfx.playClick();
  };

  const addXP = useCallback(
    (amount, customLabel) => {
      setXp((prev) => prev + amount);
      notify(customLabel || `+${amount} XP qo‘shildi!`);
    },
    [notify]
  );

  const handleLessonToggle = (courseId, lessonId) => {
    setCourses((prev) =>
      prev.map((course) => {
        if (course.id !== courseId) return course;
        return {
          ...course,
          lessons: course.lessons.map((lesson) => {
            if (lesson.id !== lessonId) return lesson;
            const nextDone = !lesson.completed;
            if (nextDone) {
              sfx.playLevelUp();
              addXP(course.xpPerLesson, `Dars yakunlandi! +${course.xpPerLesson} XP`);
            } else {
              sfx.playClick();
              setXp((x) => Math.max(0, x - course.xpPerLesson));
            }
            return { ...lesson, completed: nextDone };
          })
        };
      })
    );
  };

  const handleSendSignal = (studentId, studentName) => {
    sfx.playCollect();
    setStudents((prev) =>
      prev.map((s) => (s.id === studentId ? { ...s, respects: s.respects + 1, xp: s.xp + 15 } : s))
    );
    addXP(20, `${studentName} ga Quantum Signal yuborildi! (+20 XP)`);
  };

  // Level & Rank Calculations
  const level = Math.floor(xp / 500) + 1;
  const xpInCurrentLevel = xp % 500;
  const levelPercent = (xpInCurrentLevel / 500) * 100;
  const rankBadge =
    level >= 11
      ? 'Quantum Overlord'
      : level >= 8
      ? 'Principal Architect'
      : level >= 5
      ? 'Senior Cyber Dev'
      : 'Space Explorer';

  const totalLessons = courses.reduce((sum, c) => sum + c.lessons.length, 0);
  const completedLessons = courses.reduce(
    (sum, c) => sum + c.lessons.filter((l) => l.completed).length,
    0
  );

  const AVATAR_ICONS = [Atom, Cpu, Shield, Cloud];
  const SelectedAvatar = AVATAR_ICONS[avatarIdx];

  const NAV_TABS = [
    { id: 'home', label: 'Bosh Sahifa', icon: Compass },
    { id: 'courses', label: 'Kurslar', icon: Code2 },
    { id: 'arcade', label: "O'yinlar", icon: Gamepad2 },
    { id: 'leaderboard', label: 'Reyting', icon: Trophy },
    { id: 'profile', label: 'Profil', icon: User }
  ];

  // Dynamic sorted leaderboard including current user
  const liveRanking = [
    ...students,
    {
      id: 'current-user',
      name: `${username} (Siz)`,
      track: specialty,
      xp,
      streak,
      badge: rankBadge,
      online: true,
      respects: 70,
      isUser: true
    }
  ].sort((a, b) => b.xp - a.xp);

  const handleCardMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setCardTilt({ rx: -y * 16, ry: x * 18 });
  };

  return (
    <div className="min-h-screen bg-[#04060e] text-slate-100 font-sans selection:bg-cyan-400 selection:text-slate-950 relative overflow-x-hidden flex flex-col">
      {/* Deep Space Ambient Lighting */}
      <div
        className="pointer-events-none fixed -top-44 -left-44 w-[540px] h-[540px] rounded-full blur-[160px] opacity-25 transition-colors duration-700"
        style={{ backgroundColor: theme.primary }}
      />
      <div className="pointer-events-none fixed top-1/3 -right-44 w-[500px] h-[500px] rounded-full bg-indigo-600/20 blur-[160px]" />
      <div className="pointer-events-none fixed -bottom-44 left-1/4 w-[520px] h-[520px] rounded-full bg-purple-600/15 blur-[160px]" />

      {/* Live XP & Action Toast */}
      {toast && (
        <div className="fixed bottom-20 lg:bottom-6 right-4 sm:right-6 z-50 animate-bounce">
          <div className="px-4 py-3 rounded-2xl bg-slate-900/95 border border-cyan-400/50 shadow-2xl shadow-cyan-500/20 backdrop-blur-xl flex items-center gap-2.5 text-xs sm:text-sm font-bold text-cyan-200">
            <Sparkles className="w-4 h-4 text-cyan-400 shrink-0" />
            <span>{toast}</span>
          </div>
        </div>
      )}

      {/* =====================================================================
          TOP GLASSMORPHISM NAVBAR
      ===================================================================== */}
      <header className="sticky top-0 z-40 bg-[#04060e]/80 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between gap-3">
          {/* Ibrohim_IT.space Brand */}
          <button
            onClick={() => navigate('home')}
            onMouseEnter={() => sfx.playHover()}
            className="flex items-center gap-3 text-left group"
          >
            <div
              className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center shadow-lg transition-transform group-hover:rotate-12"
              style={{
                background: `linear-gradient(135deg, ${theme.primary}, ${theme.secondary})`,
                boxShadow: `0 0 24px ${theme.glow}`
              }}
            >
              <Atom className="w-6 h-6 text-slate-950" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-black tracking-tight text-base sm:text-xl text-white">
                  Ibrohim_IT<span style={{ color: theme.primary }}>.space</span>
                </span>
              </div>
              <p className="text-[10px] sm:text-[11px] font-mono tracking-widest text-slate-400 uppercase">
                Next-Gen Tech & Coding Space
              </p>
            </div>
          </button>

          {/* Desktop 5-Page Switcher */}
          <nav className="hidden lg:flex items-center gap-1.5 bg-white/[0.03] p-1.5 rounded-2xl border border-white/10">
            {NAV_TABS.map((tab) => {
              const Icon = tab.icon;
              const active = activePage === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => navigate(tab.id)}
                  onMouseEnter={() => sfx.playHover()}
                  className={`px-4 py-2 rounded-xl text-sm font-bold transition-all flex items-center gap-2 ${
                    active
                      ? `bg-gradient-to-r ${theme.btnGradient} ${theme.btnText} shadow-lg`
                      : 'text-slate-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right HUD: XP Pill + Sound Toggle */}
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="hidden sm:flex items-center gap-2.5 px-3.5 py-1.5 rounded-xl bg-white/5 border border-white/10 text-xs font-mono">
              <span className="text-amber-400 font-bold">LVL {level}</span>
              <span className="text-white/20">|</span>
              <Sparkles className="w-3.5 h-3.5" style={{ color: theme.primary }} />
              <span className="font-bold text-white">{xp} XP</span>
            </div>

            <button
              onClick={handleToggleMute}
              onMouseEnter={() => sfx.playHover()}
              title={muted ? 'Tovushni yoqish' : 'Tovushni o‘chirish'}
              className={`p-2.5 rounded-xl border transition ${
                muted
                  ? 'bg-rose-500/15 border-rose-500/40 text-rose-300'
                  : 'bg-white/5 border-white/15 text-cyan-300 hover:bg-white/10'
              }`}
            >
              {muted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* =====================================================================
          MAIN CONTENT AREA (5 PAGES)
      ===================================================================== */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-10 pb-24 lg:pb-12 relative z-10">
        {/* -------------------------------------------------------------------
            1. BOSH SAHIFA (HOME - QUANTUM COMMAND SPACE)
        ------------------------------------------------------------------- */}
        {activePage === 'home' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center rounded-3xl bg-white/[0.03] border border-white/10 backdrop-blur-xl p-6 sm:p-8 lg:p-10 shadow-2xl">
              <div className="lg:col-span-7 space-y-5">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/15 text-xs font-mono text-cyan-300">
                  <Activity className="w-3.5 h-3.5" style={{ color: theme.primary }} />
                  <span>XUSH KELIBSIZ, {username.toUpperCase()} • {rankBadge.toUpperCase()}</span>
                </div>

                <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white leading-[1.12]">
                  Kodlash va Sun’iy Intellektning{' '}
                  <span
                    className="bg-clip-text text-transparent"
                    style={{
                      backgroundImage: `linear-gradient(90deg, ${theme.primary}, #a855f7)`
                    }}
                  >
                    Yangi Kvant Fazosi
                  </span>
                </h1>

                <p className="text-sm sm:text-base text-slate-300 max-w-2xl leading-relaxed">
                  <strong className="text-white">Ibrohim_IT.space</strong> — zamonaviy dasturchilar uchun yaratilgan interaktiv raqamli akademiya. Kurslarni tugating, 60fps kiber-o‘yinlarda reflekslaringizni sinang va real vaqtda XP yig‘ib reyting cho‘qqisiga chiqing!
                </p>

                {/* Live Developer Level & XP Progress */}
                <div className="p-4 rounded-2xl bg-slate-950/75 border border-white/10 space-y-2.5 max-w-xl">
                  <div className="flex items-center justify-between text-xs sm:text-sm">
                    <span className="font-bold text-white flex items-center gap-2">
                      <Award className="w-4 h-4 text-amber-400" />
                      Daraja {level}: <span style={{ color: theme.primary }}>{rankBadge}</span>
                    </span>
                    <span className="font-mono text-slate-400">
                      {xpInCurrentLevel} / 500 XP
                    </span>
                  </div>
                  <div className="w-full h-2.5 rounded-full bg-white/10 overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{
                        width: `${levelPercent}%`,
                        background: `linear-gradient(90deg, ${theme.primary}, ${theme.secondary})`
                      }}
                    />
                  </div>
                </div>

                {/* Quick Launch CTA Buttons */}
                <div className="flex flex-wrap gap-3 pt-1">
                  <button
                    onClick={() => navigate('courses')}
                    onMouseEnter={() => sfx.playHover()}
                    className={`px-6 py-3 rounded-xl font-extrabold text-sm bg-gradient-to-r ${theme.btnGradient} ${theme.btnText} shadow-lg hover:scale-[1.03] active:scale-95 transition flex items-center gap-2`}
                  >
                    <Code2 className="w-4 h-4" />
                    Kurslarni Boshlash
                    <ChevronRight className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => navigate('arcade')}
                    onMouseEnter={() => sfx.playHover()}
                    className="px-6 py-3 rounded-xl font-bold text-sm text-white bg-white/5 border border-white/15 hover:bg-white/10 hover:scale-[1.03] active:scale-95 transition flex items-center gap-2"
                  >
                    <Gamepad2 className="w-4 h-4" style={{ color: theme.primary }} />
                    Cyber Arena (O'yinlar)
                  </button>
                </div>
              </div>

              {/* Interactive 3D Wireframe Quantum Core */}
              <div className="lg:col-span-5">
                <QuantumHologramCanvas
                  primaryColor={theme.primary}
                  secondaryColor={theme.secondary}
                />
              </div>
            </div>

            {/* Key Metrics Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                {
                  label: 'Yakunlangan Darslar',
                  val: `${completedLessons} / ${totalLessons}`,
                  hint: `${Math.round((completedLessons / totalLessons) * 100)}% o‘zlashtirildi`,
                  icon: CheckCircle2,
                  color: 'text-emerald-400'
                },
                {
                  label: 'Umumiy XP Balans',
                  val: `${xp} XP`,
                  hint: `Daraja ${level} • ${rankBadge}`,
                  icon: Sparkles,
                  color: 'text-cyan-400'
                },
                {
                  label: 'Faollik Streak',
                  val: `${streak} Kun`,
                  hint: 'Uzluksiz kodlash seriyasi',
                  icon: Flame,
                  color: 'text-orange-400'
                },
                {
                  label: 'Cyber Arena Rekord',
                  val: `${dodgeHighScore} pt`,
                  hint: 'Quantum Code Runner',
                  icon: Trophy,
                  color: 'text-amber-400'
                }
              ].map((stat, i) => {
                const Icon = stat.icon;
                return (
                  <div
                    key={i}
                    onMouseEnter={() => sfx.playHover()}
                    className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-lg hover:border-white/25 transition group"
                  >
                    <div className="flex items-center justify-between mb-2.5">
                      <span className="text-xs text-slate-400 font-medium">{stat.label}</span>
                      <Icon className={`w-5 h-5 ${stat.color} group-hover:scale-110 transition-transform`} />
                    </div>
                    <div className="text-2xl font-black text-white">{stat.val}</div>
                    <div className="text-[11px] text-slate-400 mt-1">{stat.hint}</div>
                  </div>
                );
              })}
            </div>

            {/* Quick Launch Portal Cards */}
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <Layers className="w-5 h-5" style={{ color: theme.primary }} />
                Tezkor Modullar
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {[
                  {
                    tag: '01 // ACADEMY TRACKS',
                    title: '4 ta Zamonaviy IT Yo‘nalish',
                    desc: 'Frontend, AI & Python, Cyber Security hamda Full-Stack Cloud kurslari bilan noldan pro darajagacha.',
                    target: 'courses'
                  },
                  {
                    tag: '02 // 60FPS ARCADE',
                    title: 'Quantum Runner & Matrix Hack',
                    desc: 'Darslar orasida 60fps HTML5 Canvas o‘yinlarida qatnashing va qo‘shimcha XP ishlab oling.',
                    target: 'arcade'
                  },
                  {
                    tag: '03 // LIVE RANKING',
                    title: 'Ibrohim_IT.space Reytingi',
                    desc: 'Barcha talabalar orasidagi o‘rningizni kuzating va do‘stlaringizga Quantum Signal yuboring.',
                    target: 'leaderboard'
                  }
                ].map((item, idx) => (
                  <div
                    key={idx}
                    onClick={() => navigate(item.target)}
                    onMouseEnter={() => sfx.playHover()}
                    className="cursor-pointer p-6 rounded-3xl bg-gradient-to-b from-white/[0.06] to-white/[0.02] border border-white/10 hover:border-cyan-400/40 transition-all hover:-translate-y-1 flex flex-col justify-between gap-4"
                  >
                    <div className="space-y-2">
                      <span className="text-[11px] font-mono text-cyan-300">{item.tag}</span>
                      <h3 className="text-lg font-bold text-white">{item.title}</h3>
                      <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">{item.desc}</p>
                    </div>
                    <div className="text-xs font-bold text-white flex items-center gap-1">
                      Bo‘limga o‘tish <ChevronRight className="w-4 h-4" style={{ color: theme.primary }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* -------------------------------------------------------------------
            2. KURSLAR (COURSES - 4 HIGH-TECH TRACKS + SYLLABUS DRAWER)
        ------------------------------------------------------------------- */}
        {activePage === 'courses' && (
          <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl sm:text-3xl font-black text-white">
                  Ibrohim_IT.space Yo‘nalishlari
                </h1>
                <p className="text-xs sm:text-sm text-slate-400 mt-1">
                  Har bir darsni yakunlang (+150 XP) va real vaqtda darajangizni oshiring!
                </p>
              </div>

              {/* Category Filter */}
              <div className="flex flex-wrap gap-2">
                {['Barchasi', 'Frontend', 'AI & Python', 'Cyber Security', 'Full-Stack & Cloud'].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => {
                      sfx.playClick();
                      setCategoryFilter(cat);
                    }}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-bold border transition ${
                      categoryFilter === cat
                        ? 'bg-white text-slate-950 border-white shadow-lg'
                        : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {courses
                .filter((c) => categoryFilter === 'Barchasi' || c.category === categoryFilter)
                .map((course) => {
                  const done = course.lessons.filter((l) => l.completed).length;
                  const progress = Math.round((done / course.lessons.length) * 100);

                  return (
                    <div
                      key={course.id}
                      className="rounded-3xl bg-white/[0.03] border border-white/10 backdrop-blur-xl p-6 flex flex-col justify-between gap-5 shadow-xl"
                    >
                      <div className="space-y-3">
                        <div className="flex items-center justify-between gap-2">
                          <span className={`text-[11px] font-mono px-2.5 py-1 rounded-lg border ${theme.badgeClass}`}>
                            {course.level}
                          </span>
                          <span className="text-xs font-mono text-amber-300 flex items-center gap-1">
                            <Award className="w-3.5 h-3.5" /> {course.badge}
                          </span>
                        </div>

                        <h2 className="text-xl font-bold text-white">{course.title}</h2>
                        <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                          {course.description}
                        </p>

                        {/* Course Progress */}
                        <div className="space-y-1.5 pt-1">
                          <div className="flex justify-between text-xs font-mono">
                            <span className="text-slate-400">Kurs jarayoni ({done}/{course.lessons.length})</span>
                            <span className="font-bold" style={{ color: theme.primary }}>{progress}%</span>
                          </div>
                          <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">
                            <div
                              className="h-full rounded-full transition-all duration-500"
                              style={{
                                width: `${progress}%`,
                                background: `linear-gradient(90deg, ${theme.primary}, ${theme.secondary})`
                              }}
                            />
                          </div>
                        </div>
                      </div>

                      {/* Lesson List */}
                      <div className="space-y-2.5">
                        {course.lessons.map((lesson) => (
                          <div
                            key={lesson.id}
                            className={`p-3.5 rounded-2xl border transition flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                              lesson.completed
                                ? 'bg-emerald-500/10 border-emerald-500/30'
                                : 'bg-slate-950/65 border-white/10 hover:border-white/25'
                            }`}
                          >
                            <div className="flex items-start gap-3">
                              {lesson.completed ? (
                                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                              ) : (
                                <Circle className="w-5 h-5 text-slate-500 shrink-0 mt-0.5" />
                              )}
                              <div>
                                <div
                                  className={`text-xs sm:text-sm font-semibold ${
                                    lesson.completed ? 'text-emerald-200' : 'text-white'
                                  }`}
                                >
                                  {lesson.title}
                                </div>
                                <div className="text-[11px] font-mono text-slate-400 mt-0.5">
                                  Davomiyligi: {lesson.duration} • +{course.xpPerLesson} XP
                                </div>
                              </div>
                            </div>

                            <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
                              <button
                                onClick={() => {
                                  sfx.playClick();
                                  setSyllabusModal({ ...lesson, courseTitle: course.title, courseId: course.id });
                                }}
                                className="px-2.5 py-1.5 rounded-xl bg-white/5 hover:bg-white/15 text-[11px] font-semibold text-slate-300"
                              >
                                Dastur
                              </button>

                              <button
                                onClick={() => handleLessonToggle(course.id, lesson.id)}
                                className={`px-3 py-1.5 rounded-xl text-[11px] font-bold transition ${
                                  lesson.completed
                                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/30'
                                    : `bg-gradient-to-r ${theme.btnGradient} ${theme.btnText} shadow-md hover:scale-105`
                                }`}
                              >
                                {lesson.completed ? 'Yakunlangan ✓' : `Darsni yakunlash (+${course.xpPerLesson} XP)`}
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
            </div>

            {/* Interactive Syllabus Drawer / Modal */}
            {syllabusModal && (
              <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-4">
                <div className="max-w-lg w-full rounded-3xl bg-slate-900 border border-white/15 p-6 space-y-4 shadow-2xl">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono text-cyan-400">{syllabusModal.courseTitle}</span>
                    <button
                      onClick={() => setSyllabusModal(null)}
                      className="p-1.5 rounded-lg bg-white/5 hover:bg-white/15 text-slate-400"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                  <h3 className="text-xl font-bold text-white">{syllabusModal.title}</h3>
                  <div className="p-4 rounded-2xl bg-white/5 border border-white/10 text-sm text-slate-300 leading-relaxed">
                    <strong className="block text-xs font-mono text-cyan-300 mb-1.5">MODUL SYLLABUSI:</strong>
                    {syllabusModal.syllabus}
                  </div>
                  <div className="flex justify-end gap-2 pt-2">
                    <button
                      onClick={() => setSyllabusModal(null)}
                      className="px-4 py-2 rounded-xl bg-white/10 text-white text-xs font-bold hover:bg-white/15"
                    >
                      Yopish
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* -------------------------------------------------------------------
            3. O'YINLAR (CYBER ARENA - 2 SMOOTH 60FPS MINI-GAMES)
        ------------------------------------------------------------------- */}
        {activePage === 'arcade' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h1 className="text-2xl sm:text-3xl font-black text-white flex items-center gap-2.5">
                  <Gamepad2 className="w-7 h-7" style={{ color: theme.primary }} />
                  Ibrohim_IT Cyber Arena
                </h1>
                <p className="text-xs sm:text-sm text-slate-400 mt-1">
                  Qotmasdan 60fps ishlaydigan kiber-o‘yinlar. Har bir o‘yin yakunida hisobingizga XP qo‘shiladi!
                </p>
              </div>
              <div className="px-4 py-2 rounded-2xl bg-white/5 border border-white/10 text-xs font-mono text-cyan-300">
                Sizning XP: <strong className="text-white text-sm">{xp} XP</strong>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <QuantumNeonDodgeGame
                onEarnXP={(pts) => addXP(pts, `Quantum Runner yakunlandi! +${pts} XP`)}
                highScore={dodgeHighScore}
                setHighScore={setDodgeHighScore}
                primaryColor={theme.primary}
              />
              <HackTheMatrixGame
                onEarnXP={(pts) => addXP(pts, `Matrix Hack yakunlandi! +${pts} XP`)}
                highReflex={reflexHighScore}
                setHighReflex={setReflexHighScore}
              />
            </div>
          </div>
        )}

        {/* -------------------------------------------------------------------
            4. REYTING (LIVE DEVELOPER LEADERBOARD)
        ------------------------------------------------------------------- */}
        {activePage === 'leaderboard' && (
          <div className="space-y-6">
            <div>
              <h1 className="text-2xl sm:text-3xl font-black text-white flex items-center gap-2.5">
                <Trophy className="w-7 h-7 text-amber-400" />
                Ibrohim_IT.space Global Reytingi
              </h1>
              <p className="text-xs sm:text-sm text-slate-400 mt-1">
                Kurslar yoki o‘yinlardan XP to‘plaganingizda o‘rningiz jonli ravishda yuqoriga ko‘tariladi. Do‘stlarga Signal yuboring!
              </p>
            </div>

            <div className="rounded-3xl bg-white/[0.03] border border-white/10 backdrop-blur-xl overflow-hidden shadow-2xl">
              <div className="divide-y divide-white/10">
                {liveRanking.map((dev, index) => {
                  const pos = index + 1;
                  const topXp = liveRanking[0]?.xp || 5500;
                  const pct = Math.min(100, Math.round((dev.xp / topXp) * 100));

                  return (
                    <div
                      key={dev.id}
                      onMouseEnter={() => sfx.playHover()}
                      className={`p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition ${
                        dev.isUser ? 'bg-cyan-500/10' : 'hover:bg-white/[0.03]'
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <div
                          className={`w-10 h-10 rounded-xl font-black text-sm flex items-center justify-center shrink-0 ${
                            pos === 1
                              ? 'bg-amber-400/20 text-amber-300 border border-amber-400/50'
                              : pos === 2
                              ? 'bg-slate-300/20 text-slate-200 border border-slate-300/40'
                              : pos === 3
                              ? 'bg-orange-500/20 text-orange-300 border border-orange-500/40'
                              : 'bg-white/5 text-slate-400 border border-white/10'
                          }`}
                        >
                          #{pos}
                        </div>

                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-bold text-white text-sm sm:text-base">{dev.name}</span>
                            {dev.online && (
                              <span className="w-2 h-2 rounded-full bg-emerald-400" title="Online" />
                            )}
                            <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-white/10 text-cyan-300">
                              {dev.badge}
                            </span>
                          </div>
                          <div className="text-xs text-slate-400 mt-0.5">
                            Yo‘nalish: {dev.track} • 🔥 {dev.streak} kun streak
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between sm:justify-end gap-4 sm:w-1/2">
                        <div className="flex-1 max-w-[180px]">
                          <div className="flex justify-between text-xs font-mono mb-1">
                            <span className="text-slate-400">XP</span>
                            <span className="font-bold text-white">{dev.xp}</span>
                          </div>
                          <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
                            <div
                              className="h-full rounded-full"
                              style={{
                                width: `${pct}%`,
                                background: `linear-gradient(90deg, ${theme.primary}, ${theme.secondary})`
                              }}
                            />
                          </div>
                        </div>

                        {!dev.isUser ? (
                          <button
                            onClick={() => handleSendSignal(dev.id, dev.name)}
                            className="px-3.5 py-2 rounded-xl bg-white/5 hover:bg-cyan-500/20 border border-white/10 hover:border-cyan-400/40 text-xs font-bold text-cyan-300 flex items-center gap-1.5 transition active:scale-95 shrink-0"
                          >
                            <Radio className="w-3.5 h-3.5 text-amber-400" />
                            <span>Signal yuborish ({dev.respects})</span>
                          </button>
                        ) : (
                          <span className="px-3.5 py-2 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-xs font-bold text-emerald-300 shrink-0">
                            Sizning Profil
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* -------------------------------------------------------------------
            5. PROFIL (HOLOGRAPHIC 3D ID CARD, THEME & SYNTH STUDIO)
        ------------------------------------------------------------------- */}
        {activePage === 'profile' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Interactive 3D-Tilt Holographic Developer ID Card */}
            <div className="lg:col-span-5 flex items-center justify-center" style={{ perspective: '1000px' }}>
              <div
                onMouseMove={handleCardMouseMove}
                onMouseLeave={() => setCardTilt({ rx: 0, ry: 0 })}
                className="w-full rounded-3xl p-6 sm:p-8 border backdrop-blur-2xl shadow-2xl relative overflow-hidden space-y-6 transition-transform duration-150 ease-out"
                style={{
                  transform: `rotateX(${cardTilt.rx}deg) rotateY(${cardTilt.ry}deg)`,
                  background: `linear-gradient(145deg, rgba(15,23,42,0.92), rgba(4,6,14,0.98))`,
                  borderColor: theme.primary + '70',
                  boxShadow: `0 25px 60px ${theme.glow}`
                }}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono tracking-widest text-slate-400">
                    IBROHIM_IT.SPACE // DEV PASS
                  </span>
                  <Star className="w-5 h-5 text-amber-400" />
                </div>

                <div className="flex items-center gap-4">
                  <div
                    className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl flex items-center justify-center shadow-xl shrink-0"
                    style={{
                      background: `linear-gradient(135deg, ${theme.primary}, ${theme.secondary})`
                    }}
                  >
                    <SelectedAvatar className="w-9 h-9 text-slate-950" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-black text-white">{username || 'Developer'}</h2>
                    <p className="text-xs font-mono text-cyan-300 mt-0.5">{specialty}</p>
                    <span className={`inline-block mt-2 text-[11px] font-mono px-2.5 py-0.5 rounded border ${theme.badgeClass}`}>
                      {rankBadge} • LVL {level}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3 pt-3 border-t border-white/10 text-center font-mono">
                  <div className="p-2.5 rounded-xl bg-white/5">
                    <div className="text-lg font-black text-white">{xp}</div>
                    <div className="text-[10px] text-slate-400">JAMI XP</div>
                  </div>
                  <div className="p-2.5 rounded-xl bg-white/5">
                    <div className="text-lg font-black text-white">{completedLessons}</div>
                    <div className="text-[10px] text-slate-400">MODULLAR</div>
                  </div>
                  <div className="p-2.5 rounded-xl bg-white/5">
                    <div className="text-lg font-black text-white">{streak}d</div>
                    <div className="text-[10px] text-slate-400">STREAK</div>
                  </div>
                </div>

                <div className="text-[11px] font-mono text-slate-500 flex justify-between">
                  <span>NODE: IBR-2026-QNT</span>
                  <span>VERIFIED QUANTUM DEV</span>
                </div>
              </div>
            </div>

            {/* Customization & Web Audio Synthesizer Studio */}
            <div className="lg:col-span-7 rounded-3xl bg-white/[0.03] border border-white/10 backdrop-blur-xl p-6 sm:p-8 space-y-6">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <Sliders className="w-5 h-5" style={{ color: theme.primary }} />
                Profil va Sintezator Studiyasi
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-300">Dasturchi Taxallusi (Username)</label>
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    maxLength={22}
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-950/80 border border-white/15 text-sm text-white focus:outline-none focus:border-cyan-400"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-300">Mutaxassislik</label>
                  <select
                    value={specialty}
                    onChange={(e) => {
                      sfx.playClick();
                      setSpecialty(e.target.value);
                    }}
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-950/80 border border-white/15 text-sm text-white focus:outline-none focus:border-cyan-400"
                  >
                    <option value="Full-Stack & AI Engineer">Full-Stack & AI Engineer</option>
                    <option value="Modern Frontend Architect">Modern Frontend Architect</option>
                    <option value="Cyber Security Specialist">Cyber Security Specialist</option>
                    <option value="Cloud & DevOps Commander">Cloud & DevOps Commander</option>
                  </select>
                </div>
              </div>

              {/* Avatar Emblem Selector */}
              <div className="space-y-2">
                <label className="text-xs font-semibold text-slate-300">ID Karta Belgisi</label>
                <div className="flex gap-3">
                  {AVATAR_ICONS.map((IconComp, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        sfx.playClick();
                        setAvatarIdx(idx);
                      }}
                      className={`p-3.5 rounded-2xl border transition ${
                        avatarIdx === idx
                          ? 'bg-white/15 border-cyan-400 text-white scale-105'
                          : 'bg-white/5 border-white/10 text-slate-400 hover:text-white'
                      }`}
                    >
                      <IconComp className="w-6 h-6" />
                    </button>
                  ))}
                </div>
              </div>

              {/* Theme Accent Switcher */}
              <div className="space-y-2">
                <label className="text-xs font-semibold text-slate-300">Interfeys Rang Mavzusi</label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {Object.values(ACCENT_THEMES).map((t) => (
                    <button
                      key={t.id}
                      onClick={() => {
                        setThemeKey(t.id);
                        sfx.playCollect();
                      }}
                      className={`p-3 rounded-xl border text-left transition flex items-center gap-2.5 ${
                        themeKey === t.id
                          ? 'bg-white/10 border-white text-white'
                          : 'bg-white/[0.03] border-white/10 text-slate-400 hover:text-white'
                      }`}
                    >
                      <span
                        className="w-3.5 h-3.5 rounded-full shrink-0"
                        style={{ backgroundColor: t.primary }}
                      />
                      <span className="text-xs font-bold truncate">{t.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Web Audio API Synthesizer Controls */}
              <div className="space-y-3 pt-3 border-t border-white/10">
                <div className="text-xs font-bold text-slate-300">
                  Web Audio API Tovush Boshqaruvi
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  <button
                    onClick={() => {
                      const next = !uiSound;
                      setUiSound(next);
                      sfx.uiEnabled = next;
                      if (next) sfx.playClick();
                    }}
                    className={`p-3 rounded-xl border text-xs font-bold transition ${
                      uiSound
                        ? 'bg-cyan-500/15 border-cyan-400/40 text-cyan-200'
                        : 'bg-white/5 border-white/10 text-slate-400'
                    }`}
                  >
                    UI Kliklar: {uiSound ? 'YOQILGAN' : 'O‘CHIQ'}
                  </button>

                  <button
                    onClick={() => {
                      const next = !gameSfx;
                      setGameSfx(next);
                      sfx.sfxEnabled = next;
                      if (next) sfx.playCollect();
                    }}
                    className={`p-3 rounded-xl border text-xs font-bold transition ${
                      gameSfx
                        ? 'bg-purple-500/15 border-purple-400/40 text-purple-200'
                        : 'bg-white/5 border-white/10 text-slate-400'
                    }`}
                  >
                    O‘yin SFX: {gameSfx ? 'YOQILGAN' : 'O‘CHIQ'}
                  </button>

                  <button
                    onClick={() => {
                      const next = !ambientHum;
                      setAmbientHum(next);
                      sfx.toggleAmbient(next);
                    }}
                    className={`p-3 rounded-xl border text-xs font-bold transition ${
                      ambientHum
                        ? 'bg-emerald-500/15 border-emerald-400/40 text-emerald-200'
                        : 'bg-white/5 border-white/10 text-slate-400'
                    }`}
                  >
                    Kosmik Fon: {ambientHum ? 'YOQILGAN' : 'O‘CHIQ'}
                  </button>
                </div>

                <div className="space-y-1 pt-1">
                  <div className="flex justify-between text-xs font-mono text-slate-400">
                    <span>Umumiy Ovoz Balandligi</span>
                    <span className="text-white">{muted ? 'MUTE' : `${Math.round(volume * 100)}%`}</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.05"
                    value={muted ? 0 : volume}
                    onChange={(e) => {
                      const v = parseFloat(e.target.value);
                      if (muted && v > 0) {
                        setMuted(false);
                        sfx.setMuted(false);
                      }
                      setVolume(v);
                      sfx.setVolume(v);
                    }}
                    onMouseUp={() => sfx.playClick()}
                    className="w-full accent-cyan-400 cursor-pointer"
                  />
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* =====================================================================
          MOBILE BOTTOM NAVIGATION BAR
      ===================================================================== */}
      <nav className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-[#04060e]/95 backdrop-blur-xl border-t border-white/10 px-2 py-1.5">
        <div className="grid grid-cols-5 gap-1">
          {NAV_TABS.map((tab) => {
            const Icon = tab.icon;
            const active = activePage === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => navigate(tab.id)}
                className={`py-2 rounded-xl flex flex-col items-center justify-center gap-1 text-[10px] font-bold transition ${
                  active ? 'text-white bg-white/10' : 'text-slate-400'
                }`}
              >
                <Icon
                  className="w-4 h-4"
                  style={active ? { color: theme.primary } : undefined}
                />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
