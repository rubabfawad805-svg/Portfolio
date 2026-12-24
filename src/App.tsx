import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Check,
  ChevronDown,
  Copy,
  Download,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  Menu,
  X,
} from 'lucide-react';
import {
  CONFERENCES,
  CV_PDF_PATH,
  EDUCATION,
  HONORS,
  LEADERSHIP,
  PRESENTATIONS,
  PROFILE,
  PROJECTS,
  PUBLICATIONS,
  PublicationItem,
  RESEARCH_EXPERIENCE,
  SKILLS,
  TEACHING,
  TRAINING,
} from './data/portfolioData';
import { PhotoSlot } from './components/PhotoSlot';
import { TimelineGraphic } from './components/TimelineGraphic';
import { DockingChart } from './components/DockingChart';
import { BibtexModal } from './components/BibtexModal';
import { CvPdfViewer } from './components/CvPdfViewer';
import { ScrollReveal } from './components/ScrollReveal';

type SlideId = 'home' | 'publications' | 'research' | 'education' | 'achievements' | 'teaching' | 'hobbies' | 'cv';

interface LightboxItem {
  src: string;
  alt: string;
  title: string;
  caption?: string;
  lightBg?: boolean;
}

const SLIDES: { id: SlideId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'publications', label: 'Publications' },
  { id: 'research', label: 'Research' },
  { id: 'education', label: 'Education & Labs' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'teaching', label: 'Teaching' },
  { id: 'hobbies', label: 'Hobby' },
  { id: 'cv', label: 'CV' },
];

const PORTRAIT_SRC = '/assets/aistudio/WhatsApp_Image_2026-12-22_at_2.17.27_AM_a471e90e.jpeg';
const GRAPHICAL_ABSTRACT_SRC = '/assets/aistudio/Screenshot__847__dd29bc2a.png';

const RESEARCH_ITEMS = [
  {
    src: '/assets/aistudio/WhatsApp_Image_2026-12-22_at_2.17.41_AM_6122e440.jpeg',
    alt: 'Organic synthesis lab work',
    caption: 'Synthesis Lab',
    motif: 'hexagon' as const,
    fit: 'cover' as const,
    lightBg: false,
  },
  {
    src: '/assets/aistudio/Screenshot__516__cec25ad3.png',
    alt: 'Molecular docking visualization',
    caption: 'BACE-1 (5QCU) Docking Study',
    motif: 'abstract' as const,
    fit: 'cover' as const,
    lightBg: false,
  },
  {
    src: GRAPHICAL_ABSTRACT_SRC,
    alt: 'Carbon-dot nanomedicine figure',
    caption: 'Graphical Abstract',
    motif: 'network' as const,
    fit: 'contain' as const,
    lightBg: true,
  },
] as const;

const LAB_PHOTOS = [
  {
    src: '/assets/aistudio/WhatsApp_Image_2026-12-22_at_2.17.34_AM_00528a17.jpeg',
    alt: 'Capillary tubes inside melting point apparatus under warm illumination',
    label: 'Melting Point Apparatus',
    motif: 'hexagon' as const,
  },
  {
    src: '/assets/aistudio/WhatsApp_Image_2026-12-22_at_2.17.37_AM_72c54394.jpeg',
    alt: 'Borosilicate beaker mounted on laboratory water bath setup',
    label: 'Water Bath Heating',
    motif: 'abstract' as const,
  },
  {
    src: '/assets/aistudio/WhatsApp_Image_2026-12-22_at_2.57.20_AM_f6a0ab13.jpeg',
    alt: 'pH testing with litmus paper beneath a burette over a reddish-brown reaction mixture',
    label: 'pH & Litmus Testing',
    motif: 'biphenyl' as const,
  },
  {
    src: '/assets/aistudio/WhatsApp_Image_2026-12-22_at_2.57.22_AM__1__9bc13521.jpeg',
    alt: 'Round-bottom flask seated in a blue woven heating mantle',
    label: 'Heating Mantle Setup',
    motif: 'network' as const,
  },
  {
    src: '/assets/aistudio/WhatsApp_Image_2026-12-22_at_2.17.40_AM_d2a4de45.jpeg',
    alt: 'Gravity filtration collecting a golden filtrate in an Erlenmeyer flask',
    label: 'Gravity Filtration',
    motif: 'hexagon' as const,
  },
  {
    src: '/assets/aistudio/WhatsApp_Image_2026-12-22_at_2.57.21_AM_f233fec2.jpeg',
    alt: 'Graduated cylinder containing suspended crystalline precipitate',
    label: 'Crystalline Precipitate',
    motif: 'design' as const,
  },
  {
    src: '/assets/aistudio/WhatsApp_Image_2026-12-22_at_2.57.22_AM_068eaaf6.jpeg',
    alt: 'Magenta solution in a beaker next to a conductivity meter',
    label: 'Conductivity Measurement',
    motif: 'abstract' as const,
  },
  {
    src: '/assets/aistudio/WhatsApp_Image_2026-12-22_at_2.17.38_AM__1__b924821a.jpeg',
    alt: 'Amber solution with settled layer inside a 50 mL beaker',
    label: 'Two-Phase Separation',
    motif: 'biphenyl' as const,
  },
] as const;

const ACHIEVEMENT_ITEMS = [
  {
    src: '/assets/aistudio/download__3__55a6aacd.png',
    alt: 'National Science Olympiad Batch-I 2026 certificate of recognition — 2nd Position Gold Award',
    caption: 'National Chemistry Olympiad',
    motif: 'hexagon' as const,
    fit: 'contain' as const,
    lightBg: true,
  },
  {
    src: '/assets/aistudio/WhatsApp_Image_2026-12-22_at_3.17.21_AM_4b4880ea.jpeg',
    alt: 'HEC scholarship cheque awarded to Rubab Fawad',
    caption: 'HEC Scholarship Cheque',
    motif: 'design' as const,
    fit: 'cover' as const,
    lightBg: false,
  },
  {
    src: '/assets/aistudio/WhatsApp_Image_2026-12-22_at_3.18.49_AM_828b953f.jpeg',
    alt: "Prime Minister's Youth Laptop Scheme 2025 laptop and backpack",
    caption: 'Laptop Awarded',
    motif: 'network' as const,
    fit: 'cover' as const,
    lightBg: false,
  },
] as const;

const TEACHING_ITEMS = [
  {
    src: '/assets/aistudio/Screenshot__849__1226dd03.png',
    alt: 'Stanford Probability for AI Section Leader dashboard — Rubab Section',
    caption: 'Stanford Code in Place (PAI)',
    motif: 'network' as const,
    fit: 'contain' as const,
    lightBg: true,
  },
  {
    src: '/assets/aistudio/WhatsApp_Image_2026-12-22_at_3.13.07_AM_eb54ab04.jpeg',
    alt: '3D substituted biphenyl molecular model showing axial chirality and atropisomerism',
    caption: 'Stereochemistry Talk & Model',
    motif: 'biphenyl' as const,
    fit: 'cover' as const,
    lightBg: false,
  },
  {
    src: '/assets/aistudio/WhatsApp_Image_2026-12-22_at_3.02.53_AM_fadbe6b9.jpeg',
    alt: 'Decoding Nuclear and Chromatin Structure 3D outreach model display',
    caption: 'QSS & Outreach Events',
    motif: 'design' as const,
    fit: 'cover' as const,
    lightBg: false,
  },
] as const;

const PHOTOGRAPHY_SAMPLES = [
  {
    src: '/assets/aistudio/WhatsApp_Image_2026-12-22_at_2.17.25_AM__1__05563878.jpeg',
    title: 'Quiet Light',
    caption: 'Where stillness pauses long enough to be remembered.',
    alt: 'Hand silhouetted against warm glowing golden lamp light',
    motif: 'reading' as const,
  },
  {
    src: '/assets/aistudio/WhatsApp_Image_2026-12-22_at_2.17.31_AM__1__789df4ba.jpeg',
    title: 'Between Horizons',
    caption: 'Soft distances where the mind learns to wander slowly.',
    alt: 'Translucent autumn leaf held up to soft sunlight',
    motif: 'network' as const,
  },
  {
    src: '/assets/aistudio/WhatsApp_Image_2026-12-22_at_2.17.35_AM__2__37974c66.jpeg',
    title: 'Clear Reflections',
    caption: 'Ordinary light folded into small moments of wonder.',
    alt: 'Early morning sunlight pouring through a bus window onto a green road',
    motif: 'hexagon' as const,
  },
] as const;

