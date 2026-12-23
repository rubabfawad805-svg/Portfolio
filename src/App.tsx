import React, { useEffect, useState } from 'react';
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
import { EditableCaption } from './components/EditableCaption';
import { CvPdfViewer } from './components/CvPdfViewer';
import { ScrollReveal } from './components/ScrollReveal';
import { deleteStoredPhoto, loadAllStoredPhotos } from './lib/photoStore';

type SlideId = 'home' | 'publications' | 'research' | 'lab-gallery' | 'achievements' | 'teaching' | 'hobbies' | 'cv';

const SLIDES: { id: SlideId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'publications', label: 'Publications' },
  { id: 'research', label: 'Research' },
  { id: 'lab-gallery', label: 'Lab Gallery' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'teaching', label: 'Teaching' },
  { id: 'hobbies', label: 'Hobby' },
  { id: 'cv', label: 'CV' },
];

const INITIAL_LAB_FRAME_COUNT = 8;
const LAB_MOTIFS = ['hexagon', 'abstract', 'biphenyl', 'network', 'hexagon', 'design', 'abstract', 'biphenyl'] as const;
const DEFAULT_LAB_PHOTOS: readonly { src: string; alt: string; label: string }[] = [
  {
    src: '/assets/aistudio/WhatsApp_Image_2026-12-22_at_2.17.34_AM_00528a17.jpeg',
    alt: 'Capillary tubes inside melting point apparatus under warm illumination',
    label: 'Melting Point Apparatus',
  },
  {
    src: '/assets/aistudio/WhatsApp_Image_2026-12-22_at_2.17.37_AM_72c54394.jpeg',
    alt: 'Borosilicate beaker mounted on laboratory water bath setup',
    label: 'Water Bath Heating',
  },
  {
    src: '/assets/aistudio/WhatsApp_Image_2026-12-22_at_2.57.20_AM_f6a0ab13.jpeg',
    alt: 'pH testing with litmus paper beneath a burette over a reddish-brown reaction mixture',
    label: 'pH & Litmus Testing',
  },
  {
    src: '/assets/aistudio/WhatsApp_Image_2026-12-22_at_2.57.22_AM__1__9bc13521.jpeg',
    alt: 'Round-bottom flask seated in a blue woven heating mantle',
    label: 'Heating Mantle Setup',
  },
  {
    src: '/assets/aistudio/WhatsApp_Image_2026-12-22_at_2.17.40_AM_d2a4de45.jpeg',
    alt: 'Gravity filtration collecting a golden filtrate in an Erlenmeyer flask',
    label: 'Gravity Filtration',
  },
  {
    src: '/assets/aistudio/WhatsApp_Image_2026-12-22_at_2.57.21_AM_f233fec2.jpeg',
    alt: 'Graduated cylinder containing suspended crystalline precipitate',
    label: 'Crystalline Precipitate',
  },
  {
    src: '/assets/aistudio/WhatsApp_Image_2026-12-22_at_2.57.22_AM_068eaaf6.jpeg',
    alt: 'Magenta solution in a beaker next to a conductivity meter',
    label: 'Conductivity Measurement',
  },
  {
    src: '/assets/aistudio/WhatsApp_Image_2026-12-22_at_2.17.38_AM__1__b924821a.jpeg',
    alt: 'Amber solution with settled layer inside a 50 mL beaker',
    label: 'Two-Phase Separation',
  },
];

const PHOTOGRAPHY_SAMPLES = [
  {
    key: 'rf_photo_study_1',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-22_at_2.17.25_AM__1__05563878.jpeg',
    title: 'Quiet Light',
    caption: 'Where stillness pauses long enough to be remembered.',
    alt: 'Hand silhouetted against warm glowing golden lamp light',
    motif: 'reading' as const,
  },
  {
    key: 'rf_photo_study_2',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-22_at_2.17.31_AM__1__789df4ba.jpeg',
    title: 'Between Horizons',
    caption: 'Soft distances where the mind learns to wander slowly.',
    alt: 'Translucent autumn leaf held up to soft sunlight',
    motif: 'network' as const,
  },
  {
    key: 'rf_photo_study_3',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-22_at_2.17.35_AM__2__37974c66.jpeg',
    title: 'Clear Reflections',
    caption: 'Ordinary light folded into small moments of wonder.',
    alt: 'Early morning sunlight pouring through a bus window onto a green road',
    motif: 'hexagon' as const,
  },
];

