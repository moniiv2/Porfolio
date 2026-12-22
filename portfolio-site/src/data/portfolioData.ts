import type { FaIconName } from './faIcons';
import portraitStudio from '../assets/portrait-studio.jpg';
import aboutWorkspace from '../assets/about-workspace.jpg';
import contactCollage from '../assets/contact-collage.jpg';
import ccgMockup from '../assets/project-ccg-mockup.jpg';
import githubAvatar from '../assets/github-avatar.jpg';
import flashlearnLogo from '../assets/flashlearn-logo.jpg';
import stickerTimmy from '../assets/sticker-timmy.jpg';
import stickerStarFolder from '../assets/sticker-star-folder.jpg';

export const ASSETS = {
  portraitStudio,
  aboutWorkspace,
  contactCollage,
  ccgMockup,
  githubAvatar,
  flashlearnLogo,
  stickerTimmy,
  stickerStarFolder,
};

export const PROFILE = {
  name: 'Monisola Bello',
  firstName: 'MONISOLA',
  lastName: 'BELLO',
  initials: 'MB',
  role: 'Full Stack Software Engineer',
  subRole: 'CS Graduate · 4.42 CGPA',
  university: 'Kwara State University',
  location: 'Lagos / Remote',
  availability: 'Open to new opportunities',
  // Replace with your preferred public contact email anytime
  email: 'bellomonisola867@gmail.com',
  githubUrl: 'https://github.com/moniiv2',
  // Update LinkedIn and WhatsApp links with your real handles/number
  linkedinUrl: 'https://www.linkedin.com/in/monisola-bello-293b642bb',
  whatsappUrl: 'https://wa.me/', // e.g. https://wa.me/234XXXXXXXXXX
  discordUrl: 'https://discord.com/users/733816957454778428',
  heroHeadline:
    'I build digital experiences that feel joyful, sharp, and human.',
  bioParagraphs: [
    "Hey! I'm Monisola — a Computer Science graduate (4.42 CGPA) from Kwara State University and a Full Stack Software Engineer who genuinely loves sweating the details.",
    "My motto is simple: always breaking, fixing, and learning. Whether I'm engineering an AI-powered PDF study tool, hooking up voice detection for a pixel-art biplane, or wrapping up a holiday card app that actually lands in someone's inbox, I want every pixel to feel alive.",
    'I care deeply about the sweet spot between solid engineering and playful editorial craft — software that works cleanly under the hood and still makes you smile when you click a button.',
  ],
};

export interface SkillSticker {
  id: string;
  label: string;
  sublabel: string;
  bg: string;
  color: string;
  icon: FaIconName;
  rotate: number;
  shape: 'rect' | 'jagged' | 'pill' | 'tab';
}

export const SKILL_STICKERS: SkillSticker[] = [
  {
    id: 'fullstack',
    label: 'Full Stack Engineering',
    sublabel: 'React · TS · Express',
    bg: '#F6CB43',
    color: '#171512',
    icon: 'laptop-code',
    rotate: -3,
    shape: 'rect',
  },
  {
    id: 'interaction',
    label: 'Interaction Design',
    sublabel: 'Micro-motion & feel',
    bg: '#F04C91',
    color: '#F7F6F2',
    icon: 'wand-sparkles',
    rotate: 2.5,
    shape: 'jagged',
  },
  {
    id: 'ai-apps',
    label: 'AI-Powered Apps',
    sublabel: 'Gemini API · PDF.js',
    bg: '#3157D5',
    color: '#F7F6F2',
    icon: 'brain',
    rotate: -2,
    shape: 'tab',
  },
  {
    id: 'games',
    label: 'Game & Audio Craft',
    sublabel: 'Canvas · Web Audio',
    bg: '#A9DDC6',
    color: '#171512',
    icon: 'gamepad',
    rotate: 3,
    shape: 'rect',
  },
  {
    id: 'prototyping',
    label: 'Prototyping',
    sublabel: 'Fast ideas to live URL',
    bg: '#171512',
    color: '#F6CB43',
    icon: 'rocket',
    rotate: -1.5,
    shape: 'jagged',
  },
  {
    id: 'creative',
    label: 'Creative Coding',
    sublabel: 'Three.js · Generative UI',
    bg: '#F7F6F2',
    color: '#171512',
    icon: 'cubes',
    rotate: 2,
    shape: 'rect',
  },
];