const PHOTOGRAPHY_COLLECTIONS = [
  {
    id: 'nature',
    title: 'Nature & Landscapes',
    subtitle: 'Where quiet trails meet open sky and unhurried air.',
    motifs: ['network', 'hexagon', 'biphenyl'] as const,
    photos: [
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-22_at_2.17.28_AM__1__228ccf4c.jpeg',
        alt: 'Clear turquoise alpine lake beneath rocky mountain peaks and drifting clouds',
      },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-22_at_3.11.54_AM__1__84b0efcb.jpeg',
        alt: 'Sunlit terraced green meadow with wooden fence, tall pines, and misty ridges',
      },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-22_at_3.11.54_AM__2__4d248df9.jpeg',
        alt: 'Mountain campsite with white canvas tents beneath cloud-wrapped green peaks',
      },
    ],
  },
  {
    id: 'flora',
    title: 'Flowers & Plants',
    subtitle: 'Small, fleeting forms that bloom without asking to be seen.',
    motifs: ['hexagon', 'design', 'network'] as const,
    photos: [
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-22_at_2.17.34_AM__1__822ec62e.jpeg',
        alt: 'Bright red hibiscus flower blooming among green leaves in sunlight',
      },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-22_at_3.17.23_AM__1__5ea35116.jpeg',
        alt: 'Crimson crown-of-thorns blossoms along thorny stems at golden hour',
      },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-22_at_2.17.43_AM_066bc1e4.jpeg',
        alt: 'Botanical collage of pink hollyhocks, green buds, silver oak trunk, and nasturtium leaves',
      },
    ],
  },
  {
    id: 'monuments-architecture',
    title: 'Monuments & Architecture',
    subtitle: 'Stone, shadow, and geometry keeping watch over time.',
    motifs: ['design', 'reading', 'abstract'] as const,
    photos: [
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-22_at_3.17.22_AM__1__1df8a5cb.jpeg',
        alt: 'Illuminated historic frescoed archway and minaret against a deep evening sky',
      },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-22_at_3.17.23_AM_772cd355.jpeg',
        alt: 'Intricate geometric fresco dome ceiling with blue calligraphic medallion',
      },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-22_at_3.17.22_AM_a8c474ce.jpeg',
        alt: 'Moody interior hall of painted floral arches and Arabic calligraphy',
      },
    ],
  },
  {
    id: 'people',
    title: 'People & Everyday Life',
    subtitle: 'Brief, passing frames of warmth, motion, and shared stories.',
    motifs: ['puzzles', 'network', 'reading'] as const,
    photos: [
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-22_at_2.17.29_AM_c3f538d5.jpeg',
        alt: 'Golden blooming amaltas tree arching above a blue patterned umbrella',
      },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-22_at_2.17.28_AM_40f57072.jpeg',
        alt: 'Group of travelers gathered along the shore of a turquoise alpine lake',
      },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-22_at_2.17.25_AM__2__ffcc1b1c.jpeg',
        alt: 'Cluster of bright orange shelf fungi climbing a sunlit Bauhinia variegata trunk',
      },
    ],
  },
  {
    id: 'nights-sunsets',
    title: 'Nights & Sunsets',
    subtitle: 'The sky exhaling into amber, indigo, and evening calm.',
    motifs: ['abstract', 'design', 'biphenyl'] as const,
    photos: [
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-22_at_2.17.41_AM__1__3128716f.jpeg',
        alt: 'Green tree canopy illuminated from below by a bright night lamp against dark indigo sky',
      },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-22_at_2.17.30_AM_d2ee9ea4.jpeg',
        alt: 'Warm golden sunset glow filtering low across green clover and autumn leaves',
      },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-22_at_3.18.49_AM__2__18ccfe11.jpeg',
        alt: 'Rippled mackerel cloud sky stretching above bare winter branches and a quiet rooftop',
      },
    ],
  },
] as const;

const ADVENTURE_ITEMS = [
  {
    src: '/assets/aistudio/WhatsApp_Image_2026-12-22_at_2.17.26_AM__1__3c5158ce.jpeg',
    alt: 'Rubab pausing inside a rocky trail cavern while traveling',
    caption: 'Traveling — Leaving familiar maps for wider views.',
    motif: 'network' as const,
  },
  {
    src: '/assets/aistudio/WhatsApp_Image_2026-12-22_at_2.17.27_AM__2__8d45e452.jpeg',
    alt: 'Rubab riding a horse across a green mountain meadow with towering peaks behind',
    caption: 'Riding — Open meadows, steady wind, and clear thoughts.',
    motif: 'biphenyl' as const,
  },
  {
    src: '/assets/aistudio/WhatsApp_Image_2026-12-22_at_2.17.22_AM_1f153a0b.jpeg',
    alt: 'Rubab examining a detailed white architectural scale model in a museum',
    caption: 'Exploring — Curiosity carried beyond the routine.',
    motif: 'design' as const,
  },
] as const;

const OBSESSIONS_TEXT =
  'Research and innovation, reading (webtoons, novels, fiction, and psychology), traveling, riding, photography, badminton, exploring new places, organic synthesis, and computational drug discovery.';

const FAVORITE_QUOTE =
  '“Nothing in life is to be feared, it is only to be understood. Now is the time to understand more, so that we may fear less.” — Marie Curie';

const ARCHIVE_PHOTO_COUNT = PHOTOGRAPHY_COLLECTIONS.reduce((sum, c) => sum + c.photos.length, 0);