const PHOTOGRAPHY_COLLECTIONS: readonly {
  id: string;
  title: string;
  subtitle: string;
  defaultCount: number;
  motifs: readonly ('portrait' | 'abstract' | 'hexagon' | 'biphenyl' | 'network' | 'reading' | 'design' | 'puzzles')[];
  defaultPhotos?: readonly { src: string; alt: string }[];
}[] = [
  {
    id: 'nature',
    title: 'Nature & Landscapes',
    subtitle: 'Where quiet trails meet open sky and unhurried air.',
    defaultCount: 3,
    motifs: ['network', 'hexagon', 'biphenyl'],
    defaultPhotos: [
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
    defaultCount: 3,
    motifs: ['hexagon', 'design', 'network'],
    defaultPhotos: [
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
    defaultCount: 3,
    motifs: ['design', 'reading', 'abstract'],
    defaultPhotos: [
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
    subtitle: 'Brief passing frames of warmth, motion, and shared stories.',
    defaultCount: 3,
    motifs: ['puzzles', 'network', 'reading'],
    defaultPhotos: [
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
    defaultCount: 3,
    motifs: ['abstract', 'design', 'biphenyl'],
    defaultPhotos: [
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
];

interface CustomPhotoCategory {
  id: string;
  title: string;
  subtitle: string;
  count: number;
}

const DEFAULT_OBSESSIONS =
  'Research and innovation, reading (webtoons, novels, fiction, and psychology), travelling, riding, photography, badminton, exploring new places, organic synthesis, and computational drug discovery.';
const DEFAULT_QUOTE =
  '“Nothing in life is to be feared, it is only to be understood. Now is the time to understand more, so that we may fear less.” — Marie Curie';

const EMBEDDED_SYNC_FLAG = 'rf_embedded_sync_v1';
const EMBEDDED_SYNC_KEYS = [
  'rf_portrait',
  'rf_research_1',
  'rf_research_2',
  'rf_research_3',
  'rf_lab_gallery_1',
  'rf_lab_gallery_2',
  'rf_lab_gallery_3',
  'rf_lab_gallery_4',
  'rf_lab_gallery_5',
  'rf_lab_gallery_6',
  'rf_lab_gallery_7',
  'rf_lab_gallery_8',
  'rf_achieve_1',
  'rf_achieve_2',
  'rf_achieve_3',
] as const;
const UPDATED_EMBEDDED_CAPTIONS = ['rf_achieve_2', 'rf_achieve_3'] as const;
const EMBEDDED_TEACH_SYNC_FLAG = 'rf_embedded_teach_sync_v1';
const EMBEDDED_TEACH_SYNC_KEYS = ['rf_teach_1', 'rf_teach_2', 'rf_teach_3'] as const;
const EMBEDDED_PHOTO_STUDY_SYNC_FLAG = 'rf_embedded_photo_study_sync_v1';
const EMBEDDED_PHOTO_STUDY_SYNC_KEYS = ['rf_photo_study_1', 'rf_photo_study_2', 'rf_photo_study_3'] as const;
const EMBEDDED_NATURE_SYNC_FLAG = 'rf_embedded_nature_sync_v1';
const EMBEDDED_NATURE_SYNC_KEYS = ['rf_photo_nature_1', 'rf_photo_nature_2', 'rf_photo_nature_3'] as const;
const EMBEDDED_FLORA_SYNC_FLAG = 'rf_embedded_flora_sync_v1';
const EMBEDDED_FLORA_SYNC_KEYS = ['rf_photo_flora_1', 'rf_photo_flora_2', 'rf_photo_flora_3'] as const;
const EMBEDDED_ARCH_SYNC_FLAG = 'rf_embedded_arch_sync_v1';
const EMBEDDED_ARCH_SYNC_KEYS = [
  'rf_photo_monuments-architecture_1',
  'rf_photo_monuments-architecture_2',
  'rf_photo_monuments-architecture_3',
  'rf_photo_arch_1',
  'rf_photo_arch_2',
  'rf_photo_arch_3',
] as const;
const EMBEDDED_PEOPLE_SYNC_FLAG = 'rf_embedded_people_sync_v1';
const EMBEDDED_PEOPLE_SYNC_KEYS = ['rf_photo_people_1', 'rf_photo_people_2', 'rf_photo_people_3'] as const;
const EMBEDDED_NIGHTS_SYNC_FLAG = 'rf_embedded_nights_sync_v1';
const EMBEDDED_NIGHTS_SYNC_KEYS = [
  'rf_photo_nights-sunsets_1',
  'rf_photo_nights-sunsets_2',
  'rf_photo_nights-sunsets_3',
  'rf_photo_night_1',
  'rf_photo_night_2',
  'rf_photo_night_3',
] as const;
const EMBEDDED_TRAVEL_SYNC_FLAG = 'rf_embedded_travel_sync_v1';
const EMBEDDED_TRAVEL_SYNC_KEYS = ['rf_travel_1', 'rf_riding_1', 'rf_exploring_1'] as const;

function readStored(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

export default function App() {
  const [activeSlide, setActiveSlide] = useState<SlideId>('home');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeBibtex, setActiveBibtex] = useState<PublicationItem | null>(null);
  const [lightboxItems, setLightboxItems] = useState<
    { src: string; alt: string; title: string; caption?: string; lightBg?: boolean }[] | null
  >(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [labFrameCount, setLabFrameCount] = useState<number>(INITIAL_LAB_FRAME_COUNT);
  const [collectionCounts, setCollectionCounts] = useState<Record<string, number>>(() => {
    const defaults: Record<string, number> = {};
    for (const c of PHOTOGRAPHY_COLLECTIONS) defaults[c.id] = c.defaultCount;
    return defaults;
  });
  const [customCategories, setCustomCategories] = useState<CustomPhotoCategory[]>([]);
  const [addingCategory, setAddingCategory] = useState(false);
  const [newCategoryTitle, setNewCategoryTitle] = useState('');
  const [showPhotoArchive, setShowPhotoArchive] = useState(false);

  // Stored photo previews so Rubab can drop in her real pictures anytime
  const [photos, setPhotos] = useState<Record<string, string | null>>({});

  // Editable personal notes on the Hobbies slide
  const [obsessions, setObsessions] = useState(DEFAULT_OBSESSIONS);
  const [favoriteQuote, setFavoriteQuote] = useState(DEFAULT_QUOTE);

  // Editable image captions stored separately from IndexedDB photo keys
  const [captions, setCaptions] = useState<Record<string, string>>({});

  useEffect(() => {
    // Load saved per-collection photography frame counts
    try {
      const rawCounts = localStorage.getItem('rf_photo_collection_counts');
      if (rawCounts) {
        const parsed = JSON.parse(rawCounts) as Record<string, number>;
        const loadedCounts: Record<string, number> = {};
        for (const c of PHOTOGRAPHY_COLLECTIONS) {
          const val = Number(parsed[c.id]);
          loadedCounts[c.id] =
            Number.isFinite(val) && val >= c.defaultCount ? Math.min(val, 24) : c.defaultCount;
        }
        setCollectionCounts(loadedCounts);
      }
    } catch {
      // Ignore malformed storage data
    }

    // Load any custom user-added photography categories
    try {
      const rawCustom = localStorage.getItem('rf_photo_custom_categories');
      if (rawCustom) {
        const parsedCustom = JSON.parse(rawCustom) as CustomPhotoCategory[];
        if (Array.isArray(parsedCustom)) {
          setCustomCategories(parsedCustom);
        }
      }
    } catch {
      // Ignore malformed storage data
    }

    const savedLabCount = Number(readStored('rf_lab_frame_count'));
    const count =
      Number.isFinite(savedLabCount) && savedLabCount >= INITIAL_LAB_FRAME_COUNT
        ? Math.min(savedLabCount, 24)
        : INITIAL_LAB_FRAME_COUNT;
    setLabFrameCount(count);

    // Hydrate all photos from IndexedDB (clearing stale pre-embed overrides once so
    // permanently embedded portrait, research, lab gallery, and achievement photos show immediately)
    let cancelled = false;
    const hydrate = async () => {
      let needsSync = false;
      try {
        needsSync = localStorage.getItem(EMBEDDED_SYNC_FLAG) !== 'done';
      } catch {
        needsSync = false;
      }

      if (needsSync) {
        await Promise.all(EMBEDDED_SYNC_KEYS.map((key) => deleteStoredPhoto(key)));
        try {
          const rawCaptions = localStorage.getItem('rf_captions_v1');
          if (rawCaptions) {
            const parsed = JSON.parse(rawCaptions) as Record<string, string>;
            if (parsed && typeof parsed === 'object') {
              for (const k of UPDATED_EMBEDDED_CAPTIONS) {
                delete parsed[k];
              }
              localStorage.setItem('rf_captions_v1', JSON.stringify(parsed));
              if (!cancelled) setCaptions(parsed);
            }
          }
          localStorage.setItem(EMBEDDED_SYNC_FLAG, 'done');
        } catch {
          // Ignore storage access errors
        }
      }

      let needsTeachSync = false;
      try {
        needsTeachSync = localStorage.getItem(EMBEDDED_TEACH_SYNC_FLAG) !== 'done';
      } catch {
        needsTeachSync = false;
      }
      if (needsTeachSync) {
        await Promise.all(EMBEDDED_TEACH_SYNC_KEYS.map((key) => deleteStoredPhoto(key)));
        try {
          localStorage.setItem(EMBEDDED_TEACH_SYNC_FLAG, 'done');
        } catch {
          // Ignore storage access errors
        }
      }

      let needsPhotoStudySync = false;
      try {
        needsPhotoStudySync = localStorage.getItem(EMBEDDED_PHOTO_STUDY_SYNC_FLAG) !== 'done';
      } catch {
        needsPhotoStudySync = false;
      }
      if (needsPhotoStudySync) {
        await Promise.all(EMBEDDED_PHOTO_STUDY_SYNC_KEYS.map((key) => deleteStoredPhoto(key)));
        try {
          localStorage.setItem(EMBEDDED_PHOTO_STUDY_SYNC_FLAG, 'done');
        } catch {
          // Ignore storage access errors
        }
      }

      let needsNatureSync = false;
      try {
        needsNatureSync = localStorage.getItem(EMBEDDED_NATURE_SYNC_FLAG) !== 'done';
      } catch {
        needsNatureSync = false;
      }
      if (needsNatureSync) {
        await Promise.all(EMBEDDED_NATURE_SYNC_KEYS.map((key) => deleteStoredPhoto(key)));
        try {
          localStorage.setItem(EMBEDDED_NATURE_SYNC_FLAG, 'done');
        } catch {
          // Ignore storage access errors
        }
      }

      let needsFloraSync = false;
      try {
        needsFloraSync = localStorage.getItem(EMBEDDED_FLORA_SYNC_FLAG) !== 'done';
      } catch {
        needsFloraSync = false;
      }
      if (needsFloraSync) {
        await Promise.all(EMBEDDED_FLORA_SYNC_KEYS.map((key) => deleteStoredPhoto(key)));
        try {
          localStorage.setItem(EMBEDDED_FLORA_SYNC_FLAG, 'done');
        } catch {
          // Ignore storage access errors
        }
      }

      let needsArchSync = false;
      try {
        needsArchSync = localStorage.getItem(EMBEDDED_ARCH_SYNC_FLAG) !== 'done';
      } catch {
        needsArchSync = false;
      }
      if (needsArchSync) {
        await Promise.all(EMBEDDED_ARCH_SYNC_KEYS.map((key) => deleteStoredPhoto(key)));
        try {
          localStorage.setItem(EMBEDDED_ARCH_SYNC_FLAG, 'done');
        } catch {
          // Ignore storage access errors
        }
      }

      let needsPeopleSync = false;
      try {
        needsPeopleSync = localStorage.getItem(EMBEDDED_PEOPLE_SYNC_FLAG) !== 'done';
      } catch {
        needsPeopleSync = false;
      }
      if (needsPeopleSync) {
        await Promise.all(EMBEDDED_PEOPLE_SYNC_KEYS.map((key) => deleteStoredPhoto(key)));
        try {
          localStorage.setItem(EMBEDDED_PEOPLE_SYNC_FLAG, 'done');
        } catch {
          // Ignore storage access errors
        }
      }

      let needsNightsSync = false;
      try {
        needsNightsSync = localStorage.getItem(EMBEDDED_NIGHTS_SYNC_FLAG) !== 'done';
      } catch {
        needsNightsSync = false;
      }
      if (needsNightsSync) {
        await Promise.all(EMBEDDED_NIGHTS_SYNC_KEYS.map((key) => deleteStoredPhoto(key)));
        try {
          localStorage.setItem(EMBEDDED_NIGHTS_SYNC_FLAG, 'done');
        } catch {
          // Ignore storage access errors
        }
      }

      let needsTravelSync = false;
      try {
        needsTravelSync = localStorage.getItem(EMBEDDED_TRAVEL_SYNC_FLAG) !== 'done';
      } catch {
        needsTravelSync = false;
      }
      if (needsTravelSync) {
        await Promise.all(EMBEDDED_TRAVEL_SYNC_KEYS.map((key) => deleteStoredPhoto(key)));
        try {
          localStorage.setItem(EMBEDDED_TRAVEL_SYNC_FLAG, 'done');
        } catch {
          // Ignore storage access errors
        }
      }

      const storedPhotos = await loadAllStoredPhotos();
      if (cancelled) return;
      setPhotos((prev) => ({ ...storedPhotos, ...prev }));
    };
    void hydrate();

    const savedObs = readStored('rf_hobbies_obsessions');
    const savedQuote = readStored('rf_hobbies_quote');
    if (savedObs !== null) setObsessions(savedObs);
    if (savedQuote !== null) setFavoriteQuote(savedQuote);

    try {
      const rawCaptions = localStorage.getItem('rf_captions_v1');
      if (rawCaptions) {
        const parsed = JSON.parse(rawCaptions) as Record<string, string>;
        if (parsed && typeof parsed === 'object') {
          const next = { ...parsed };
          let syncPending = false;
          try {
            syncPending = localStorage.getItem(EMBEDDED_SYNC_FLAG) !== 'done';
          } catch {
            syncPending = false;
          }
          if (syncPending) {
            for (const k of UPDATED_EMBEDDED_CAPTIONS) delete next[k];
          }
          setCaptions(next);
        }
      }
    } catch {
      // Ignore malformed storage data
    }

    return () => {
      cancelled = true;
    };
  }, []);

  const updateCaption = (key: string, val: string) => {
    setCaptions((prev) => {
      const next = { ...prev, [key]: val };
      try {
        localStorage.setItem('rf_captions_v1', JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  useEffect(() => {
    if (lightboxIndex === null || !lightboxItems || lightboxItems.length === 0) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
        setLightboxItems(null);
      }
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % lightboxItems.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + lightboxItems.length) % lightboxItems.length
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [lightboxIndex, lightboxItems]);

  const openLightbox = (
    items: { src: string; alt: string; title: string; caption?: string; lightBg?: boolean }[],
    index: number
  ) => {
    setLightboxItems(items);
    setLightboxIndex(index);
  };

  const addLabFrame = () => {
    setLabFrameCount((prev) => {
      const next = Math.min(prev + 1, 24);
      try {
        localStorage.setItem('rf_lab_frame_count', String(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  const addCollectionFrame = (collectionId: string, isCustom: boolean) => {
    if (isCustom) {
      setCustomCategories((prev) => {
        const next = prev.map((cat) =>
          cat.id === collectionId ? { ...cat, count: Math.min(cat.count + 1, 24) } : cat
        );
        try {
          localStorage.setItem('rf_photo_custom_categories', JSON.stringify(next));
        } catch {
          // Ignore storage errors
        }
        return next;
      });
      return;
    }

    setCollectionCounts((prev) => {
      const current = prev[collectionId] ?? 3;
      const next = { ...prev, [collectionId]: Math.min(current + 1, 24) };
      try {
        localStorage.setItem('rf_photo_collection_counts', JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  const handleAddCustomCategory = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = newCategoryTitle.trim();
    if (!cleaned) return;
    const id = `custom_${cleaned.toLowerCase().replace(/[^a-z0-9]+/g, '_')}_${Date.now()}`;
    const newCat: CustomPhotoCategory = {
      id,
      title: cleaned,
      subtitle: 'Custom photography collection',
      count: 3,
    };
    setCustomCategories((prev) => {
      const next = [...prev, newCat];
      try {
        localStorage.setItem('rf_photo_custom_categories', JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
    setNewCategoryTitle('');
    setAddingCategory(false);
  };

  const setPhoto = (key: string, val: string | null) => {
    setPhotos((prev) => ({ ...prev, [key]: val }));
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

  // Update highlighted top-nav item automatically as the visitor scrolls down the page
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

  // Track smooth reading progress bar and back-to-top button visibility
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

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setEmailCopied(true);
      window.setTimeout(() => setEmailCopied(false), 2000);
    } catch {
      // Fallback: open mailto if clipboard API is unavailable
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const handleObsessionsChange = (val: string) => {
    setObsessions(val);
    try {
      localStorage.setItem('rf_hobbies_obsessions', val);
    } catch {
      // Ignore storage errors
    }
  };

  const handleQuoteChange = (val: string) => {
    setFavoriteQuote(val);
    try {
      localStorage.setItem('rf_hobbies_quote', val);
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <div className="min-h-screen bg-canvas text-ink flex flex-col md:flex-row">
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
                        isActive ? 'text-accent font-semibold' : 'text-white/45 group-hover/nav:text-accent-light'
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
            <a
              href={PROFILE.stanfordPortfolio}
              target="_blank"
              rel="noopener noreferrer"
              title="Stanford PAI Portfolio"
              aria-label="Stanford PAI portfolio"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-accent border border-white/25 text-white text-[13px] font-bold hover:bg-white hover:text-accent transition-colors"
            >
              P
            </a>
          </div>
          <div className="font-times text-[13.5px] text-white/75 leading-relaxed">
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
          </div>
        </div>
      </aside>

      <div className="flex-1 min-w-0 flex flex-col">
      <main className="flex-1 w-full">
        {/* ================= SECTION 1: HOME ================= */}
        <div id="home" className="scroll-mt-20 md:scroll-mt-8 font-times">
          {/* Clean non-redundant editorial header introducing role + quick actions */}
          <section className="mx-auto max-w-[1060px] px-6 sm:px-10 lg:px-14 pt-8 pb-8 sm:pt-12 sm:pb-10">
            <div className="hero-fade flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b-2 border-ink">
              <div>
                <h1 className="text-[32px] sm:text-[42px] font-bold tracking-[0.015em] leading-[1.1] text-ink">
                  Prospective Graduate Student
                </h1>
                <p className="mt-1.5 text-[18px] sm:text-[20px] italic text-accent">
                  Chemistry &amp; AI · Quaid-i-Azam University, Islamabad — Pakistan’s top-ranked public research university (QS World University Rankings)
                </p>
                <p className="mt-1 text-[14.5px] sm:text-[15.5px] text-ink-muted">
                  Open to M.S. / M.Phil. / Ph.D. research opportunities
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
            <div className="hero-fade hero-fade-delay-1 mt-9 grid grid-cols-1 md:grid-cols-[260px_1fr] gap-8 sm:gap-11 items-start">
              <div className="mx-auto md:mx-0 w-[225px] sm:w-[260px] shrink-0 border-2 border-ink p-1.5 bg-white shadow-sm">
                <PhotoSlot
                  storageKey="rf_portrait"
                  alt="Portrait of Rubab Fawad"
                  variant="portrait"
                  aspectClass="aspect-[4/5]"
                  priority
                  defaultSrc="/assets/aistudio/WhatsApp_Image_2026-12-22_at_2.17.27_AM_a471e90e.jpeg"
                  value={photos['rf_portrait'] ?? null}
                  onOpenLightbox={() =>
                    openLightbox(
                      [
                        {
                          src:
                            photos['rf_portrait'] ??
                            '/assets/aistudio/WhatsApp_Image_2026-12-22_at_2.17.27_AM_a471e90e.jpeg',
                          alt: 'Portrait of Rubab Fawad',
                          title: 'Rubab Fawad',
                        },
                      ],
                      0
                    )
                  }
                />
              </div>

              <div>
                <h2 className="text-[22px] sm:text-[24px] font-bold text-ink underline decoration-accent decoration-2 underline-offset-[5px]">
                  About Me:
                </h2>

                  <div className="mt-4 space-y-3.5 text-[17px] sm:text-[18px] leading-[1.68] text-ink-secondary">
                    <p>
                      I am a <strong className="font-bold text-ink">prospective graduate student</strong> and Organic Chemistry graduate from{' '}
                      <button
                        type="button"
                        onClick={() => goToSlide('research')}
                        className="editorial-link text-ink cursor-pointer"
                      >
                        Quaid-i-Azam University (QAU)
                      </button>
                      , Islamabad — Pakistan’s top-ranked public research university (QS World University Rankings). My work sits at the intersection of{' '}
                      <strong className="font-bold text-ink">
                        organic synthesis, computer-aided drug design (CADD), and carbon-dot nanomedicine
                      </strong>
                      , focusing on molecular docking, ADMET profiling, and AI-assisted modeling.
                    </p>

                    <p>
                      I completed an intensive two-semester Advanced Organic Synthesis Lab, interned at{' '}
                      <button
                        type="button"
                        onClick={() => goToSlide('research')}
                        className="editorial-link text-ink cursor-pointer"
                      >
                        The Insilico Lab
                      </button>{' '}
                      and the{' '}
                      <button
                        type="button"
                        onClick={() => goToSlide('research')}
                        className="editorial-link text-ink cursor-pointer"
                      >
                        Multiomics Global Research Community
                      </button>
                      , and taught <em>Probability for AI</em> at{' '}
                      <a
                        href={PROFILE.stanfordPortfolio}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="editorial-link text-ink"
                      >
                        Stanford Code in Place
                      </a>
                      . I am eager to collaborate on research bridging experimental chemistry, computation, and real-world impact.
                    </p>
                  </div>
                </div>
              </div>

              {/* Clickable At a Glance & Achievements cards in a balanced 4×2 Navy / Burgundy checkerboard */}
              <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-3.5">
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
                      <div className="text-[22px] sm:text-[24px] font-bold tracking-[0.01em] leading-tight text-white tabular-nums">
                        {item.value}
                      </div>
                      <div className="mt-1 text-[14.5px] italic leading-snug text-white/85">
                        {item.label}
                      </div>
                    </div>
                    <div className="mt-3.5 pt-2 border-t border-white/15 flex items-center justify-between text-[12.5px] tracking-[0.025em] text-white/80 group-hover:text-white transition-colors">
                      <span>{item.actionLabel}</span>
                      <ArrowRight
                        className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </div>
                  </button>
                ))}
              </div>

              {/* Prior research experience row framed broadly so opportunities stay open */}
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
                <p className="mt-2 text-[17px] sm:text-[17.5px] italic text-ink-muted">
                  Peer-reviewed publication, technical reports, and recorded academic talks.
                </p>
                <div className="section-rule-draw mt-5" aria-hidden="true" />
              </ScrollReveal>

              <ScrollReveal className="mt-9">
                {/* PUBLICATIONS (2026) */}
                <div>
                  <h3 className="text-[17px] font-semibold uppercase tracking-[0.02em] underline text-ink">
                    Peer-Reviewed Publication (2026)
                  </h3>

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
                          {pub.authorsAfter} ({pub.year}). <em>{pub.journal}</em>, {pub.publisher}.{' '}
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
                            ScienceDirect <span className="font-mono text-[11.5px] text-ink-muted">[Paper]</span>
                          </a>
                          <button
                            type="button"
                            onClick={() => setActiveBibtex(pub)}
                            className="editorial-link text-ink cursor-pointer"
                          >
                            Cite <span className="font-mono text-[11.5px] text-ink-muted">[BibTeX / APA]</span>
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              openLightbox(
                                [
                                  {
                                    src:
                                      photos['rf_research_3'] ??
                                      '/assets/aistudio/Screenshot__847__dd29bc2a.png',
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
                            Graphical Abstract <span className="font-mono text-[11.5px] text-ink-muted">[Figure]</span>
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* PRESENTATIONS & REPORTS (2026) — single source of truth from portfolioData.ts */}
                <div className="mt-10 border-t border-rule/80 pt-8">
                  <h3 className="text-[17px] font-semibold uppercase tracking-[0.02em] underline text-ink">
                    Presentations &amp; Reports (2026)
                  </h3>

                  <ul className="academic-list mt-4 space-y-3 text-[17px] sm:text-[17.5px] leading-[1.62] text-ink">
                    {(() => {
                      const capstoneReportUrl =
                        PROJECTS.find((p) => p.id === 'drug-discovery-pipeline')?.links.find(
                          (l) => l.label === 'Report PDF'
                        )?.url ?? '';
                      const nanomedSlidesUrl =
                        PRESENTATIONS.find((p) => p.title.includes('Carbon Dot'))?.link.url ?? '';
                      const biphenylTalkUrl =
                        PRESENTATIONS.find((p) => p.title.includes('Biphenyl'))?.link.url ?? '';
                      return (
                        <>
                          {capstoneReportUrl && (
                            <li>
                              <a
                                href={capstoneReportUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="editorial-link text-ink font-medium"
                              >
                                Structure-Based Drug Screening Against Target 5QCU (Capstone Report)
                              </a>
                              , <em>The Insilico Lab</em>, Apr 2026{' '}
                              <span className="font-mono text-[11.5px] text-ink-muted">[PDF]</span>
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
                              , <em>Multiomics GRC</em>, Mar 2026{' '}
                              <span className="font-mono text-[11.5px] text-ink-muted">[Slides]</span>
                            </li>
                          )}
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
                              <span className="font-mono text-[11.5px] text-ink-muted">[Video]</span>
                            </li>
                          )}
                        </>
                      );
                    })()}
                  </ul>
                </div>
              </ScrollReveal>

              {/* Iconic serene horizontal timeline graphic */}
              <ScrollReveal className="mt-10">
                <TimelineGraphic />
              </ScrollReveal>

                {/* Warm personal closing */}
                <div className="mt-12 space-y-6 text-[17px] sm:text-[17.5px] leading-[1.7] text-ink-secondary">
                  <p>
                    I enjoy learning across disciplines—whether synthesizing new molecules, debugging computational pipelines, reading literature, or organizing campus science events. Scroll below for my{' '}
                    <button
                      type="button"
                      onClick={() => goToSlide('research')}
                      className="editorial-link text-ink cursor-pointer"
                    >
                      research
                    </button>
                    ,{' '}
                    <button
                      type="button"
                      onClick={() => goToSlide('achievements')}
                      className="editorial-link text-ink cursor-pointer"
                    >
                      achievements
                    </button>
                    ,{' '}
                    <button
                      type="button"
                      onClick={() => goToSlide('teaching')}
                      className="editorial-link text-ink cursor-pointer"
                    >
                      teaching &amp; talks
                    </button>
                    ,{' '}
                    <button
                      type="button"
                      onClick={() => goToSlide('hobbies')}
                      className="editorial-link text-ink cursor-pointer"
                    >
                      hobby &amp; photography
                    </button>
                    , and{' '}
                    <button
                      type="button"
                      onClick={() => goToSlide('cv')}
                      className="editorial-link text-ink font-semibold cursor-pointer"
                    >
                      CV
                    </button>
                    .
                  </p>
                </div>
            </div>
          </section>

        {/* ================= SECTION 2: RESEARCH ================= */}
        <section className="w-full bg-white">
        <div id="research" className="scroll-mt-20 md:scroll-mt-8 mx-auto max-w-[1060px] px-6 sm:px-10 lg:px-14 pt-13 pb-14">
          <ScrollReveal>
            <h2 className="text-[30px] sm:text-[38px] font-bold tracking-[0.015em] text-ink">
              Research &amp; Projects
            </h2>
            <p className="mt-2 text-[17px] sm:text-[17.5px] italic text-ink-muted">
              Computational drug design, nanomedicine, synthetic organic chemistry, and applied AI.
            </p>
            <div className="section-rule-draw mt-5" aria-hidden="true" />

            {/* Research & Projects gallery visuals */}
            <div className="stagger-grid mt-9 grid grid-cols-1 sm:grid-cols-3 gap-5">
              {(() => {
                const researchItems = [
                  {
                    key: 'rf_research_1',
                    alt: 'Organic synthesis lab work',
                    caption: 'Synthesis Lab (QAU)',
                    motif: 'hexagon' as const,
                    defaultSrc: '/assets/aistudio/WhatsApp_Image_2026-12-22_at_2.17.41_AM_6122e440.jpeg',
                    fit: 'cover' as const,
                    lightBg: false,
                  },
                  {
                    key: 'rf_research_2',
                    alt: 'Molecular docking visualization',
                    caption: '5QCU Docking Study',
                    motif: 'abstract' as const,
                    defaultSrc: '/assets/aistudio/Screenshot__516__cec25ad3.png',
                    fit: 'cover' as const,
                    lightBg: false,
                  },
                  {
                    key: 'rf_research_3',
                    alt: 'Carbon-dot nanomedicine figure',
                    caption: 'Graphical Abstract',
                    motif: 'network' as const,
                    defaultSrc: '/assets/aistudio/Screenshot__847__dd29bc2a.png',
                    fit: 'contain' as const,
                    lightBg: true,
                  },
                ];
                const lightboxList = researchItems.map((item) => ({
                  src: photos[item.key] ?? item.defaultSrc,
                  alt: item.alt,
                  title: captions[item.key] ?? item.caption,
                  lightBg: item.lightBg,
                }));
                return researchItems.map((item, idx) => (
                  <figure key={item.key}>
                    <PhotoSlot
                      storageKey={item.key}
                      alt={item.alt}
                      variant={item.motif}
                      aspectClass="aspect-[4/3]"
                      label="Add image"
                      fit={item.fit}
                      defaultSrc={item.defaultSrc}
                      value={photos[item.key] ?? null}
                      onImageChange={(val) => setPhoto(item.key, val)}
                      onOpenLightbox={() => openLightbox(lightboxList, idx)}
                    />
                    <figcaption className="mt-2 text-[13px] italic text-ink-muted">
                      <EditableCaption
                        value={captions[item.key] ?? item.caption}
                        placeholder="Add caption"
                        onChange={(val) => updateCaption(item.key, val)}
                        ariaLabel={`${item.caption} caption`}
                      />
                    </figcaption>
                  </figure>
                ));
              })()}
            </div>
            </ScrollReveal>

            <div className="mt-12 border-t border-rule pt-8 space-y-10 text-[17px] leading-[1.72] text-ink-secondary">
              {/* Research Experience */}
              <ScrollReveal>
              <div>
                <h2 className="text-[17px] font-semibold uppercase tracking-[0.02em] underline text-ink mb-6">
                  Research Experience
                </h2>

                <div className="space-y-9">
                  {RESEARCH_EXPERIENCE.map((item) => (
                    <article key={item.id}>
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="text-[17px] font-semibold text-ink">
                          {item.organization} — {item.role}
                        </h3>
                        <span className="font-times text-[14px] italic text-ink-muted tabular-nums">
                          {item.period}
                        </span>
                      </div>
                      <p className="text-[13.5px] italic text-ink-muted mt-0.5">{item.location}</p>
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

              {/* Education */}
              <ScrollReveal>
              <div id="education" className="scroll-mt-20 md:scroll-mt-10 border-t border-rule pt-8">
                <h2 className="text-[17px] font-semibold uppercase tracking-[0.02em] underline text-ink mb-4">
                  Education
                </h2>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-[17px] font-semibold text-ink">
                    {EDUCATION.institution}{' '}
                    <span className="font-normal italic text-accent">
                      — {EDUCATION.distinction}
                    </span>
                  </h3>
                  <span className="font-times text-[14px] italic text-ink-muted tabular-nums">
                    {EDUCATION.period}
                  </span>
                </div>
                <p className="mt-0.5 italic text-ink-secondary">
                  {EDUCATION.degree} (Major: {EDUCATION.major}) · CGPA: {EDUCATION.cgpa} ·{' '}
                  <strong className="not-italic font-semibold text-ink">{EDUCATION.standing}</strong>
                </p>
                <p className="mt-3">{EDUCATION.labTraining}</p>
                <p className="mt-2.5 text-[14.5px]">
                  <button
                    type="button"
                    onClick={() => goToSlide('lab-gallery')}
                    className="editorial-link text-ink cursor-pointer"
                  >
                    View undergraduate research lab gallery ({labFrameCount} frames)
                  </button>
                </p>
                <p className="mt-2.5">
                  <strong className="font-semibold text-ink">Relevant coursework:</strong>{' '}
                  {EDUCATION.coursework.join(', ')}.
                </p>
              </div>
              </ScrollReveal>

              {/* Projects */}
              <ScrollReveal>
              <div className="border-t border-rule pt-8">
                <h2 className="text-[17px] font-semibold uppercase tracking-[0.02em] underline text-ink mb-4">
                  International Hackathon Projects
                </h2>
                <ul className="academic-list space-y-4">
                  {PROJECTS.map((proj) => (
                    <li key={proj.id}>
                      <strong className="font-semibold text-ink">{proj.title}</strong> ({proj.tools.join(', ')}):{' '}
                      {proj.description}{' '}
                      <span className="space-x-3">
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
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
              </ScrollReveal>

              {/* Skills */}
              <ScrollReveal>
              <div className="border-t border-rule pt-8">
                <h2 className="text-[17px] font-semibold uppercase tracking-[0.02em] underline text-ink mb-4">
                  Skills &amp; Technical Tools
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {SKILLS.map((s) => (
                    <div key={s.group}>
                      <h3 className="font-semibold text-ink text-[16.5px]">{s.group}</h3>
                      <p className="mt-1 text-[16px] leading-relaxed">{s.items}</p>
                    </div>
                  ))}
                </div>
              </div>
              </ScrollReveal>
            </div>
        </div>
        </section>

        {/* ================= SECTION 3: UNDERGRAD LAB GALLERY ================= */}
        <section className="w-full bg-band-tint border-y border-rule/80">
        <div id="lab-gallery" className="scroll-mt-20 md:scroll-mt-8 mx-auto max-w-[1160px] px-6 sm:px-10 lg:px-14 pt-13 pb-14">
          <ScrollReveal>
            <div>
              <h2 className="text-[30px] sm:text-[38px] font-bold tracking-[0.015em] text-ink">
                Undergraduate Research Labs
              </h2>
              <p className="mt-2 text-[17px] italic text-ink-muted">
                Quaid-i-Azam University
              </p>
              <div className="section-rule-draw mt-5" aria-hidden="true" />
            </div>

            <div className="stagger-grid mt-9 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-6">
              {(() => {
                const labItems = Array.from({ length: labFrameCount }, (__, j) => {
                  const k = `rf_lab_gallery_${j + 1}`;
                  const fallback = DEFAULT_LAB_PHOTOS[j];
                  const src = photos[k] ?? fallback?.src ?? null;
                  return src
                    ? {
                        frameNum: j + 1,
                        src,
                        alt: fallback?.alt ?? `Undergraduate research lab photograph ${j + 1}`,
                        title: fallback?.label ?? `Lab Photograph ${String(j + 1).padStart(2, '0')}`,
                        caption: fallback?.alt ?? '',
                      }
                    : null;
                }).filter(
                  (x): x is { frameNum: number; src: string; alt: string; title: string; caption: string } => x !== null
                );

                return Array.from({ length: labFrameCount }, (_, idx) => {
                  const frameNum = idx + 1;
                  const key = `rf_lab_gallery_${frameNum}`;
                  const motif = LAB_MOTIFS[idx % LAB_MOTIFS.length];
                  const fallback = DEFAULT_LAB_PHOTOS[idx];
                  const overrideSrc = photos[key] ?? null;
                  const displayedSrc = overrideSrc ?? fallback?.src ?? null;
                  const altText = fallback?.alt ?? `Undergraduate research lab photograph ${frameNum}`;
                  const labelText = fallback?.label ?? `Lab Photograph ${String(frameNum).padStart(2, '0')}`;

                  return (
                    <figure key={key}>
                      <PhotoSlot
                        storageKey={key}
                        alt={altText}
                        variant={motif}
                        aspectClass="aspect-[4/3]"
                        label={`Add lab photo ${frameNum}`}
                        defaultSrc={fallback?.src}
                        value={overrideSrc}
                        onImageChange={(val) => setPhoto(key, val)}
                        onOpenLightbox={
                          displayedSrc
                            ? () => {
                                const lbIndex = labItems.findIndex(
                                  (item) => item.frameNum === frameNum
                                );
                                if (lbIndex >= 0) openLightbox(labItems, lbIndex);
                              }
                            : undefined
                        }
                      />
                      <figcaption className="mt-2 text-[13.5px] italic text-ink-muted">
                        {labelText}
                      </figcaption>
                    </figure>
                  );
                });
              })()}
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
            <p className="mt-2 text-[17px] sm:text-[17.5px] italic text-ink-muted">
              Academic honors, national awards, scientific conferences, and specialized coursework.
            </p>
            <div className="section-rule-draw mt-5" aria-hidden="true" />

            <div className="stagger-grid mt-9 grid grid-cols-1 sm:grid-cols-3 gap-5">
              {(() => {
                const achievementItems = [
                  {
                    key: 'rf_achieve_1',
                    alt: 'National Science Olympiad Batch-I 2026 certificate of recognition — 2nd Position Gold Award',
                    caption: 'National Chemistry Olympiad',
                    motif: 'hexagon' as const,
                    defaultSrc: '/assets/aistudio/download__3__55a6aacd.png',
                    fit: 'contain' as const,
                    lightBg: true,
                  },
                  {
                    key: 'rf_achieve_2',
                    alt: 'HEC scholarship cheque awarded to Rubab Fawad',
                    caption: 'HEC Scholarship Cheque',
                    motif: 'design' as const,
                    defaultSrc: '/assets/aistudio/WhatsApp_Image_2026-12-22_at_3.17.21_AM_4b4880ea.jpeg',
                    fit: 'cover' as const,
                    lightBg: false,
                  },
                  {
                    key: 'rf_achieve_3',
                    alt: "Prime Minister's Youth Laptop Scheme 2025 laptop and backpack",
                    caption: 'Laptop Awarded',
                    motif: 'network' as const,
                    defaultSrc: '/assets/aistudio/WhatsApp_Image_2026-12-22_at_3.18.49_AM_828b953f.jpeg',
                    fit: 'cover' as const,
                    lightBg: false,
                  },
                ];
                const lightboxList = achievementItems.map((item) => ({
                  src: photos[item.key] ?? item.defaultSrc,
                  alt: item.alt,
                  title: captions[item.key] ?? item.caption,
                  lightBg: item.lightBg,
                }));
                return achievementItems.map((item, idx) => (
                  <figure key={item.key}>
                    <PhotoSlot
                      storageKey={item.key}
                      alt={item.alt}
                      variant={item.motif}
                      aspectClass="aspect-[4/3]"
                      label="Add photo"
                      fit={item.fit}
                      defaultSrc={item.defaultSrc}
                      value={photos[item.key] ?? null}
                      onImageChange={(val) => setPhoto(item.key, val)}
                      onOpenLightbox={() => openLightbox(lightboxList, idx)}
                    />
                    <figcaption className="mt-2 text-[13px] italic text-ink-muted">
                      <EditableCaption
                        value={captions[item.key] ?? item.caption}
                        placeholder="Add caption"
                        onChange={(val) => updateCaption(item.key, val)}
                        ariaLabel={`${item.caption} caption`}
                      />
                    </figcaption>
                  </figure>
                ));
              })()}
            </div>
            </ScrollReveal>

            <div className="mt-12 border-t border-rule pt-8 space-y-10 text-[17px] leading-[1.7] text-ink-secondary">
              <ScrollReveal>
              <div>
                <h2 className="text-[17px] font-semibold uppercase tracking-[0.02em] underline text-ink mb-4">
                  Honors &amp; Awards
                </h2>
                <ul className="academic-list space-y-3">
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
                    <li key={item.title} id={anchorId} className="scroll-mt-24">
                      <strong className="font-semibold text-ink">{item.title}</strong>
                      {item.organization ? `, ${item.organization}` : ''}
                      {item.date ? ` (${item.date})` : ''}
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
                                className="editorial-link text-ink"
                              >
                                {l.label}
                              </a>
                            ))}
                          </span>
                        </>
                      )}
                    </li>
                    );
                  })}
                </ul>
              </div>
              </ScrollReveal>

              <ScrollReveal>
              <div className="border-t border-rule pt-8">
                <h2 className="text-[17px] font-semibold uppercase tracking-[0.02em] underline text-ink mb-4">
                  Conferences &amp; Scientific Engagement
                </h2>
                <ul className="academic-list space-y-3">
                  {CONFERENCES.map((item) => (
                    <li key={item.title}>
                      <strong className="font-semibold text-ink">{item.title}</strong>
                      {item.organization ? `, ${item.organization}` : ''}
                      {item.date ? ` (${item.date})` : ''}
                      {item.links && item.links.length > 0 && (
                        <>
                          {' — '}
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
                        </>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
              </ScrollReveal>

              <ScrollReveal>
              <div className="border-t border-rule pt-8">
                <h2 className="text-[17px] font-semibold uppercase tracking-[0.02em] underline text-ink mb-4">
                  Training &amp; Courses
                </h2>
                <ul className="academic-list space-y-3">
                  {TRAINING.map((item) => (
                    <li key={item.title}>
                      <strong className="font-semibold text-ink">{item.title}</strong>
                      {item.organization ? `, ${item.organization}` : ''}
                      {item.date ? ` (${item.date})` : ''}
                      {item.links && item.links.length > 0 && (
                        <>
                          {' — '}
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
                        </>
                      )}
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
            <p className="mt-2 text-[17px] sm:text-[17.5px] italic text-ink-muted">
              Mentoring international cohorts, academic presentations, and campus leadership.
            </p>
            <div className="section-rule-draw mt-5" aria-hidden="true" />

            <div className="stagger-grid mt-9 grid grid-cols-1 sm:grid-cols-3 gap-5">
              {(() => {
                const teachingItems = [
                  {
                    key: 'rf_teach_1',
                    alt: 'Stanford Probability for AI Section Leader dashboard — Rubab Section',
                    caption: 'Stanford Code in Place (PAI)',
                    motif: 'network' as const,
                    defaultSrc: '/assets/aistudio/Screenshot__849__1226dd03.png',
                    fit: 'contain' as const,
                    lightBg: true,
                  },
                  {
                    key: 'rf_teach_2',
                    alt: '3D substituted biphenyl molecular model showing axial chirality and atropisomerism',
                    caption: 'Stereochemistry Talk & Model',
                    motif: 'biphenyl' as const,
                    defaultSrc: '/assets/aistudio/WhatsApp_Image_2026-12-22_at_3.13.07_AM_eb54ab04.jpeg',
                    fit: 'cover' as const,
                    lightBg: false,
                  },
                  {
                    key: 'rf_teach_3',
                    alt: 'Decoding Nuclear and Chromatin Structure 3D outreach model display',
                    caption: 'QSS & Outreach Events',
                    motif: 'design' as const,
                    defaultSrc: '/assets/aistudio/WhatsApp_Image_2026-12-22_at_3.02.53_AM_fadbe6b9.jpeg',
                    fit: 'cover' as const,
                    lightBg: false,
                  },
                ];
                const lightboxList = teachingItems.map((item) => ({
                  src: photos[item.key] ?? item.defaultSrc,
                  alt: item.alt,
                  title: captions[item.key] ?? item.caption,
                  lightBg: item.lightBg,
                }));
                return teachingItems.map((item, idx) => (
                  <figure key={item.key}>
                    <PhotoSlot
                      storageKey={item.key}
                      alt={item.alt}
                      variant={item.motif}
                      aspectClass="aspect-[4/3]"
                      label="Add photo"
                      fit={item.fit}
                      defaultSrc={item.defaultSrc}
                      value={photos[item.key] ?? null}
                      onImageChange={(val) => setPhoto(item.key, val)}
                      onOpenLightbox={() => openLightbox(lightboxList, idx)}
                    />
                    <figcaption className="mt-2 text-[13px] italic text-ink-muted">
                      <EditableCaption
                        value={captions[item.key] ?? item.caption}
                        placeholder="Add caption"
                        onChange={(val) => updateCaption(item.key, val)}
                        ariaLabel={`${item.caption} caption`}
                      />
                    </figcaption>
                  </figure>
                ));
              })()}
            </div>
            </ScrollReveal>

            <div className="mt-12 border-t border-rule pt-8 space-y-10 text-[17px] leading-[1.72] text-ink-secondary">
              <ScrollReveal>
              <div>
                <h2 className="text-[17px] font-semibold uppercase tracking-[0.02em] underline text-ink mb-4">
                  Teaching Experience
                </h2>
                <h3 className="text-[17px] font-semibold text-ink">
                  {TEACHING.institution} — {TEACHING.role}
                </h3>
                <p className="font-times text-[14px] italic text-ink-muted mt-0.5 tabular-nums">
                  {TEACHING.period}
                </p>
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
                <h2 className="text-[17px] font-semibold uppercase tracking-[0.02em] underline text-ink mb-4">
                  Presentations
                </h2>
                <ul className="academic-list space-y-4">
                  {PRESENTATIONS.map((talk) => (
                    <li key={talk.title}>
                      <strong className="font-semibold text-ink">“{talk.title}”</strong> —{' '}
                      <em>{talk.venue}</em> ({talk.date}). {talk.description}{' '}
                      <a
                        href={talk.link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="editorial-link text-ink"
                      >
                        {talk.link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              </ScrollReveal>

              <ScrollReveal>
              <div className="border-t border-rule pt-8">
                <h2 className="text-[17px] font-semibold uppercase tracking-[0.02em] underline text-ink mb-4">
                  Leadership &amp; Service
                </h2>
                <ul className="academic-list space-y-4">
                  {LEADERSHIP.map((item) => (
                    <li key={item.title}>
                      <strong className="font-semibold text-ink">{item.title}</strong>,{' '}
                      <em>{item.organization}</em> ({item.date}): {item.description}{' '}
                      {item.links?.map((l) => (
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
            <p className="mt-2 text-[17px] sm:text-[17.5px] italic text-ink-muted">
              Photography, reading, visual storytelling, and the quiet moments beyond the laboratory.
            </p>
            <div className="section-rule-draw mt-5" aria-hidden="true" />

            {/* Dedicated Photography gallery with 3 generated sample photographs */}
            <div className="mt-9">
              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
                <h2 className="text-[17px] font-semibold uppercase tracking-[0.02em] underline text-ink">
                  Photography
                </h2>
                <span className="font-times text-[14px] italic text-ink-muted">
                  Click any photo to view larger
                </span>
              </div>

              <div className="stagger-grid grid grid-cols-1 sm:grid-cols-3 gap-5">
                {PHOTOGRAPHY_SAMPLES.map((sample, idx) => {
                  const titleVal = captions[`${sample.key}_title`] ?? sample.title;
                  const captionVal = captions[`${sample.key}_caption`] ?? sample.caption;

                  return (
                    <figure key={sample.key}>
                      <PhotoSlot
                        storageKey={sample.key}
                        alt={titleVal || sample.alt}
                        variant={sample.motif}
                        aspectClass="aspect-[4/3]"
                        label="Replace photo"
                        defaultSrc={sample.src}
                        value={photos[sample.key] ?? null}
                        onImageChange={(val) => setPhoto(sample.key, val)}
                        onOpenLightbox={() =>
                          openLightbox(
                            PHOTOGRAPHY_SAMPLES.map((s) => ({
                              src: photos[s.key] ?? s.src,
                              alt: captions[`${s.key}_title`] ?? s.title,
                              title: captions[`${s.key}_title`] ?? s.title,
                              caption: captions[`${s.key}_caption`] ?? s.caption,
                            })),
                            idx
                          )
                        }
                      />
                      <figcaption className="mt-2.5 space-y-0.5">
                        <EditableCaption
                          value={titleVal}
                          placeholder="Add title"
                          onChange={(val) => updateCaption(`${sample.key}_title`, val)}
                          ariaLabel={`Photo ${idx + 1} title`}
                          className="text-[14.5px] font-semibold text-ink"
                        />
                        <EditableCaption
                          value={captionVal}
                          placeholder="Add caption"
                          onChange={(val) => updateCaption(`${sample.key}_caption`, val)}
                          ariaLabel={`Photo ${idx + 1} caption`}
                          className="text-[12.5px] italic text-ink-muted"
                        />
                      </figcaption>
                    </figure>
                  );
                })}
              </div>

              {/* Collapsible thematic photography archive keeps focus balanced on academic sections */}
              <div className="mt-10 pt-6 border-t border-rule/80">
                {(() => {
                  const allCollections = [
                    ...PHOTOGRAPHY_COLLECTIONS.map((c) => ({
                      id: c.id,
                      title: c.title,
                      subtitle: c.subtitle,
                      count: collectionCounts[c.id] ?? c.defaultCount,
                      motifs: c.motifs,
                      defaultPhotos: c.defaultPhotos ?? [],
                      isCustom: false,
                    })),
                    ...customCategories.map((c) => ({
                      id: c.id,
                      title: c.title,
                      subtitle: c.subtitle,
                      count: c.count,
                      motifs: ['hexagon', 'network', 'design'] as const,
                      defaultPhotos: [] as readonly { src: string; alt: string }[],
                      isCustom: true,
                    })),
                  ];
                  const archivePhotoCount = allCollections.reduce((sum, c) => sum + c.count, 0);

                  return (
                    <>
                      <button
                        type="button"
                        onClick={() => setShowPhotoArchive((prev) => !prev)}
                        aria-expanded={showPhotoArchive}
                        className="group inline-flex items-center gap-2.5 border border-ink px-4 py-2 font-times text-[15.5px] text-ink hover:bg-ink hover:text-white transition-colors cursor-pointer"
                      >
                        <span>
                          {showPhotoArchive
                            ? 'Hide full photography archive'
                            : `View full photography archive (${archivePhotoCount} photos)`}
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
                          {allCollections.map((collection) => {
                            const frames = Array.from({ length: collection.count }, (_, idx) => {
                              const num = idx + 1;
                              const legacyPrefix =
                                collection.id === 'nature'
                                  ? 'nature'
                                  : collection.id === 'monuments-architecture'
                                  ? 'arch'
                                  : collection.id === 'people'
                                  ? 'people'
                                  : collection.id === 'nights-sunsets'
                                  ? 'night'
                                  : null;
                              const primaryKey = `rf_photo_${collection.id}_${num}`;
                              const legacyKey =
                                legacyPrefix && num <= 3 ? `rf_photo_${legacyPrefix}_${num}` : null;
                              const overrideSrc =
                                photos[primaryKey] ?? (legacyKey ? photos[legacyKey] : null) ?? null;
                              const fallback = collection.defaultPhotos[idx];
                              const displayedSrc = overrideSrc ?? fallback?.src ?? null;

                              return {
                                key: primaryKey,
                                alt: fallback?.alt ?? `${collection.title} photograph ${num}`,
                                motif: collection.motifs[idx % collection.motifs.length],
                                overrideSrc,
                                defaultSrc: fallback?.src,
                                displayedSrc,
                              };
                            });

                            const viewableItems = frames
                              .filter((f) => f.displayedSrc !== null)
                              .map((f) => ({
                                key: f.key,
                                src: f.displayedSrc as string,
                                alt: f.alt,
                                title: collection.title,
                              }));

                            return (
                              <div key={collection.id} className="pt-8 border-t border-rule">
                                <div className="mb-4">
                                  <h3 className="text-[17px] font-semibold text-ink">
                                    {collection.title}
                                  </h3>
                                  <span className="text-[13px] italic text-ink-muted">
                                    {collection.subtitle}
                                  </span>
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                                  {frames.map((frame) => (
                                    <PhotoSlot
                                      key={frame.key}
                                      storageKey={frame.key}
                                      alt={frame.alt}
                                      variant={frame.motif}
                                      aspectClass="aspect-[4/3]"
                                      label="Add photo"
                                      defaultSrc={frame.defaultSrc}
                                      value={frame.overrideSrc}
                                      onImageChange={(val) => setPhoto(frame.key, val)}
                                      onOpenLightbox={
                                        frame.displayedSrc
                                          ? () => {
                                              const lbIdx = viewableItems.findIndex(
                                                (item) => item.key === frame.key
                                              );
                                              if (lbIdx >= 0) openLightbox(viewableItems, lbIdx);
                                            }
                                          : undefined
                                      }
                                    />
                                  ))}
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </>
                  );
                })()}
              </div>
            </div>
            </ScrollReveal>

            <div className="mt-12 border-t border-rule pt-8 space-y-10 text-[17px] leading-[1.72] text-ink-secondary">
              {/* Travelling, Riding, Badminton & Exploring */}
              <ScrollReveal>
              <div>
                <h2 className="text-[17px] font-semibold uppercase tracking-[0.02em] underline text-ink mb-4">
                  Travelling, Riding, Badminton &amp; Exploring
                </h2>
                <div className="stagger-grid grid grid-cols-1 sm:grid-cols-3 gap-5 mb-6">
                  {(() => {
                    const adventureItems = [
                      {
                        key: 'rf_travel_1',
                        alt: 'Rubab pausing inside a rocky trail cavern while travelling',
                        caption: 'Travelling — Leaving familiar maps for wider views.',
                        motif: 'network' as const,
                        defaultSrc: '/assets/aistudio/WhatsApp_Image_2026-12-22_at_2.17.26_AM__1__3c5158ce.jpeg',
                      },
                      {
                        key: 'rf_riding_1',
                        alt: 'Rubab riding a horse across a green mountain meadow with towering peaks behind',
                        caption: 'Riding — Open roads, steady wind, and clear thoughts.',
                        motif: 'biphenyl' as const,
                        defaultSrc: '/assets/aistudio/WhatsApp_Image_2026-12-22_at_2.17.27_AM__2__8d45e452.jpeg',
                      },
                      {
                        key: 'rf_exploring_1',
                        alt: 'Rubab examining a detailed white architectural scale model in a museum',
                        caption: 'Exploring — Curiosity carried beyond the routine.',
                        motif: 'design' as const,
                        defaultSrc: '/assets/aistudio/WhatsApp_Image_2026-12-22_at_2.17.22_AM_1f153a0b.jpeg',
                      },
                    ];
                    const lightboxList = adventureItems.map((item) => ({
                      src: photos[item.key] ?? item.defaultSrc,
                      alt: item.alt,
                      title: captions[item.key] ?? item.caption,
                    }));
                    return adventureItems.map((item, idx) => (
                      <figure key={item.key}>
                        <PhotoSlot
                          storageKey={item.key}
                          alt={item.alt}
                          variant={item.motif}
                          aspectClass="aspect-[4/3]"
                          label="Add photo"
                          defaultSrc={item.defaultSrc}
                          value={photos[item.key] ?? null}
                          onImageChange={(val) => setPhoto(item.key, val)}
                          onOpenLightbox={() => openLightbox(lightboxList, idx)}
                        />
                        <figcaption className="mt-2 text-[13px] italic text-ink-muted">
                          <EditableCaption
                            value={captions[item.key] ?? item.caption}
                            placeholder="Add caption"
                            onChange={(val) => updateCaption(item.key, val)}
                            ariaLabel={`${item.caption} caption`}
                          />
                        </figcaption>
                      </figure>
                    ));
                  })()}
                </div>
                <ul className="academic-list space-y-2.5">
                  <li>
                    <strong className="font-semibold text-ink">Travelling:</strong>{' '}
                    Visiting new places, experiencing different surroundings, and turning journeys into visual stories.
                  </li>
                  <li>
                    <strong className="font-semibold text-ink">Riding:</strong>{' '}
                    Enjoying open roads, fresh air, and the sense of freedom and focus that comes with riding.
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
                <h2 className="text-[17px] font-semibold underline text-ink mb-3">
                  Outside the Laboratory:
                </h2>
                <ul className="academic-list space-y-2.5">
                  <li>
                    <strong className="font-semibold text-ink">Photography:</strong>{' '}
                    Observing light, quiet landscapes, study spaces, and everyday scientific beauty through a calm minimalist lens.
                  </li>
                  <li>
                    <strong className="font-semibold text-ink">Reading — Webtoons, Novels, Fiction &amp; Psychology:</strong>{' '}
                    An avid reader of webtoons, novels, literary fiction, and psychology—also serving as an active member and organizer with the Quaidian Library Society’s Readers Club, coordinating the annual Book &amp; Fun Fair and community reading initiatives.
                  </li>
                  <li>
                    <strong className="font-semibold text-ink">Visual Science Communication:</strong>{' '}
                    Designing clear posters, invitations, and short videos to make scientific seminars welcoming and easy to follow.
                  </li>
                </ul>
              </div>

              <div className="border-t border-rule pt-8 space-y-6">
                <div>
                  <h3 className="text-[17px] font-semibold underline text-ink mb-2">
                    Obsessions:
                  </h3>
                  <p className="text-[17px] leading-relaxed text-ink-secondary">
                    {obsessions}
                  </p>
                </div>

                <div>
                  <h3 className="text-[17px] font-semibold underline text-ink mb-2">
                    Favorite Quote:
                  </h3>
                  <p className="text-[17px] italic leading-relaxed text-ink-secondary">
                    {favoriteQuote}
                  </p>
                </div>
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
              <div className="flex items-center gap-5 font-times text-[15px]">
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
              E-mail:{' '}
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
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="underline text-ink hover:text-accent transition-colors"
            >
              LinkedIn
            </a>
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

      {/* Minimalist fullscreen lightbox viewer for Hobby photography & Lab gallery */}
      {lightboxIndex !== null && lightboxItems && lightboxItems[lightboxIndex] && (
        <div
          className="lightbox-backdrop fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/92 p-4 sm:p-8"
          onClick={() => {
            setLightboxIndex(null);
            setLightboxItems(null);
          }}
          role="dialog"
          aria-modal="true"
          aria-label="Image viewer"
        >
          <div
            className="absolute top-5 left-5 font-mono text-[12px] tracking-[0.06em] text-white/70 tabular-nums"
            aria-live="polite"
          >
            {lightboxIndex + 1} / {lightboxItems.length}
          </div>

          <button
            type="button"
            onClick={() => {
              setLightboxIndex(null);
              setLightboxItems(null);
            }}
            aria-label="Close photograph"
            className="absolute top-4 right-4 p-2 text-white/80 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>

          <div
            className="relative max-w-4xl w-full flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              key={lightboxIndex}
              src={lightboxItems[lightboxIndex].src}
              alt={lightboxItems[lightboxIndex].alt}
              referrerPolicy="no-referrer"
              className={`lightbox-image-enter max-h-[75vh] w-auto object-contain shadow-2xl ${lightboxItems[lightboxIndex].lightBg ? 'bg-white' : ''}`}
            />
            <div className="mt-5 w-full flex items-center justify-between gap-4 text-white/90">
              {lightboxItems.length > 1 ? (
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex(
                      (lightboxIndex - 1 + lightboxItems.length) %
                        lightboxItems.length
                    )
                  }
                  aria-label="Previous photograph"
                  className="p-2 text-white/75 hover:text-white hover:-translate-x-0.5 transition-all cursor-pointer"
                >
                  <ArrowLeft className="w-5 h-5" />
                </button>
              ) : (
                <span className="w-9" />
              )}
              <div className="text-center">
                <p className="font-times text-lg">
                  {lightboxItems[lightboxIndex].title}
                </p>
                {lightboxItems[lightboxIndex].caption && (
                  <p className="font-times text-sm italic text-white/75 mt-0.5">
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
                  className="p-2 text-white/75 hover:text-white hover:translate-x-0.5 transition-all cursor-pointer"
                >
                  <ArrowRight className="w-5 h-5" />
                </button>
              ) : (
                <span className="w-9" />
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