export const STACK_STAMPS: string[] = [
  'TypeScript',
  'React 19',
  'Node.js / Express',
  'Firebase',
  'Gemini API',
  'Three.js',
  'Tailwind CSS',
  'HTML5 Canvas',
  'Web Audio API',
  'PWA',
];

export interface CaseStudyStat {
  value: string;
  label: string;
  accent: string;
}

export interface ProjectCaseStudy {
  id: 'christmas-card-gen' | 'flashlearn' | 'skyscrambler' | 'snake-game';
  number: string;
  date: string;
  title: string;
  shortTitle: string;
  category: string;
  tagline: string;
  summary: string;
  role: string;
  stack: string[];
  repoUrl: string;
  liveUrl: string;
  theme: 'dark' | 'yellow';
  tabColor: string;
  tabTextColor: string;
  accentColor: string;
  accentTextColor: string;
  mockupType: 'ccg' | 'flashlearn' | 'skyscrambler' | 'snake';
  featuredOffset: string;
  overview: string;
  problem: string;
  research: string[];
  objectives: string[];
  process: { step: string; detail: string }[];
  wireframeNotes: { label: string; caption: string; icon: FaIconName }[];
  interactions: string[];
  stats: CaseStudyStat[];
  learnings: string[];
}

export const PROJECTS: ProjectCaseStudy[] = [
  {
    id: 'christmas-card-gen',
    number: '01',
    date: 'NOV 2024 — DEC 2026',
    title: 'CHRISTMAS CARD GENERATOR',
    shortTitle: 'Christmas Card Gen',
    category: 'FULL STACK · AI & EMAIL',
    tagline:
      'Compose, flip, theme, and mail festive cards that actually hit the inbox.',
    summary:
      'A TypeScript & Express greeting card studio with 8 illustrated designs, 3 seasonal themes (Ivory & Crimson, Pine & Gold, Winter Frost), Gemini AI message generation, and live Nodemailer delivery.',
    role: 'Sole Engineer & Designer',
    stack: [
      'TypeScript',
      'Express',
      'Gemini API',
      'Nodemailer',
      'Firebase',
      'Vite',
    ],
    repoUrl: 'https://github.com/moniiv2/Christmas-Card-Generator',
    liveUrl: 'https://christmas-card-generator-bice.vercel.app',
    theme: 'dark',
    tabColor: '#3157D5',
    tabTextColor: '#F7F6F2',
    accentColor: '#F6CB43',
    accentTextColor: '#171512',
    mockupType: 'ccg',
    featuredOffset: 'md:mr-10',
    overview:
      'Christmas Card Generator v2.0 turns holiday messaging into a tactile digital craft. Instead of forwarding flat e-card images, senders pick an artwork, swap colour palettes, draft or AI-generate a heartfelt note, preview the card with a 3D flip animation, and dispatch a styled HTML email directly through an Express + Nodemailer backend.',
    problem:
      'Most free e-card sites drown simple greetings in ads, force account sign-ups, or deliver bland plain-text links. Friends and family wanted a fast, joyful way to send a bespoke card that looked genuinely crafted inside an email client.',
    research: [
      'Audited email HTML rendering constraints across Gmail and Outlook so custom card palettes stay crisp.',
      'Tested short vs. heartfelt preset messages to reduce blank-page anxiety when writing to relatives.',
      'Mapped a 3-step studio flow (Design -> Theme & Copy -> Preview & Send) so users finish in under 60 seconds.',
    ],
    objectives: [
      'Zero-friction card creation with instant visual feedback and horizontal/flip layouts.',
      'AI writing assist powered by Gemini with graceful fallback presets when offline or unconfigured.',
      'Reliable SMTP dispatch with typed Express endpoints, clear error states, and CORS handling.',
    ],
    process: [
      {
        step: '01 · Card Data Architecture',
        detail:
          'Modelled typed card designs, theme palettes, and message presets in card-designs.ts.',
      },
      {
        step: '02 · Tactile 3D Card CSS',
        detail:
          'Built horizontal and flip-card stylesheets so the digital card opens like cotton stationery.',
      },
      {
        step: '03 · AI Copy Endpoint',
        detail:
          'Wired @google/generative-ai into server.ts with strict request/response TypeScript types.',
      },
      {
        step: '04 · HTML Email Pipeline',
        detail:
          'Crafted Nodemailer templates mirroring Classic, Emerald, and Frost palettes right inside email bodies.',
      },
    ],
    wireframeNotes: [
      {
        label: 'PICK ART',
        caption: '8 curated holiday illustrations in a tactile tray',
        icon: 'palette',
      },
      {
        label: 'AI WRITE',
        caption: 'Tone presets + Gemini prompt boost',
        icon: 'wand-sparkles',
      },
      {
        label: 'FLIP VIEW',
        caption: 'Front cover & inside message preview',
        icon: 'layer-group',
      },
      {
        label: 'SEND SMTP',
        caption: 'Styled HTML email via Express API',
        icon: 'paper-plane',
      },
    ],
    interactions: [
      'Interactive front-to-back card flip preview echoing real folded paper.',
      'Instant theme swatch switching across Ivory & Crimson, Pine & Gold, and Winter Frost.',
      'One-click message preset injection and Gemini AI rewrite feedback.',
      'Live send-status states with clear validation and confirmation feedback.',
    ],
    stats: [
      { value: '08', label: 'Card Artworks', accent: '#F6CB43' },
      { value: '03', label: 'Email Themes', accent: '#3157D5' },
      { value: '2.0', label: 'TypeScript Rebuild', accent: '#F04C91' },
      { value: '100%', label: 'Typed API Routes', accent: '#A9DDC6' },
    ],
    learnings: [
      'Rebuilding a v1 script project in strict TypeScript caught subtle SMTP payload mismatches early.',
      'Designing for email clients teaches extreme discipline with inline styles and contrast.',
      'Graceful fallbacks (like preset messages when AI keys are absent) keep apps resilient everywhere.',
    ],
  },
  {
    id: 'flashlearn',
    number: '02',
    date: 'FEB 2025 — DEC 2026',
    title: 'FLASHLEARN!',
    shortTitle: 'FlashLearn!',
    category: 'EDTECH · AI & PWA',
    tagline:
      'Turn dense PDF lecture notes into crisp spaced-study decks and quizzes.',
    summary:
      'An AI-powered flashcard and quiz platform built with React 19, Firebase Auth/Firestore, PDF.js parsing, Gemini API generation, and offline-ready PWA support.',
    role: 'Full Stack Engineer & Product Designer',
    stack: [
      'React 19',
      'TypeScript',
      'Firebase',
      'Gemini API',
      'PDF.js',
      'PWA',
    ],
    repoUrl: 'https://github.com/moniiv2/flashcards-site',
    liveUrl: 'https://flashlearn-umber.vercel.app',
    theme: 'yellow',
    tabColor: '#F04C91',
    tabTextColor: '#F7F6F2',
    accentColor: '#3157D5',
    accentTextColor: '#F7F6F2',
    mockupType: 'flashlearn',
    featuredOffset: 'md:ml-10',
    overview:
      'FlashLearn! was born out of university exam season. Students upload PDF handouts, parse the material right in the browser with PDF.js, generate structured study decks and quiz questions via Gemini, and revise anywhere with Firebase cloud sync and installable PWA offline resilience.',
    problem:
      'Writing hundreds of flashcards by hand during finals steals hours from actual recall practice. Generic note apps store PDFs passively without converting them into active-recall loops.',
    research: [
      'Reviewed my own CS coursework study habits across dense PDF slides and past-question revisions.',
      'Prioritized instant deck launching, clear quiz scoring, and low-clutter reading hierarchy.',
      'Planned Firestore security rules early to isolate every student’s decks and documents.',
    ],
    objectives: [
      'Upload a PDF and get organized, editable flashcards + quizzes in one calm workflow.',
      'Persist courses, decks, and quiz results securely with Google Auth & Firestore.',
      'Support installable PWA usage with visible online/offline status indicators.',
    ],
    process: [
      {
        step: '01 · App Shell & Onboarding',
        detail:
          'Structured dedicated pages for Dashboard, Library, Add Course, Document, Quiz Hub, and Results.',
      },
      {
        step: '02 · Client-Side PDF Parsing',
        detail:
          'Integrated pdfjs-dist in pdfService.ts to extract clean text directly without heavy upload waits.',
      },
      {
        step: '03 · Server-Side AI Service',
        detail:
          'Connected @google/genai via Express API to generate reliable Q&A cards and quiz distractors.',
      },
      {
        step: '04 · Offline & Security Layer',
        detail:
          'Added vite-plugin-pwa, OfflineIndicator, ErrorBoundary, and explicit firestore.rules.',
      },
    ],
    wireframeNotes: [
      {
        label: 'PDF DROP',
        caption: 'In-browser text extraction via PDF.js',
        icon: 'book-open',
      },
      {
        label: 'DECK GEN',
        caption: 'Structured cards from Gemini API',
        icon: 'bolt',
      },
      {
        label: 'QUIZ HUB',
        caption: 'Active recall modes + instant grading',
        icon: 'trophy',
      },
      {
        label: 'SYNC PWA',
        caption: 'Firestore + offline installable mode',
        icon: 'shield-halved',
      },
    ],
    interactions: [
      'Tactile 3D flip deck study cards with shuffle and progress tracking.',
      'Custom Toast notifications, ErrorBoundary recovery, and live offline indicator banner.',
      'One-click PWA install button right inside the navigation shell.',
      'End-to-end Google authentication with clean onboarding states.',
    ],
    stats: [
      { value: '11', label: 'App Screens', accent: '#3157D5' },
      { value: 'PWA', label: 'Offline Ready', accent: '#F04C91' },
      { value: 'PDF.js', label: 'Client Parsing', accent: '#171512' },
      { value: 'Auth', label: 'Firestore Rules', accent: '#A9DDC6' },
    ],
    learnings: [
      'Combining explicit Firestore security rules with React Context keeps data ownership rock-solid.',
      'Good EdTech UX is about reducing visual fatigue during long late-night study sessions.',
      'Separating pdfService, aiService, and firestoreService made debugging dramatically faster.',
    ],
  },
  {
    id: 'skyscrambler',
    number: '03',
    date: 'DEC 2026',
    title: 'SKY SCRAMBLER',
    shortTitle: 'SkyScrambler',
    category: 'VOICE GAME · WEB AUDIO',
    tagline:
      'Hum, speak, or shout to climb the skies in a retro pixel-art arcade survival game.',
    summary:
      'A voice-activated arcade airplane survival game engineered with React, TypeScript, custom pixel sprites, Web Audio pitch/volume detection, missions, skins, and PWA support.',
    role: 'Creator & Gameplay Engineer',
    stack: [
      'TypeScript',
      'React',
      'Web Audio API',
      'HTML Canvas',
      'PWA',
      'Vite',
    ],
    repoUrl: 'https://github.com/moniiv2/skyscrambler',
    liveUrl: 'https://skyscrambler.vercel.app',
    theme: 'dark',
    tabColor: '#A9DDC6',
    tabTextColor: '#171512',
    accentColor: '#F04C91',
    accentTextColor: '#F7F6F2',
    mockupType: 'skyscrambler',
    featuredOffset: 'md:mr-14',
    overview:
      'SkyScrambler swaps standard tap controls for your own voice. Using real-time microphone analysis inside voiceDetector.ts, players hum or speak to adjust their retro biplane’s altitude, dodge incoming birds and missiles, collect coins, unlock plane skins, and clear missions across themed skies.',
    problem:
      'Most browser arcade games rely on the same spacebar loop. I wanted to build an unforgettable input mechanic that sparks immediate laughter the first time someone tests it with friends.',
    research: [
      'Benchmarked microphone RMS volume smoothing to prevent jittery vertical plane movement.',
      'Added a dedicated sensitivity calibration setting because laptops and phones vary wildly.',
      'Kept an instant fallback control mode so anyone in a quiet room can still play effortlessly.',
    ],
    objectives: [
      'Responsive, zero-lag audio-to-physics flight feel with clean visual VoiceMeter feedback.',
      'Full arcade progression loop: Levels, Missions, Shop skins, Power-ups, and High Scores.',
      'Charming crisp pixel-art sprites and synthesized retro sound effects.',
    ],
    process: [
      {
        step: '01 · Audio Detection Engine',
        detail:
          'Built voiceDetector.ts with live mic status handling, error recovery, and saved sensitivity.',
      },
      {
        step: '02 · Pixel Sprite Engine',
        detail:
          'Hand-tuned plane skins, hearts, clouds, birds, and sky themes inside engine.ts & pixelSprites.ts.',
      },
      {
        step: '03 · Economy & Meta Loop',
        detail:
          'Added coin economy, missions, shop unlocks, and persistent playerProgressStore.',
      },
      {
        step: '04 · Mobile-First Arcade Shell',
        detail:
          'Designed HomeDashboard, Levels, Missions, Shop, Settings, and BottomNav for PWA play.',
      },
    ],
    wireframeNotes: [
      {
        label: 'MIC INPUT',
        caption: 'Live amplitude meter & calibration',
        icon: 'microphone',
      },
      {
        label: 'SKY ENGINE',
        caption: '60fps pixel sprite loop & collision',
        icon: 'gamepad',
      },
      {
        label: 'SOUND FX',
        caption: 'Custom Web Audio synth soundEngine',
        icon: 'volume-high',
      },
      {
        label: 'META LOOP',
        caption: 'Coins, plane skins, missions & shop',
        icon: 'trophy',
      },
    ],
    interactions: [
      'Live VoiceMeter reacts continuously to microphone intensity and sensitivity slider.',
      'Full audio controls (SFX/mute), light/dark theme toggle, and graceful mic-permission prompts.',
      'Pause modal, How-to-Play guide, and instant Game Over retry loop.',
      'Installable offline PWA badge for mobile arcade sessions.',
    ],
    stats: [
      { value: 'VOICE', label: 'Primary Control', accent: '#A9DDC6' },
      { value: '20+', label: 'UI Components', accent: '#F6CB43' },
      { value: '60fps', label: 'Canvas Loop', accent: '#3157D5' },
      { value: 'PWA', label: 'Mobile Ready', accent: '#F04C91' },
    ],
    learnings: [
      'Hardware APIs like microphones demand compassionate UX: clear permissions, meters, and calibration.',
      'Separating game loop physics from React state prevents frame drops during intense audio spikes.',
      'Tiny pixel-art details and juicy SFX turn a simple dodge game into something genuinely memorable.',
    ],
  },
  {
    id: 'snake-game',
    number: '04',
    date: 'NOV 2026',
    title: 'SERPENT / SNAKE GAME',
    shortTitle: 'Snake Game',
    category: 'ARCADE · VISUAL CRAFT',
    tagline:
      'A classic grid game reimagined with 4 lush glowing themes, combos, and portal wraps.',
    summary:
      'Built from scratch with React, Canvas, ambient motes, 3 speed modes (Chill, Classic, Hyper), Solid vs. Portal Wrap walls, combo timers, bonus spawns, touch D-pad, and synth audio.',
    role: 'Developer & UI Designer',
    stack: [
      'JavaScript',
      'React',
      'HTML5 Canvas',
      'Web Audio',
      'Vite',
      'FontAwesome 7',
    ],
    repoUrl: 'https://github.com/moniiv2/snake-game',
    liveUrl: 'https://snake-game-one-snowy.vercel.app',
    theme: 'yellow',
    tabColor: '#3157D5',
    tabTextColor: '#F7F6F2',
    accentColor: '#171512',
    accentTextColor: '#F6CB43',
    mockupType: 'snake',
    featuredOffset: 'md:ml-6',
    overview:
      'Every developer builds Snake once — I wanted to see how far craft and game-feel could elevate it. Serpent adds four handcrafted visual themes (Bioluminescent, Sakura Dusk, Solar Flare, Arcade CRT), floating ambient motes, decaying bonus stars every 5 foods, combo windows, and seamless Portal Wrap boundaries.',
    problem:
      'Classic browser Snake feels flat, unforgiving on mobile keyboards, and visually dated within ten seconds.',
    research: [
      'Tuned tick-speed curves across Chill (200ms), Classic (180ms), and Hyper (140ms) modes.',
      'Checked directional input buffering so rapid two-key turns never cause accidental self-collisions.',
      'Ensured touch controls feel crisp on small portrait viewports.',
    ],
    objectives: [
      'Silky visual polish with radial spotlights, dot-grid intersections, and gradient snake bodies.',
      'Meaningful replayability through combos, timed golden bonus berries, and persistent high scores.',
      'Zero external asset lag by generating sound effects and ambient motion procedurally.',
    ],
    process: [
      {
        step: '01 · Pure Grid Math',
        detail:
          'Isolated free-cell spawning and opposite-direction checks inside utils/snakeMath.js.',
      },
      {
        step: '02 · Custom Game Hook',
        detail:
          'Encapsulated loop timing, combo window (3.8s), and bonus spawns inside useSnakeGame.js.',
      },
      {
        step: '03 · 4-Theme Palette System',
        detail:
          'Architected Bioluminescent, Sakura Dusk, Solar Flare, and Arcade CRT tokens in themes.js.',
      },
      {
        step: '04 · Audio & Touch Polish',
        detail:
          'Added Web Audio chime feedback, ambient motes, localStorage scores, and TouchControls.',
      },
    ],
    wireframeNotes: [
      {
        label: '4 THEMES',
        caption: 'Neon, Sakura, Solar & CRT palettes',
        icon: 'palette',
      },
      {
        label: 'SPEEDS',
        caption: 'Chill, Classic & Hyper ramp curves',
        icon: 'bolt',
      },
      {
        label: 'PORTALS',
        caption: 'Toggle Solid Walls vs. Portal Wrap',
        icon: 'globe',
      },
      {
        label: 'COMBOS',
        caption: '3.8s chain timer & bonus stars',
        icon: 'star',
      },
    ],
    interactions: [
      'Live theme selector re-skins the board glow, snake gradient, tongue, food, and spotlight instantly.',
      'Timed golden bonus food spawns every 5 regular bites with a shrinking urgency window.',
      'Dual input support: arrow keys/WASD on desktop and crisp TouchControls on mobile.',
      'Persistent localStorage leaderboard per mode and settings memory.',
    ],
    stats: [
      { value: '04', label: 'Visual Themes', accent: '#3157D5' },
      { value: '03', label: 'Speed Modes', accent: '#F04C91' },
      { value: '20×20', label: 'Crisp Grid', accent: '#A9DDC6' },
      { value: '3.8s', label: 'Combo Window', accent: '#171512' },
    ],
    learnings: [
      'Input buffering and clear speed ramping matter more than flashy shaders for arcade satisfaction.',
      'Decoupling theme tokens lets an entire game change personality in a single click.',
      'Small ambient details — like 24 drifting background motes — make dark canvases feel alive.',
    ],
  },
];