export default function App() {
  const [activeSlide, setActiveSlide] = useState<SlideId>('home');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);
  const [doiCopied, setDoiCopied] = useState(false);
  const [copiedLink, setCopiedLink] = useState<'linkedin' | 'github' | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeBibtex, setActiveBibtex] = useState<PublicationItem | null>(null);
  const [lightboxItems, setLightboxItems] = useState<LightboxItem[] | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [showPhotoArchive, setShowPhotoArchive] = useState(false);
  const [privacyVeil, setPrivacyVeil] = useState(false);

  const archiveTopRef = useRef<HTMLDivElement | null>(null);
  const veilTimerRef = useRef<number | null>(null);

  const lightboxRef = useRef<HTMLDivElement | null>(null);
  const lightboxCloseBtnRef = useRef<HTMLButtonElement | null>(null);
  const isLightboxOpen = lightboxIndex !== null && Boolean(lightboxItems?.[lightboxIndex]);

  // Lock scroll, manage keyboard navigation, and trap focus inside the lightbox
  useEffect(() => {
    if (!isLightboxOpen || !lightboxItems || lightboxItems.length === 0) return;
    const prevFocused = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    lightboxCloseBtnRef.current?.focus();

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
        setLightboxItems(null);
        return;
      }
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % lightboxItems.length));
        return;
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + lightboxItems.length) % lightboxItems.length
        );
        return;
      }
      if (e.key === 'Tab' && lightboxRef.current) {
        const focusables = lightboxRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey) {
          if (document.activeElement === first || !lightboxRef.current.contains(document.activeElement)) {
            e.preventDefault();
            last.focus();
          }
        } else if (document.activeElement === last || !lightboxRef.current.contains(document.activeElement)) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
      prevFocused?.focus?.();
    };
  }, [isLightboxOpen, lightboxItems]);

  const openLightbox = (items: LightboxItem[], index: number) => {
    setLightboxItems(items);
    setLightboxIndex(index);
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
    setLightboxItems(null);
  };

  const goToSlide = (id: SlideId) => {
    setActiveSlide(id);
    setMobileMenuOpen(false);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Update active navigation item automatically while scrolling
  useEffect(() => {
    const ids = SLIDES.map((s) => s.id);
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (elements.length === 0 || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target.id) {
          setActiveSlide(visible[0].target.id as SlideId);
        }
      },
      { rootMargin: '-12% 0px -65% 0px', threshold: 0.01 }
    );

    for (const el of elements) observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Track reading progress bar and back-to-top visibility
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
      setScrollProgress(pct);
      setShowBackToTop(scrollTop > 420);
      if (scrollTop < 40) {
        setActiveSlide('home');
      } else if (docHeight > 0 && scrollTop >= docHeight - 24) {
        setActiveSlide('cv');
      }
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile navigation drawer with Escape key
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  // Deter casual right-click saving, drag-saving, copy/cut/save/print shortcuts,
  // and add best-effort screenshot deterrence (PrintScreen & hidden-tab veil).
  // (Programmatic Copy Email, Copy DOI, Cite, and Download CV remain active.)
  useEffect(() => {
    const prevent = (e: Event) => {
      e.preventDefault();
    };
    const triggerVeil = (durationMs = 1600) => {
      setPrivacyVeil(true);
      if (veilTimerRef.current !== null) {
        window.clearTimeout(veilTimerRef.current);
      }
      veilTimerRef.current = window.setTimeout(() => {
        setPrivacyVeil(false);
        veilTimerRef.current = null;
      }, durationMs);
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'PrintScreen') {
        e.preventDefault();
        navigator.clipboard?.writeText?.('').catch(() => {});
        triggerVeil(1800);
        return;
      }
      const mod = e.ctrlKey || e.metaKey;
      if (!mod) return;
      const key = e.key.toLowerCase();
      if (key === 'c' || key === 'x' || key === 's' || key === 'u' || key === 'p') {
        e.preventDefault();
        if (key === 'p') triggerVeil(1200);
      }
    };
    const handleKeyUp = (e: KeyboardEvent) => {
      if (e.key === 'PrintScreen') {
        navigator.clipboard?.writeText?.('').catch(() => {});
        triggerVeil(1800);
      }
    };
    const handleVisibility = () => {
      if (document.hidden) {
        setPrivacyVeil(true);
      } else {
        setPrivacyVeil(false);
      }
    };
    document.addEventListener('contextmenu', prevent);
    document.addEventListener('dragstart', prevent);
    document.addEventListener('copy', prevent);
    document.addEventListener('cut', prevent);
    document.addEventListener('visibilitychange', handleVisibility);
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    return () => {
      document.removeEventListener('contextmenu', prevent);
      document.removeEventListener('dragstart', prevent);
      document.removeEventListener('copy', prevent);
      document.removeEventListener('cut', prevent);
      document.removeEventListener('visibilitychange', handleVisibility);
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      if (veilTimerRef.current !== null) {
        window.clearTimeout(veilTimerRef.current);
      }
    };
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setEmailCopied(true);
      window.setTimeout(() => setEmailCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const copyDoi = async (doi: string) => {
    try {
      await navigator.clipboard.writeText(doi);
      setDoiCopied(true);
      window.setTimeout(() => setDoiCopied(false), 2000);
    } catch {
      setDoiCopied(false);
    }
  };

  const copyProfileLink = async (key: 'linkedin' | 'github', url: string) => {
    try {
      await navigator.clipboard.writeText(url);
      setCopiedLink(key);
      window.setTimeout(() => setCopiedLink((prev) => (prev === key ? null : prev)), 2000);
    } catch {
      setCopiedLink(null);
    }
  };

  const capstoneReportUrl =
    PROJECTS.find((p) => p.id === 'drug-discovery-pipeline')?.links.find(
      (l) => l.label === 'Report PDF'
    )?.url ?? '';
  const nanomedSlidesUrl =
    PRESENTATIONS.find((p) => p.title.includes('Carbon Dot'))?.link.url ?? '';
  const biphenylTalkUrl =
    PRESENTATIONS.find((p) => p.title.includes('Biphenyl'))?.link.url ?? '';

  return (
    <div className="min-h-screen bg-canvas text-ink flex flex-col md:flex-row">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:bg-ink focus:text-white focus:px-4 focus:py-2 focus:font-times focus:text-[15px] focus:shadow-lg"
      >
        Skip to main content
      </a>

      {/* Razor-thin Burgundy reading progress bar across the top */}
      <div
        aria-hidden="true"
        className="print:hidden fixed top-0 left-0 md:left-[240px] lg:left-[265px] right-0 h-[3px] z-50 pointer-events-none bg-transparent"
      >
        <div
          className="h-full bg-accent origin-left transition-transform duration-150 ease-out"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>

      {/* Mobile-only compact sticky top navigation bar */}
      <header className="print:hidden md:hidden sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-rule">
        <div className="flex h-16 items-center justify-between gap-4 px-5">
          <button
            type="button"
            onClick={() => goToSlide('home')}
            className="font-times text-[20px] font-bold tracking-[0.02em] text-ink hover:text-accent transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Rubab <span className="text-accent">FAWAD</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="p-2 text-ink hover:text-accent cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <nav
            className="border-t border-sidebar-rule bg-sidebar px-5 py-4 space-y-1 font-times text-[17px]"
            aria-label="Mobile page sections"
          >
            {SLIDES.map((slide) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => goToSlide(slide.id)}
                aria-current={activeSlide === slide.id ? 'location' : undefined}
                className={`block w-full text-left py-2 border-l-[4px] pl-3 cursor-pointer transition-colors ${
                  activeSlide === slide.id
                    ? 'border-accent bg-white text-ink font-bold'
                    : 'border-transparent text-white/85 hover:text-white hover:bg-white/10'
                }`}
              >
                {slide.label}
              </button>
            ))}
          </nav>
        )}
      </header>

      {/* Desktop sticky left-side navigation rail */}
      <aside
        aria-label="Sidebar navigation"
        className="print:hidden hidden md:flex md:w-[240px] lg:w-[265px] shrink-0 sticky top-0 h-screen border-r border-sidebar-rule bg-sidebar text-white flex-col justify-between overflow-y-auto"
      >
        <div>
          <button
            type="button"
            onClick={() => goToSlide('home')}
            className="block w-full text-left cursor-pointer group bg-white px-7 lg:px-9 pt-9 pb-6 border-b-[3px] border-accent"
          >
            <div className="font-times text-[30px] lg:text-[34px] font-bold leading-[1.06] tracking-[0.015em] text-ink group-hover:text-accent transition-colors">
              Rubab
              <span className="block text-accent tracking-[0.05em] group-hover:text-ink transition-colors">
                FAWAD
              </span>
            </div>
            <p className="mt-2 font-times text-[14.5px] italic text-ink-secondary leading-snug">
              Chemistry &amp; AI
            </p>
          </button>

          <div className="px-7 lg:px-9 pt-6">
            <nav className="flex flex-col space-y-1.5 font-times" aria-label="Page sections">
              {SLIDES.slice(0, SLIDES.length - 1).map((slide, idx) => {
                const isActive = activeSlide === slide.id;
                const num = String(idx + 1).padStart(2, '0');
                return (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => goToSlide(slide.id)}
                    aria-current={isActive ? 'location' : undefined}
                    className={`group/nav w-full text-left py-2.5 text-[17.5px] lg:text-[18.5px] flex items-center gap-3 cursor-pointer border-l-[4px] pl-3.5 -ml-[4px] transition-all duration-200 ease-out ${
                      isActive
                        ? 'border-accent bg-white text-ink font-bold shadow-sm'
                        : 'border-transparent text-white/85 hover:text-white hover:bg-white/10 hover:border-white/40 hover:translate-x-1'
                    }`}
                  >
                    <span
                      className={`font-mono text-[11px] tabular-nums transition-colors ${
                        isActive ? 'text-accent font-semibold' : 'text-white/65 group-hover/nav:text-accent-light'
                      }`}
                    >
                      {num}
                    </span>
                    <span>{slide.label}</span>
                  </button>
                );
              })}

              <div className="pt-4 mt-3 border-t border-sidebar-rule">
                <button
                  type="button"
                  onClick={() => goToSlide('cv')}
                  aria-current={activeSlide === 'cv' ? 'location' : undefined}
                  className={`w-full text-center font-times text-[16.5px] px-4 py-2.5 transition-colors cursor-pointer tracking-[0.02em] ${
                    activeSlide === 'cv'
                      ? 'bg-white text-ink font-bold border-l-[4px] border-accent shadow-sm'
                      : 'bg-accent text-white border border-white/25 hover:bg-white hover:text-ink'
                  }`}
                >
                  Curriculum Vitae (CV)
                </button>
              </div>
            </nav>
          </div>
        </div>

        <div className="mx-7 lg:mx-9 mb-10 pt-7 border-t border-sidebar-rule space-y-3.5">
          <div className="flex items-center gap-2.5" aria-label="Sidebar academic links">
            <a
              href={`mailto:${PROFILE.email}`}
              title="Email"
              aria-label="Email Rubab Fawad"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/15 border border-white/25 text-white hover:bg-white hover:text-ink transition-colors"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              title="LinkedIn"
              aria-label="LinkedIn profile"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/15 border border-white/25 text-white hover:bg-white hover:text-ink transition-colors"
            >
              <Linkedin className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              title="GitHub"
              aria-label="GitHub profile"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/15 border border-white/25 text-white hover:bg-white hover:text-ink transition-colors"
            >
              <Github className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
          <div className="font-times text-[14px] text-white/85 leading-relaxed">
            <div className="flex items-center gap-2">
              <a
                href={`mailto:${PROFILE.email}`}
                className="truncate hover:text-white transition-colors"
              >
                {PROFILE.email}
              </a>
              <button
                type="button"
                onClick={copyEmail}
                title={emailCopied ? 'Copied!' : 'Copy email address'}
                aria-label="Copy email address"
                className="shrink-0 inline-flex items-center justify-center p-1 text-white/65 hover:text-white transition-colors cursor-pointer"
              >
                {emailCopied ? (
                  <Check className="w-3.5 h-3.5 text-accent-light" aria-hidden="true" />
                ) : (
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                )}
              </button>
            </div>
            <a
              href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
              className="block mt-0.5 tabular-nums hover:text-white transition-colors"
            >
              {PROFILE.phone}
            </a>
            <div className="mt-2 pt-2 border-t border-sidebar-rule/70 flex items-center gap-3 text-[13px] text-white/80">
              <button
                type="button"
                onClick={() => copyProfileLink('linkedin', PROFILE.linkedin)}
                title={copiedLink === 'linkedin' ? 'LinkedIn copied!' : 'Copy LinkedIn URL'}
                aria-label="Copy LinkedIn URL"
                className="inline-flex items-center gap-1 hover:text-white transition-colors cursor-pointer"
              >
                <span>{copiedLink === 'linkedin' ? 'Copied' : 'LinkedIn'}</span>
                {copiedLink === 'linkedin' ? (
                  <Check className="w-3 h-3 text-accent-light" aria-hidden="true" />
                ) : (
                  <Copy className="w-3 h-3 text-white/65" aria-hidden="true" />
                )}
              </button>
              <span aria-hidden="true" className="text-white/35">·</span>
              <button
                type="button"
                onClick={() => copyProfileLink('github', PROFILE.github)}
                title={copiedLink === 'github' ? 'GitHub copied!' : 'Copy GitHub URL'}
                aria-label="Copy GitHub URL"
                className="inline-flex items-center gap-1 hover:text-white transition-colors cursor-pointer"
              >
                <span>{copiedLink === 'github' ? 'Copied' : 'GitHub'}</span>
                {copiedLink === 'github' ? (
                  <Check className="w-3 h-3 text-accent-light" aria-hidden="true" />
                ) : (
                  <Copy className="w-3 h-3 text-white/65" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </div>
      </aside>

      <div className="flex-1 min-w-0 flex flex-col">
        <main id="main-content" className="flex-1 w-full">
          {/* ================= SECTION 1: HOME ================= */}
          <div id="home" className="scroll-mt-20 md:scroll-mt-8 font-times">
            <section className="mx-auto max-w-[1060px] px-6 sm:px-10 lg:px-14 pt-8 pb-8 sm:pt-12 sm:pb-10">
              <div className="hero-fade flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b-2 border-ink">
                <div>
                  <p className="md:hidden text-[13.5px] font-bold uppercase tracking-[0.1em] text-accent mb-1">
                    Rubab Fawad
                  </p>
                  <h1 className="text-[32px] sm:text-[42px] font-bold tracking-[0.015em] leading-[1.1] text-ink">
                    Prospective Graduate Student
                  </h1>
                  <p className="mt-1.5 text-[18px] sm:text-[20px] italic text-accent">
                    Chemistry &amp; AI · Quaid-i-Azam University, Islamabad
                  </p>
                  <p className="mt-0.5 text-[15px] sm:text-[15.5px] italic text-ink-secondary">
                    Pakistan’s top-ranked public research university (QS World University Rankings)
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 shrink-0 font-times">
                  <button
                    type="button"
                    onClick={copyEmail}
                    className="inline-flex items-center gap-2 border border-ink px-4 py-2 text-[15.5px] text-ink hover:bg-surface-muted transition-colors cursor-pointer"
                  >
                    {emailCopied ? (
                      <>
                        <Check className="w-4 h-4 text-accent" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" aria-hidden="true" />
                        <span>Copy Email</span>
                      </>
                    )}
                  </button>
                  <a
                    href={CV_PDF_PATH}
                    download="Rubab_Fawad_CV.pdf"
                    className="inline-flex items-center gap-2 bg-ink px-4 py-2 text-[15.5px] text-white hover:bg-accent transition-colors"
                  >
                    <Download className="w-4 h-4" aria-hidden="true" />
                    <span>Download CV</span>
                  </a>
                </div>
              </div>

              {/* Portrait placed side by side with About Me */}
              <div className="hero-fade hero-fade-delay-1 mt-9 grid grid-cols-1 md:grid-cols-[260px_1fr] gap-8 sm:gap-11 items-start md:items-stretch">
                <div className="mx-auto md:mx-0 w-[225px] sm:w-[260px] shrink-0 border-2 border-ink p-1.5 bg-white shadow-sm self-start">
                  <PhotoSlot
                    alt="Portrait of Rubab Fawad"
                    variant="portrait"
                    aspectClass="aspect-[4/5]"
                    priority
                    defaultSrc={PORTRAIT_SRC}
                    onOpenLightbox={() =>
                      openLightbox(
                        [{ src: PORTRAIT_SRC, alt: 'Portrait of Rubab Fawad', title: 'Rubab Fawad' }],
                        0
                      )
                    }
                  />
                </div>

                <div className="flex flex-col justify-between">
                  <div>
                    <h2 className="subhead-accent text-[18px]">About Me</h2>

                  <div className="mt-4 space-y-3.5 text-[17.5px] sm:text-[18px] leading-[1.68] text-ink-secondary">
                    <p>
                      I am a <strong className="font-bold text-ink">prospective graduate student</strong> and Organic Chemistry graduate from Quaid-i-Azam University (QAU), Islamabad. My work sits at the intersection of{' '}
                      <strong className="font-bold text-ink">
                        organic synthesis, computer-aided drug design (CADD), and carbon-dot nanomedicine
                      </strong>
                      , focusing on molecular docking, ADMET profiling, and AI-assisted modeling.
                    </p>

                    <p>
                      I completed an intensive two-semester Advanced Organic Synthesis Lab, interned at The Insilico Lab and the Multiomics Global Research Community, and taught <em>Probability for AI</em> at Stanford Code in Place. I am eager to collaborate on research bridging experimental chemistry, computation, and real-world impact.
                    </p>
                  </div>
                  </div>

                  <div className="print:hidden mt-5 flex justify-end">
                    <button
                      type="button"
                      onClick={() => goToSlide('cv')}
                      className="group inline-flex items-center gap-1.5 font-times text-[16px] font-bold text-accent underline decoration-accent/60 underline-offset-4 hover:text-ink hover:decoration-ink transition-colors cursor-pointer"
                    >
                      <span>See CV</span>
                      <ArrowRight
                        className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </div>
              </div>

              {/* Clickable Highlights cards in a balanced 4×2 Navy / Burgundy checkerboard */}
              <div className="mt-10 pt-6 border-t border-rule/80">
                <h2 className="subhead-accent mb-4">Highlights</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-3.5">
                  {[
                    {
                      value: PROFILE.highlights[0].value,
                      label: PROFILE.highlights[0].label,
                      actionLabel: 'Education & labs',
                      isBurgundy: false,
                      targetId: 'education',
                    },
                    {
                      value: PROFILE.highlights[1].value,
                      label: PROFILE.highlights[1].label,
                      actionLabel: 'View publication',
                      isBurgundy: true,
                      targetId: 'publications',
                    },
                    {
                      value: PROFILE.highlights[2].value,
                      label: PROFILE.highlights[2].label,
                      actionLabel: 'See Olympiad',
                      isBurgundy: false,
                      targetId: 'honor-olympiad',
                    },
                    {
                      value: PROFILE.highlights[3].value,
                      label: PROFILE.highlights[3].label,
                      actionLabel: 'See teaching',
                      isBurgundy: true,
                      targetId: 'teaching',
                    },
                    {
                      value: PROFILE.highlights[4].value,
                      label: PROFILE.highlights[4].label,
                      actionLabel: 'See CS50x',
                      isBurgundy: true,
                      targetId: 'honor-harvard',
                    },
                    {
                      value: PROFILE.highlights[5].value,
                      label: PROFILE.highlights[5].label,
                      actionLabel: 'See scholarship',
                      isBurgundy: false,
                      targetId: 'honor-scholarship',
                    },
                    {
                      value: PROFILE.highlights[6].value,
                      label: PROFILE.highlights[6].label,
                      actionLabel: 'See IELTS',
                      isBurgundy: true,
                      targetId: 'honor-ielts',
                    },
                    {
                      value: PROFILE.highlights[7].value,
                      label: PROFILE.highlights[7].label,
                      actionLabel: 'See research',
                      isBurgundy: false,
                      targetId: 'research',
                    },
                  ].map((item, idx) => (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => {
                        const el = document.getElementById(item.targetId);
                        if (el) {
                          el.scrollIntoView({
                            behavior: 'smooth',
                            block: item.targetId.startsWith('honor-') ? 'center' : 'start',
                          });
                        }
                      }}
                      style={{ animationDelay: `${110 + idx * 55}ms` }}
                      className={`at-glance-card group text-left flex flex-col justify-between px-4 py-4 border-t-[3px] shadow-sm transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:shadow-lg cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                        item.isBurgundy
                          ? 'bg-accent text-white border-t-[#e8b4be] hover:bg-accent-hover'
                          : 'bg-sidebar text-white border-t-accent hover:bg-ink'
                      }`}
                    >
                      <div>
                        <div className="text-[20px] sm:text-[21px] font-bold tracking-[0.005em] leading-[1.24] text-white tabular-nums">
                          {item.value}
                        </div>
                        <div className="mt-1.5 text-[14.5px] italic leading-snug text-white/90">
                          {item.label}
                        </div>
                      </div>
                      <div className="mt-4 pt-2.5 border-t border-white/20 flex items-center justify-between text-[13.5px] tracking-[0.02em] text-white/85 group-hover:text-white transition-colors">
                        <span>{item.actionLabel}</span>
                        <ArrowRight
                          className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Favorite Quote featured right after Highlights */}
              <div className="hero-fade hero-fade-delay-2 mt-9 pt-6 border-t border-rule/80">
                <h2 className="subhead-accent mb-3.5">Favorite Quote</h2>
                <blockquote className="border-l-[3px] border-accent pl-5 py-1.5 text-[18.5px] sm:text-[20px] italic leading-[1.68] text-ink">
                  {FAVORITE_QUOTE}
                </blockquote>
              </div>

              {/* Prior research experience row */}
              <div className="hero-fade hero-fade-delay-2 mt-7 pt-5 border-t border-rule/80 text-center space-y-1.5">
                <p className="text-[15.5px] sm:text-[16.5px] text-ink-secondary">
                  <span className="font-bold text-ink">Areas I’ve Worked In:</span>{' '}
                  {PROFILE.interests.map((interest, idx) => (
                    <React.Fragment key={interest}>
                      <span className="italic">{interest}</span>
                      {idx < PROFILE.interests.length - 1 && (
                        <span className="mx-2 text-accent" aria-hidden="true">·</span>
                      )}
                    </React.Fragment>
                  ))}
                </p>
                <p className="text-[14.5px] sm:text-[15px] italic text-ink-muted">
                  Open to exploring adjacent, interdisciplinary, and emerging research directions beyond these areas.
                </p>
              </div>

              {/* Academic Timeline below Favorite Quote and Areas I've Worked In */}
              <ScrollReveal className="mt-9 pt-6 border-t border-rule/80">
                <TimelineGraphic />
              </ScrollReveal>
            </section>
          </div>

          {/* ================= PUBLICATIONS & PRESENTATIONS (tinted band) ================= */}
          <section
            id="publications"
            className="w-full bg-band-tint border-y border-rule/80 scroll-mt-20 md:scroll-mt-8 font-times"
          >
            <div className="mx-auto max-w-[1060px] px-6 sm:px-10 lg:px-14 pt-13 pb-13">
              <ScrollReveal>
                <h2 className="text-[30px] sm:text-[38px] font-bold tracking-[0.015em] text-ink">
                  Publications &amp; Presentations
                </h2>
                <p className="mt-2 text-[17px] sm:text-[18px] italic text-ink-muted">
                  Peer-reviewed publication, technical report, and recorded academic talks.
                </p>
                <div className="section-rule-draw mt-5" aria-hidden="true" />
              </ScrollReveal>

              <ScrollReveal className="mt-9">
                <div>
                  <h3 className="subhead-accent">Peer-Reviewed Publication (2026)</h3>

                  <ul className="academic-list mt-4 space-y-4 text-[17px] sm:text-[17.5px] leading-[1.65] text-ink">
                    {PUBLICATIONS.map((pub) => (
                      <li key={pub.id} className="space-y-1">
                        <div>
                          <a
                            href={pub.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="editorial-link text-ink font-bold"
                          >
                            {pub.title.replace(/\.$/, '')}
                          </a>
                        </div>
                        <p className="text-[16px] text-ink-secondary">
                          <strong className="font-bold text-ink">{pub.authorHighlight}</strong>
                          {pub.authorsAfter} ({pub.year}). <em>{pub.journal}</em>, {pub.publisher}
                          {pub.articleNumber ? `, Article ${pub.articleNumber}` : ''}.{' '}
                          <span className="font-semibold text-accent">
                            {pub.articleType} · {pub.quartile} · IF {pub.impactFactor}
                          </span>
                        </p>
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[14.5px] pt-0.5">
                          <a
                            href={pub.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="editorial-link text-ink"
                          >
                            ScienceDirect <span className="font-mono text-[12px] text-ink-muted">[Paper]</span>
                          </a>
                          {pub.doi && (
                            <span className="inline-flex items-center gap-1">
                              <a
                                href={`https://doi.org/${pub.doi}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="editorial-link text-ink"
                              >
                                DOI <span className="font-mono text-[12px] text-ink-muted">[{pub.doi}]</span>
                              </a>
                              <button
                                type="button"
                                onClick={() => copyDoi(pub.doi!)}
                                title={doiCopied ? 'DOI copied!' : 'Copy DOI'}
                                aria-label="Copy DOI"
                                className="print:hidden inline-flex items-center justify-center p-1 text-ink-muted hover:text-accent transition-colors cursor-pointer"
                              >
                                {doiCopied ? (
                                  <Check className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
                                ) : (
                                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                                )}
                              </button>
                            </span>
                          )}
                          <button
                            type="button"
                            onClick={() => setActiveBibtex(pub)}
                            aria-haspopup="dialog"
                            title="Copy BibTeX or APA citation"
                            className="editorial-link text-ink cursor-pointer"
                          >
                            Cite <span className="font-mono text-[12px] text-ink-muted">[BibTeX / APA]</span>
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              openLightbox(
                                [
                                  {
                                    src: GRAPHICAL_ABSTRACT_SRC,
                                    alt: 'Carbon-dot nanomedicine graphical abstract',
                                    title: 'Graphical Abstract',
                                    caption: 'Carbon dot–based nanomedicine in breast cancer (JDDST, Elsevier, 2026)',
                                    lightBg: true,
                                  },
                                ],
                                0
                              )
                            }
                            className="editorial-link text-ink cursor-pointer"
                          >
                            Graphical Abstract <span className="font-mono text-[12px] text-ink-muted">[Figure]</span>
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-10 border-t border-rule/80 pt-8">
                  <h3 className="subhead-accent">Presentations &amp; Reports (2026)</h3>

                  <ul className="academic-list mt-4 space-y-3 text-[17px] sm:text-[17.5px] leading-[1.62] text-ink">
                    {biphenylTalkUrl && (
                      <li>
                        <a
                          href={biphenylTalkUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="editorial-link text-ink font-medium"
                        >
                          Stereochemical Analysis of Substituted Biphenyl (Oral Presentation &amp; 3D Model)
                        </a>
                        , <em>QAU</em>, Jun 2026{' '}
                        <span className="font-mono text-[12px] text-ink-muted">[Video]</span>
                      </li>
                    )}
                    {capstoneReportUrl && (
                      <li>
                        <a
                          href={capstoneReportUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="editorial-link text-ink font-medium"
                        >
                          Structure-Based Drug Screening Against BACE-1 (PDB: 5QCU) — Capstone Report
                        </a>
                        , <em>The Insilico Lab</em>, Apr 2026{' '}
                        <span className="font-mono text-[12px] text-ink-muted">[PDF]</span>{' '}
                        <span className="text-[14.5px] italic text-ink-muted">
                          (same capstone report linked in Research &amp; Projects)
                        </span>
                      </li>
                    )}
                    {nanomedSlidesUrl && (
                      <li>
                        <a
                          href={nanomedSlidesUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="editorial-link text-ink font-medium"
                        >
                          Carbon Dot–Based Nanomedicine for Breast Cancer Applications (Proposal Talk)
                        </a>
                        , <em>Multiomics Global Research Community</em>, Mar 2026{' '}
                        <span className="font-mono text-[12px] text-ink-muted">[Slides]</span>
                      </li>
                    )}
                  </ul>
                </div>
              </ScrollReveal>
            </div>
          </section>

          {/* ================= SECTION 2: RESEARCH ================= */}
          <section className="w-full bg-white">
            <div id="research" className="scroll-mt-20 md:scroll-mt-8 mx-auto max-w-[1060px] px-6 sm:px-10 lg:px-14 pt-13 pb-14">
              <ScrollReveal>
                <h2 className="text-[30px] sm:text-[38px] font-bold tracking-[0.015em] text-ink">
                  Research &amp; Projects
                </h2>
                <p className="mt-2 text-[17px] sm:text-[18px] italic text-ink-muted">
                  Computational drug design, nanomedicine, synthetic organic chemistry, and applied AI.
                </p>
                <div className="section-rule-draw mt-5" aria-hidden="true" />

                <div className="stagger-grid mt-9 grid grid-cols-1 sm:grid-cols-3 gap-5">
                  {RESEARCH_ITEMS.map((item, idx) => (
                    <figure key={item.caption}>
                      <PhotoSlot
                        alt={item.alt}
                        variant={item.motif}
                        aspectClass="aspect-[4/3]"
                        fit={item.fit}
                        defaultSrc={item.src}
                        onOpenLightbox={() =>
                          openLightbox(
                            RESEARCH_ITEMS.map((r) => ({
                              src: r.src,
                              alt: r.alt,
                              title: r.caption,
                              lightBg: r.lightBg,
                            })),
                            idx
                          )
                        }
                      />
                      <figcaption className="mt-2.5 text-[14.5px] italic text-ink-muted">
                        {item.caption}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </ScrollReveal>

              <div className="mt-12 border-t border-rule pt-8 space-y-10 text-[17px] leading-[1.72] text-ink-secondary">
                <ScrollReveal>
                  <div>
                    <h3 className="subhead-accent mb-6">Research Experience</h3>

                    <div className="space-y-9">
                      {RESEARCH_EXPERIENCE.map((item) => (
                        <article key={item.id}>
                          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-x-6 gap-y-0.5">
                            <h4 className="text-[17.5px] font-semibold text-ink">
                              {item.organization} — {item.role}
                            </h4>
                            <span className="shrink-0 sm:min-w-[118px] sm:text-right font-times text-[14.5px] italic text-ink-muted tabular-nums">
                              {item.period}
                            </span>
                          </div>
                          <p className="text-[14.5px] italic text-ink-muted mt-0.5">{item.location}</p>
                          <p className="mt-3">{item.summary}</p>
                          <ul className="academic-list mt-3 space-y-1.5">
                            {item.highlights.map((h, i) => (
                              <li key={i}>{h}</li>
                            ))}
                          </ul>
                          {item.id === 'insilico-lab' && <DockingChart />}
                          <p className="mt-3 space-x-4 text-[14.5px]">
                            {item.links.map((l) => (
                              <a
                                key={l.url}
                                href={l.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="editorial-link text-ink"
                              >
                                {l.label}
                              </a>
                            ))}
                          </p>
                        </article>
                      ))}
                    </div>
                  </div>
                </ScrollReveal>

                <ScrollReveal>
                  <div className="border-t border-rule pt-8">
                    <h3 className="subhead-accent mb-5">International Hackathon Projects</h3>
                    <ul className="academic-list space-y-5">
                      {PROJECTS.map((proj) => (
                        <li
                          key={proj.id}
                          className="border-b border-rule/55 pb-5 last:border-b-0 last:pb-0 space-y-1.5"
                        >
                          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-x-6 gap-y-0.5">
                            <h4 className="text-[17px] font-semibold text-ink">
                              {proj.title}
                            </h4>
                            <span className="shrink-0 font-times text-[14px] italic text-ink-muted">
                              {proj.tools.join(' · ')}
                            </span>
                          </div>
                          <p className="text-[16.5px] leading-[1.66] text-ink-secondary">
                            {proj.description}
                          </p>
                          <p className="pt-0.5 flex flex-wrap gap-x-4 gap-y-1 text-[14.5px]">
                            {proj.links.map((l) => (
                              <a
                                key={l.url}
                                href={l.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="editorial-link text-ink"
                              >
                                {l.label}
                              </a>
                            ))}
                          </p>
                        </li>
                      ))}
                    </ul>
                  </div>
                </ScrollReveal>

                <ScrollReveal>
                  <div className="border-t border-rule pt-8">
                    <h3 className="subhead-accent mb-5">Skills &amp; Technical Tools</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                      {SKILLS.map((s) => (
                        <div key={s.group} className="pt-3.5 border-t border-rule/80">
                          <h4 className="font-semibold text-ink text-[16.5px]">{s.group}</h4>
                          <p className="mt-1.5 text-[16px] leading-relaxed text-ink-secondary">{s.items}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </ScrollReveal>
              </div>
            </div>
          </section>

          {/* ================= SECTION 3: EDUCATION & LAB GALLERY ================= */}
          <section
            id="education"
            className="w-full bg-band-tint border-y border-rule/80 scroll-mt-20 md:scroll-mt-8 font-times"
          >
            <div className="mx-auto max-w-[1060px] px-6 sm:px-10 lg:px-14 pt-13 pb-14">
              <ScrollReveal>
                <h2 className="text-[30px] sm:text-[38px] font-bold tracking-[0.015em] text-ink">
                  Education &amp; Lab Gallery
                </h2>
                <p className="mt-2 text-[17px] sm:text-[18px] italic text-ink-muted">
                  Undergraduate academic training, honors standing, and advanced organic synthesis laboratories.
                </p>
                <div className="section-rule-draw mt-5" aria-hidden="true" />
              </ScrollReveal>

              <ScrollReveal className="mt-9">
                <div className="text-[17px] leading-[1.72] text-ink-secondary">
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-x-6 gap-y-0.5">
                    <h3 className="text-[20px] sm:text-[21px] font-bold text-ink">
                      {EDUCATION.institution}, <span className="font-normal text-ink-secondary">{EDUCATION.location}</span>
                    </h3>
                    <span className="shrink-0 sm:min-w-[118px] sm:text-right font-times text-[14.5px] italic text-ink-muted tabular-nums">
                      {EDUCATION.period}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[16px] italic text-accent">
                    {EDUCATION.distinction}
                  </p>
                  <p className="mt-2 text-[17px] italic text-ink-secondary">
                    {EDUCATION.degree} (Major: {EDUCATION.major}) · CGPA:{' '}
                    <span className="not-italic font-semibold text-ink tabular-nums">{EDUCATION.cgpa}</span> ·{' '}
                    <strong className="not-italic font-semibold text-ink">{EDUCATION.standing}</strong>
                  </p>

                  <div className="mt-5 space-y-3">
                    <p>{EDUCATION.labTraining}</p>
                    <p>
                      <strong className="font-semibold text-ink">Relevant coursework:</strong>{' '}
                      {EDUCATION.coursework.join(', ')}.
                    </p>
                  </div>
                </div>
              </ScrollReveal>

              <ScrollReveal className="mt-10 pt-8 border-t border-rule/80">
                <div id="lab-gallery" className="scroll-mt-20 md:scroll-mt-8">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 mb-5">
                    <h3 className="subhead-accent">
                      Undergraduate Research Labs ({LAB_PHOTOS.length} Photographs)
                    </h3>
                    <span className="font-times text-[14.5px] italic text-ink-muted">
                      Organic synthesis &amp; analytical chemistry
                    </span>
                  </div>

                  <div className="stagger-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-6">
                    {LAB_PHOTOS.map((photo, idx) => (
                      <figure key={photo.src}>
                        <PhotoSlot
                          alt={photo.alt}
                          variant={photo.motif}
                          aspectClass="aspect-[4/3]"
                          defaultSrc={photo.src}
                          onOpenLightbox={() =>
                            openLightbox(
                              LAB_PHOTOS.map((p) => ({
                                src: p.src,
                                alt: p.alt,
                                title: p.label,
                                caption: p.alt,
                              })),
                              idx
                            )
                          }
                        />
                        <figcaption className="mt-2.5 text-[14.5px] italic text-ink-muted">
                          {photo.label}
                        </figcaption>
                      </figure>
                    ))}
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </section>

          {/* ================= SECTION 4: ACHIEVEMENTS ================= */}
          <section className="w-full bg-white">
            <div id="achievements" className="scroll-mt-20 md:scroll-mt-8 mx-auto max-w-[1060px] px-6 sm:px-10 lg:px-14 pt-13 pb-14">
              <ScrollReveal>
                <h2 className="text-[30px] sm:text-[38px] font-bold tracking-[0.015em] text-ink">
                  Achievements &amp; Training
                </h2>
                <p className="mt-2 text-[17px] sm:text-[18px] italic text-ink-muted">
                  Academic honors, national awards, scientific conferences, and specialized coursework.
                </p>
                <div className="section-rule-draw mt-5" aria-hidden="true" />

                <div className="stagger-grid mt-9 grid grid-cols-1 sm:grid-cols-3 gap-5">
                  {ACHIEVEMENT_ITEMS.map((item, idx) => (
                    <figure key={item.caption}>
                      <PhotoSlot
                        alt={item.alt}
                        variant={item.motif}
                        aspectClass="aspect-[4/3]"
                        fit={item.fit}
                        defaultSrc={item.src}
                        onOpenLightbox={() =>
                          openLightbox(
                            ACHIEVEMENT_ITEMS.map((a) => ({
                              src: a.src,
                              alt: a.alt,
                              title: a.caption,
                              lightBg: a.lightBg,
                            })),
                            idx
                          )
                        }
                      />
                      <figcaption className="mt-2.5 text-[14.5px] italic text-ink-muted">
                        {item.caption}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </ScrollReveal>

              <div className="mt-12 border-t border-rule pt-8 space-y-10 text-[17px] leading-[1.7] text-ink-secondary">
                <ScrollReveal>
                  <div>
                    <h3 className="subhead-accent mb-5">Honors &amp; Awards</h3>
                    <ul className="academic-list space-y-3.5">
                      {HONORS.map((item) => {
                        const anchorId = item.title.includes('IELTS')
                          ? 'honor-ielts'
                          : item.title.includes('Olympiad')
                            ? 'honor-olympiad'
                            : item.title.includes('Harvard')
                              ? 'honor-harvard'
                              : item.title.includes('Scholarship')
                                ? 'honor-scholarship'
                                : undefined;
                        return (
                          <li
                            key={item.title}
                            id={anchorId}
                            className="scroll-mt-24 border-b border-rule/55 pb-3.5 last:border-b-0 last:pb-0"
                          >
                            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-x-6 gap-y-0.5">
                              <div className="min-w-0">
                                <strong className="font-semibold text-ink">{item.title}</strong>
                                {item.organization ? `, ${item.organization}` : ''}
                                {item.links && item.links.length > 0 && (
                                  <>
                                    {' — '}
                                    <span className="space-x-3">
                                      {item.links.map((l) => (
                                        <a
                                          key={l.url}
                                          href={l.url}
                                          target="_blank"
                                          rel="noopener noreferrer"
                                          className="editorial-link text-ink text-[15.5px]"
                                        >
                                          {l.label}
                                        </a>
                                      ))}
                                    </span>
                                  </>
                                )}
                              </div>
                              {item.date && (
                                <span className="shrink-0 sm:min-w-[118px] sm:text-right font-times text-[14.5px] italic text-ink-muted tabular-nums">
                                  {item.date}
                                </span>
                              )}
                            </div>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </ScrollReveal>

                <ScrollReveal>
                  <div className="border-t border-rule pt-8">
                    <h3 className="subhead-accent mb-5">Conferences &amp; Scientific Engagement</h3>
                    <ul className="academic-list space-y-3.5">
                      {CONFERENCES.map((item) => (
                        <li
                          key={item.title}
                          className="border-b border-rule/55 pb-3.5 last:border-b-0 last:pb-0"
                        >
                          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-x-6 gap-y-0.5">
                            <div className="min-w-0">
                              <strong className="font-semibold text-ink">{item.title}</strong>
                              {item.organization ? `, ${item.organization}` : ''}
                              {item.links && item.links.length > 0 && (
                                <>
                                  {' — '}
                                  {item.links.map((l) => (
                                    <a
                                      key={l.url}
                                      href={l.url}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="editorial-link text-ink text-[15.5px]"
                                    >
                                      {l.label}
                                    </a>
                                  ))}
                                </>
                              )}
                            </div>
                            {item.date && (
                              <span className="shrink-0 sm:min-w-[118px] sm:text-right font-times text-[14.5px] italic text-ink-muted tabular-nums">
                                {item.date}
                              </span>
                            )}
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                </ScrollReveal>

                <ScrollReveal>
                  <div className="border-t border-rule pt-8">
                    <h3 className="subhead-accent mb-5">Training &amp; Courses</h3>
                    <ul className="academic-list space-y-3.5">
                      {TRAINING.map((item) => (
                        <li
                          key={item.title}
                          className="border-b border-rule/55 pb-3.5 last:border-b-0 last:pb-0"
                        >
                          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-x-6 gap-y-0.5">
                            <div className="min-w-0">
                              <strong className="font-semibold text-ink">{item.title}</strong>
                              {item.organization ? `, ${item.organization}` : ''}
                              {item.links && item.links.length > 0 && (
                                <>
                                  {' — '}
                                  {item.links.map((l) => (
                                    <a
                                      key={l.url}
                                      href={l.url}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="editorial-link text-ink text-[15.5px]"
                                    >
                                      {l.label}
                                    </a>
                                  ))}
                                </>
                              )}
                            </div>
                            {item.date && (
                              <span className="shrink-0 sm:min-w-[118px] sm:text-right font-times text-[14.5px] italic text-ink-muted tabular-nums">
                                {item.date}
                              </span>
                            )}
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                </ScrollReveal>
              </div>
            </div>
          </section>

          {/* ================= SECTION 5: TEACHING & TALKS ================= */}
          <section className="w-full bg-band-tint border-y border-rule/80">
            <div id="teaching" className="scroll-mt-20 md:scroll-mt-8 mx-auto max-w-[1060px] px-6 sm:px-10 lg:px-14 pt-13 pb-14">
              <ScrollReveal>
                <h2 className="text-[30px] sm:text-[38px] font-bold tracking-[0.015em] text-ink">
                  Teaching, Talks &amp; Service
                </h2>
                <p className="mt-2 text-[17px] sm:text-[18px] italic text-ink-muted">
                  Mentoring international cohorts, academic presentations, and campus leadership.
                </p>
                <div className="section-rule-draw mt-5" aria-hidden="true" />

                <div className="stagger-grid mt-9 grid grid-cols-1 sm:grid-cols-3 gap-5">
                  {TEACHING_ITEMS.map((item, idx) => (
                    <figure key={item.caption}>
                      <PhotoSlot
                        alt={item.alt}
                        variant={item.motif}
                        aspectClass="aspect-[4/3]"
                        fit={item.fit}
                        defaultSrc={item.src}
                        onOpenLightbox={() =>
                          openLightbox(
                            TEACHING_ITEMS.map((t) => ({
                              src: t.src,
                              alt: t.alt,
                              title: t.caption,
                              lightBg: t.lightBg,
                            })),
                            idx
                          )
                        }
                      />
                      <figcaption className="mt-2.5 text-[14.5px] italic text-ink-muted">
                        {item.caption}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </ScrollReveal>

              <div className="mt-12 border-t border-rule pt-8 space-y-10 text-[17px] leading-[1.72] text-ink-secondary">
                <ScrollReveal>
                  <div>
                    <h3 className="subhead-accent mb-4">Teaching Experience</h3>
                    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-x-6 gap-y-0.5">
                      <h4 className="text-[17.5px] font-semibold text-ink">
                        {TEACHING.institution} — {TEACHING.role}
                      </h4>
                      <span className="shrink-0 sm:min-w-[118px] sm:text-right font-times text-[14.5px] italic text-ink-muted tabular-nums">
                        {TEACHING.period}
                      </span>
                    </div>
                    <p className="mt-3">{TEACHING.summary}</p>
                    <p className="mt-3 space-x-4 text-[14.5px]">
                      {TEACHING.links.map((l) => (
                        <a
                          key={l.url}
                          href={l.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="editorial-link text-ink"
                        >
                          {l.label}
                        </a>
                      ))}
                    </p>
                  </div>
                </ScrollReveal>

                <ScrollReveal>
                  <div className="border-t border-rule pt-8">
                    <h3 className="subhead-accent mb-5">Presentations</h3>
                    <ul className="academic-list space-y-4">
                      {PRESENTATIONS.map((talk) => (
                        <li
                          key={talk.title}
                          className="border-b border-rule/55 pb-4 last:border-b-0 last:pb-0"
                        >
                          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-x-6 gap-y-0.5">
                            <strong className="font-semibold text-ink">“{talk.title}”</strong>
                            <span className="shrink-0 sm:min-w-[118px] sm:text-right font-times text-[14.5px] italic text-ink-muted tabular-nums">
                              {talk.date}
                            </span>
                          </div>
                          <p className="text-[15.5px] italic text-ink-muted mt-0.5">{talk.venue}</p>
                          <p className="mt-1">
                            {talk.description}{' '}
                            <a
                              href={talk.link.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="editorial-link text-ink text-[15.5px]"
                            >
                              {talk.link.label}
                            </a>
                          </p>
                        </li>
                      ))}
                    </ul>
                  </div>
                </ScrollReveal>

                <ScrollReveal>
                  <div className="border-t border-rule pt-8">
                    <h3 className="subhead-accent mb-5">Leadership &amp; Service</h3>
                    <ul className="academic-list space-y-4">
                      {LEADERSHIP.map((item) => (
                        <li
                          key={item.title}
                          className="border-b border-rule/55 pb-4 last:border-b-0 last:pb-0"
                        >
                          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-x-6 gap-y-0.5">
                            <div className="min-w-0">
                              <strong className="font-semibold text-ink">{item.title}</strong>
                              {item.organization ? `, ` : ''}
                              {item.organization && <em>{item.organization}</em>}
                            </div>
                            {item.date && (
                              <span className="shrink-0 sm:min-w-[118px] sm:text-right font-times text-[14.5px] italic text-ink-muted tabular-nums">
                                {item.date}
                              </span>
                            )}
                          </div>
                          <p className="mt-1">
                            {item.description}{' '}
                            {item.links?.map((l) => (
                              <a
                                key={l.url}
                                href={l.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="editorial-link text-ink text-[15.5px]"
                              >
                                {l.label}
                              </a>
                            ))}
                          </p>
                        </li>
                      ))}
                    </ul>
                  </div>
                </ScrollReveal>
              </div>
            </div>
          </section>

          {/* ================= SECTION 6: HOBBY & PHOTOGRAPHY ================= */}
          <section className="w-full bg-white">
            <div id="hobbies" className="scroll-mt-20 md:scroll-mt-8 mx-auto max-w-[1060px] px-6 sm:px-10 lg:px-14 pt-13 pb-14">
              <ScrollReveal>
                <h2 className="text-[30px] sm:text-[38px] font-bold tracking-[0.015em] text-ink">
                  Hobby &amp; Photography
                </h2>
                <p className="mt-2 text-[17px] sm:text-[18px] italic text-ink-muted">
                  Photography, reading, visual storytelling, and the quiet moments beyond the laboratory.
                </p>
                <div className="section-rule-draw mt-5" aria-hidden="true" />

                <div className="mt-9">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
                    <h3 className="subhead-accent">Photography</h3>
                    <span className="font-times text-[14px] italic text-ink-muted">
                      Click any photo to view larger
                    </span>
                  </div>

                  <div className="stagger-grid grid grid-cols-1 sm:grid-cols-3 gap-5">
                    {PHOTOGRAPHY_SAMPLES.map((sample, idx) => (
                      <figure key={sample.src}>
                        <PhotoSlot
                          alt={sample.alt}
                          variant={sample.motif}
                          aspectClass="aspect-[4/3]"
                          defaultSrc={sample.src}
                          onOpenLightbox={() =>
                            openLightbox(
                              PHOTOGRAPHY_SAMPLES.map((s) => ({
                                src: s.src,
                                alt: s.alt,
                                title: s.title,
                                caption: s.caption,
                              })),
                              idx
                            )
                          }
                        />
                        <figcaption className="mt-2.5 space-y-0.5">
                          <span className="block text-[15.5px] font-semibold text-ink">
                            {sample.title}
                          </span>
                          <span className="block text-[14.5px] italic text-ink-muted">
                            {sample.caption}
                          </span>
                        </figcaption>
                      </figure>
                    ))}
                  </div>

                  {/* Collapsible thematic photography archive */}
                  <div ref={archiveTopRef} className="print:hidden mt-10 pt-6 border-t border-rule/80 scroll-mt-24">
                    <button
                      type="button"
                      onClick={() => setShowPhotoArchive((prev) => !prev)}
                      aria-expanded={showPhotoArchive}
                      className="group inline-flex items-center gap-2.5 border border-ink px-5 py-2.5 font-times text-[16px] text-ink hover:bg-ink hover:text-white transition-colors cursor-pointer"
                    >
                      <span>
                        {showPhotoArchive
                          ? 'Hide full photography archive'
                          : `View full photography archive (${ARCHIVE_PHOTO_COUNT} photos)`}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-300 ${
                          showPhotoArchive ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    {showPhotoArchive && (
                      <div className="slide-enter mt-8 space-y-10">
                        {PHOTOGRAPHY_COLLECTIONS.map((collection) => {
                          const viewableItems: LightboxItem[] = collection.photos.map((p) => ({
                            src: p.src,
                            alt: p.alt,
                            title: collection.title,
                            caption: p.alt,
                          }));

                          return (
                            <div key={collection.id} className="pt-8 border-t border-rule">
                              <div className="mb-4">
                                <h4 className="text-[17px] font-semibold text-ink">
                                  {collection.title}
                                </h4>
                                <span className="text-[14.5px] italic text-ink-muted">
                                  {collection.subtitle}
                                </span>
                              </div>

                              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                                {collection.photos.map((frame, idx) => (
                                  <PhotoSlot
                                    key={frame.src}
                                    alt={frame.alt}
                                    variant={collection.motifs[idx % collection.motifs.length]}
                                    aspectClass="aspect-[4/3]"
                                    defaultSrc={frame.src}
                                    onOpenLightbox={() => openLightbox(viewableItems, idx)}
                                  />
                                ))}
                              </div>
                            </div>
                          );
                        })}

                        <div className="pt-2 flex justify-end">
                          <button
                            type="button"
                            onClick={() => {
                              setShowPhotoArchive(false);
                              archiveTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                            }}
                            className="inline-flex items-center gap-2 border border-rule bg-white px-4 py-2 font-times text-[15px] text-ink hover:border-accent hover:text-accent transition-colors cursor-pointer"
                          >
                            <span>Hide full photography archive</span>
                            <ChevronDown className="w-4 h-4 rotate-180" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </ScrollReveal>

              <div className="mt-12 border-t border-rule pt-8 space-y-10 text-[17px] leading-[1.72] text-ink-secondary">
                <ScrollReveal>
                  <div>
                    <h3 className="subhead-accent mb-4">
                      Traveling, Riding, Badminton &amp; Exploring
                    </h3>
                    <div className="stagger-grid grid grid-cols-1 sm:grid-cols-3 gap-5 mb-6">
                      {ADVENTURE_ITEMS.map((item, idx) => (
                        <figure key={item.src}>
                          <PhotoSlot
                            alt={item.alt}
                            variant={item.motif}
                            aspectClass="aspect-[4/3]"
                            defaultSrc={item.src}
                            onOpenLightbox={() =>
                              openLightbox(
                                ADVENTURE_ITEMS.map((a) => ({
                                  src: a.src,
                                  alt: a.alt,
                                  title: a.caption,
                                })),
                                idx
                              )
                            }
                          />
                          <figcaption className="mt-2.5 text-[14.5px] italic text-ink-muted">
                            {item.caption}
                          </figcaption>
                        </figure>
                      ))}
                    </div>
                    <ul className="academic-list space-y-2.5">
                      <li>
                        <strong className="font-semibold text-ink">Traveling:</strong>{' '}
                        Visiting new places, experiencing different surroundings, and turning journeys into visual stories.
                      </li>
                      <li>
                        <strong className="font-semibold text-ink">Riding:</strong>{' '}
                        Enjoying open landscapes, fresh air, and the sense of freedom and focus it brings.
                      </li>
                      <li>
                        <strong className="font-semibold text-ink">Badminton:</strong>{' '}
                        Staying sharp, active, and competitive outside the lab through regular badminton matches.
                      </li>
                      <li>
                        <strong className="font-semibold text-ink">Exploring:</strong>{' '}
                        Discovering quiet trails, local culture, and new corners—bringing the same curiosity from research into everyday life.
                      </li>
                    </ul>
                  </div>

                  <div className="border-t border-rule pt-8">
                    <h3 className="subhead-accent mb-4">Outside the Laboratory</h3>
                    <ul className="academic-list space-y-2.5">
                      <li>
                        <strong className="font-semibold text-ink">Photography:</strong>{' '}
                        Observing light, quiet landscapes, study spaces, and everyday scientific beauty through a calm minimalist lens.
                      </li>
                      <li>
                        <strong className="font-semibold text-ink">Reading — Webtoons, Novels, Fiction &amp; Psychology:</strong>{' '}
                        I am an avid reader of webtoons, novels, literary fiction, and psychology, and an active member and organizer with the Quaidian Library Society’s Readers Club, coordinating the annual Book &amp; Fun Fair and community reading initiatives.
                      </li>
                      <li>
                        <strong className="font-semibold text-ink">Visual Science Communication:</strong>{' '}
                        Designing clear posters, invitations, and short videos to make scientific seminars welcoming and easy to follow.
                      </li>
                    </ul>
                  </div>

                  <div className="border-t border-rule pt-8">
                    <h3 className="subhead-accent mb-3">Personal Interests</h3>
                    <p className="text-[17px] leading-relaxed text-ink-secondary">
                      {OBSESSIONS_TEXT}
                    </p>
                  </div>
                </ScrollReveal>
              </div>
            </div>
          </section>

          {/* ================= SECTION 7: CV ================= */}
          <section className="w-full bg-band-tint border-t border-rule/80">
            <div id="cv" className="scroll-mt-20 md:scroll-mt-8 mx-auto max-w-[1060px] px-6 sm:px-10 lg:px-14 pt-13 pb-12">
              <ScrollReveal>
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-4 pb-5">
                  <div>
                    <h2 className="text-[30px] sm:text-[38px] font-bold tracking-[0.015em] text-ink">
                      Curriculum Vitae
                    </h2>
                    <p className="mt-1.5 text-[16.5px] italic text-ink-muted">
                      {PROFILE.name} — Updated 2026
                    </p>
                  </div>
                  <div className="print:hidden flex items-center gap-5 font-times text-[15px]">
                    <a
                      href={CV_PDF_PATH}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 editorial-link text-ink-secondary whitespace-nowrap"
                    >
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      Open in new tab
                    </a>
                    <a
                      href={CV_PDF_PATH}
                      download="Rubab_Fawad_CV.pdf"
                      className="inline-flex items-center gap-1.5 bg-ink px-4 py-2 text-white hover:bg-accent transition-colors whitespace-nowrap"
                    >
                      <Download className="w-3.5 h-3.5" aria-hidden="true" />
                      Download PDF
                    </a>
                  </div>
                </div>
                <div className="section-rule-draw" aria-hidden="true" />

                <CvPdfViewer src={CV_PDF_PATH} downloadName="Rubab_Fawad_CV.pdf" />
              </ScrollReveal>
            </div>
          </section>
        </main>

        {/* Clean single-page academic footer */}
        <div className="w-full bg-band-tint">
          <footer className="mx-auto w-full max-w-[1060px] px-6 sm:px-10 lg:px-14 pt-4 pb-14">
            <div className="border-t-2 border-ink pt-6 flex flex-wrap items-center justify-between gap-4 font-times text-[16px] text-ink-muted">
              <p className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <span>
                  Email:{' '}
                  <a href={`mailto:${PROFILE.email}`} className="text-ink hover:text-accent transition-colors">
                    {PROFILE.email}
                  </a>
                </span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">
                  Phone:{' '}
                  <a href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`} className="text-ink hover:text-accent transition-colors">
                    {PROFILE.phone}
                  </a>
                </span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1">
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline text-ink hover:text-accent transition-colors"
                  >
                    LinkedIn
                  </a>
                  <button
                    type="button"
                    onClick={() => copyProfileLink('linkedin', PROFILE.linkedin)}
                    title={copiedLink === 'linkedin' ? 'LinkedIn copied!' : 'Copy LinkedIn URL'}
                    aria-label="Copy LinkedIn URL"
                    className="print:hidden inline-flex items-center justify-center p-1 text-ink-muted hover:text-accent transition-colors cursor-pointer"
                  >
                    {copiedLink === 'linkedin' ? (
                      <Check className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                  </button>
                </span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1">
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline text-ink hover:text-accent transition-colors"
                  >
                    GitHub
                  </a>
                  <button
                    type="button"
                    onClick={() => copyProfileLink('github', PROFILE.github)}
                    title={copiedLink === 'github' ? 'GitHub copied!' : 'Copy GitHub URL'}
                    aria-label="Copy GitHub URL"
                    className="print:hidden inline-flex items-center justify-center p-1 text-ink-muted hover:text-accent transition-colors cursor-pointer"
                  >
                    {copiedLink === 'github' ? (
                      <Check className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                  </button>
                </span>
              </p>

              <button
                type="button"
                onClick={() => goToSlide('home')}
                className="text-accent font-bold underline decoration-accent/60 underline-offset-4 hover:text-ink transition-colors cursor-pointer"
              >
                Back to top ↑
              </button>
            </div>
          </footer>
        </div>
      </div>

      {/* Subtle floating Back-to-Top navigation button */}
      <button
        type="button"
        onClick={() => goToSlide('home')}
        aria-label="Back to top"
        title="Back to top"
        className={`print:hidden fixed bottom-6 right-6 z-30 inline-flex h-11 w-11 items-center justify-center rounded-full bg-ink text-white shadow-md hover:bg-accent hover:-translate-y-0.5 transition-all duration-300 cursor-pointer ${
          showBackToTop
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 translate-y-4 pointer-events-none'
        }`}
      >
        <ArrowUp className="w-5 h-5" aria-hidden="true" />
      </button>

      <BibtexModal publication={activeBibtex} onClose={() => setActiveBibtex(null)} />

      {/* Minimalist fullscreen lightbox viewer with focus trap */}
      {isLightboxOpen && lightboxItems && lightboxIndex !== null && lightboxItems[lightboxIndex] && (
        <div
          ref={lightboxRef}
          className="lightbox-backdrop fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/95 p-4 sm:p-8"
          onClick={closeLightbox}
          role="dialog"
          aria-modal="true"
          aria-label="Image viewer"
        >
          <div className="absolute top-5 left-5 flex items-center gap-3 font-mono text-[12px] tracking-[0.06em] text-white/80 tabular-nums">
            <span aria-live="polite">
              {lightboxIndex + 1} / {lightboxItems.length}
            </span>
            <span className="hidden sm:inline text-white/45" aria-hidden="true">
              {lightboxItems.length > 1 ? '← / → · Esc' : 'Esc'}
            </span>
          </div>

          <button
            ref={lightboxCloseBtnRef}
            type="button"
            onClick={closeLightbox}
            aria-label="Close photograph"
            className="absolute top-3.5 right-3.5 inline-flex h-11 w-11 items-center justify-center rounded-full text-white/85 hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>

          <div
            className="relative max-w-4xl w-full flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className="relative inline-block overflow-hidden shadow-2xl"
              onContextMenu={(e) => e.preventDefault()}
              onDragStart={(e) => e.preventDefault()}
            >
              <img
                key={lightboxIndex}
                src={lightboxItems[lightboxIndex].src}
                alt={lightboxItems[lightboxIndex].alt}
                draggable={false}
                referrerPolicy="no-referrer"
                onContextMenu={(e) => e.preventDefault()}
                onDragStart={(e) => e.preventDefault()}
                className={`print-protected-media lightbox-image-enter pointer-events-none select-none max-h-[75vh] w-auto object-contain block ${
                  lightboxItems[lightboxIndex].lightBg ? 'bg-white' : ''
                }`}
              />
              {/* Subtle repeating diagonal watermark over enlarged images */}
              <div
                aria-hidden="true"
                className="pointer-events-none select-none absolute inset-0 overflow-hidden grid grid-cols-3 grid-rows-3 place-items-center"
              >
                {Array.from({ length: 9 }).map((_, i) => (
                  <span
                    key={i}
                    className={`-rotate-24 font-times text-[13px] sm:text-[15px] tracking-[0.08em] whitespace-nowrap ${
                      lightboxItems[lightboxIndex].lightBg
                        ? 'text-ink/12'
                        : 'text-white/18 [text-shadow:0_1px_2px_rgba(0,0,0,0.4)]'
                    }`}
                  >
                    © Rubab Fawad
                  </span>
                ))}
              </div>
              <span
                aria-hidden="true"
                className={`pointer-events-none select-none absolute bottom-2 left-3 font-times text-[11.5px] tracking-[0.04em] ${
                  lightboxItems[lightboxIndex].lightBg
                    ? 'text-ink/45'
                    : 'text-white/80 [text-shadow:0_1px_3px_rgba(0,0,0,0.75)]'
                }`}
              >
                © Rubab Fawad
              </span>
            </div>
            <div className="mt-5 w-full flex items-center justify-between gap-4 text-white/95">
              {lightboxItems.length > 1 ? (
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex(
                      (lightboxIndex - 1 + lightboxItems.length) % lightboxItems.length
                    )
                  }
                  aria-label="Previous photograph"
                  className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-white/80 hover:bg-white/10 hover:text-white hover:-translate-x-0.5 transition-all cursor-pointer"
                >
                  <ArrowLeft className="w-5 h-5" />
                </button>
              ) : (
                <span className="w-11" />
              )}
              <div className="text-center max-w-[60ch]">
                <p className="font-times text-[19px] sm:text-[20px]">
                  {lightboxItems[lightboxIndex].title}
                </p>
                {lightboxItems[lightboxIndex].caption && (
                  <p className="font-times text-[15px] sm:text-[15.5px] italic text-white/80 mt-0.5 leading-relaxed">
                    {lightboxItems[lightboxIndex].caption}
                  </p>
                )}
              </div>
              {lightboxItems.length > 1 ? (
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex((lightboxIndex + 1) % lightboxItems.length)
                  }
                  aria-label="Next photograph"
                  className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-white/80 hover:bg-white/10 hover:text-white hover:translate-x-0.5 transition-all cursor-pointer"
                >
                  <ArrowRight className="w-5 h-5" />
                </button>
              ) : (
                <span className="w-11" />
              )}
            </div>
          </div>
        </div>
      )}

      {/* Brief privacy veil triggered by PrintScreen, Ctrl/Cmd+P, or hidden browser tab */}
      {privacyVeil && (
        <div
          aria-hidden="true"
          className="print:hidden fixed inset-0 z-[100] flex items-center justify-center bg-sidebar/95 backdrop-blur-xl text-white font-times"
        >
          <div className="text-center px-6 space-y-2">
            <p className="text-[22px] font-bold tracking-[0.04em]">
              © Rubab Fawad
            </p>
            <p className="text-[15.5px] italic text-white/80">
              Content protected — only the CV PDF is available for download.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