export interface PlaygroundItem {
  id: string;
  title: string;
  tag: string;
  year: string;
  description: string;
  bg: string;
  color: string;
  rotate: number;
  repoUrl?: string;
  icon: FaIconName;
  type:
    | 'rps'
    | 'creative'
    | 'sticker-timmy'
    | 'sticker-star'
    | 'wheel'
    | 'three-toy'
    | 'github-avatar';
  details: string[];
}

export const PLAYGROUND_ITEMS: PlaygroundItem[] = [
  {
    id: 'rps-night-shift',
    title: 'RPS: Night Shift',
    tag: 'ROGUELIKE EXPERIMENT',
    year: '2026',
    description:
      'A tactical roguelike Rock Paper Scissors game against 3 adaptive boss personas (The Hothead, The Copycat, The Mind-Reader) with limited 6-card hands, ante tokens, and relic drafts.',
    bg: '#171512',
    color: '#F7F6F2',
    rotate: -2.2,
    repoUrl: 'https://github.com/moniiv2/rock-paper-scissors',
    icon: 'fire',
    type: 'rps',
    details: [
      '3 boss personas with distinct AI read patterns & Blitz Mode (4s timer).',
      'Limited 6-card hand deck with reshuffling, shields, and Heat combo multipliers.',
      'Between-stage relic drafts: Heavy Metal, Safety Scissors, Card Counter, Wild Dynamite.',
      'ZzFX synthesized arcade sound effects + TypeScript & Tailwind CSS.',
    ],
  },
  {
    id: 'creative-coding-u2l2',
    title: 'Creative Coding · U2L2',
    tag: 'GENERATIVE CANVAS',
    year: '2026',
    description:
      'Exploring mathematical drawing on the 2D HTML Canvas — crisp bounding squares, concentric circles, hairline rules, and Swiss colour experiments.',
    bg: '#F7F6F2',
    color: '#171512',
    rotate: 2.5,
    repoUrl: 'https://github.com/moniiv2/creative-coding',
    icon: 'compass',
    type: 'creative',
    details: [
      'Built directly from the moniiv2/creative-coding geometry study.',
      'Interactive remix button adds offset brutalist colour accents on click.',
      'Zero external rendering libs — pure 2D Canvas coordinate geometry.',
    ],
  },
  {
    id: 'three-paper-toy',
    title: '3D Paper Desk Toy',
    tag: 'THREE.JS SKETCH',
    year: '2026',
    description:
      'A tiny tactile Three.js playground piece! Drag or hover to spin a low-poly Swiss-brutalist paper sculpture rendered live in WebGL.',
    bg: '#3157D5',
    color: '#F7F6F2',
    rotate: -1.6,
    icon: 'cubes',
    type: 'three-toy',
    details: [
      'Real-time Three.js WebGL scene with crisp studio lighting & flat shading.',
      'Responds directly to pointer movement and respects reduced-motion preferences.',
      'Switch between playful brutalist ink palettes right in the viewer.',
    ],
  },
  {
    id: 'folder-timmy',
    title: 'Desktop Folder Art #1',
    tag: 'CUSTOM ICON STICKER',
    year: '2026',
    description:
      'One of the custom plaid-and-mascot folder icons sitting right inside my local dev workspace. Good software starts with a cosy desktop.',
    bg: '#F6CB43',
    color: '#171512',
    rotate: 3.2,
    icon: 'folder-open',
    type: 'sticker-timmy',
    details: [
      'Sourced directly from the monisola/ local workspace assets.',
      'Proof that engineering folders do not have to look boring.',
    ],
  },
  {
    id: 'the-wheel',
    title: 'The Wheel',
    tag: 'DECISION SPINNER',
    year: '2024',
    description:
      'An early JavaScript experiment built to settle indecisive moments with a playful spinning wheel and randomized picks.',
    bg: '#F04C91',
    color: '#F7F6F2',
    rotate: -2.8,
    repoUrl: 'https://github.com/moniiv2/The-Wheel',
    icon: 'star',
    type: 'wheel',
    details: [
      'Lightweight vanilla JavaScript rotation & easing logic.',
      'Fun early exploration of DOM state & celebratory UI feedback.',
    ],
  },
  {
    id: 'folder-star',
    title: 'Pink Star Folder',
    tag: 'NOTEBOOK STICKER',
    year: '2026',
    description:
      'Hand-painted yellow star on pastel pink — a tiny visual reminder to keep projects expressive and a little bit imperfect.',
    bg: '#A9DDC6',
    color: '#171512',
    rotate: 2,
    icon: 'heart',
    type: 'sticker-star',
    details: [
      'Local workspace asset from the monisola/ folder.',
      'Inspires the playful sticker-layer language throughout this portfolio.',
    ],
  },
  {
    id: 'snoopy-avatar',
    title: 'GitHub Mail Avatar',
    tag: 'PERSONAL MARK',
    year: '2025',
    description:
      'My actual GitHub profile picture — carrying a stack of love letters, which feels surprisingly accurate for someone who built a Christmas Card Generator.',
    bg: '#F7F6F2',
    color: '#171512',
    rotate: -3.4,
    repoUrl: 'https://github.com/moniiv2',
    icon: 'github',
    type: 'github-avatar',
    details: [
      'Pulled directly from @moniiv2 on GitHub.',
      'Also pops up as a circular badge inside the Hero & Contact scrapbook!',
    ],
  },
];
