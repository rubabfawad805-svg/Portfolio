import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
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
import { deleteStoredPhoto, loadAllStoredPhotos } from './lib/photoStore';

type SlideId = 'home' | 'research' | 'lab-gallery' | 'achievements' | 'teaching' | 'hobbies' | 'cv';

const SLIDES: { id: SlideId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'research', label: 'Research' },
  { id: 'lab-gallery', label: 'Lab Gallery' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'teaching', label: 'Teaching' },
  { id: 'hobbies', label: 'Hobby' },
  { id: 'cv', label: 'CV' },
];

const INITIAL_LAB_FRAME_COUNT = 8;
const LAB_MOTIFS = ['hexagon', 'abstract', 'biphenyl', 'network', 'hexagon', 'design', 'abstract', 'biphenyl'] as const;
const DEFAULT_LAB_PHOTOS: readonly { src: string; alt: string }[] = [
  {
    src: '/assets/aistudio/WhatsApp_Image_2026-12-22_at_2.17.34_AM_00528a17.jpeg',
    alt: 'Capillary tubes inside melting point apparatus under warm illumination',
  },
  {
    src: '/assets/aistudio/WhatsApp_Image_2026-12-22_at_2.17.37_AM_72c54394.jpeg',
    alt: 'Borosilicate beaker mounted on laboratory water bath setup',
  },
  {
    src: '/assets/aistudio/WhatsApp_Image_2026-12-22_at_2.57.20_AM_f6a0ab13.jpeg',
    alt: 'pH testing with litmus paper beneath a burette over a reddish-brown reaction mixture',
  },
  {
    src: '/assets/aistudio/WhatsApp_Image_2026-12-22_at_2.57.22_AM__1__9bc13521.jpeg',
    alt: 'Round-bottom flask seated in a blue woven heating mantle',
  },
  {
    src: '/assets/aistudio/WhatsApp_Image_2026-12-22_at_2.17.40_AM_d2a4de45.jpeg',
    alt: 'Gravity filtration collecting a golden filtrate in an Erlenmeyer flask',
  },
  {
    src: '/assets/aistudio/WhatsApp_Image_2026-12-22_at_2.57.21_AM_f233fec2.jpeg',
    alt: 'Graduated cylinder containing suspended crystalline precipitate',
  },
  {
    src: '/assets/aistudio/WhatsApp_Image_2026-12-22_at_2.57.22_AM_068eaaf6.jpeg',
    alt: 'Magenta solution in a beaker next to a conductivity meter',
  },
  {
    src: '/assets/aistudio/WhatsApp_Image_2026-12-22_at_2.17.38_AM__1__b924821a.jpeg',
    alt: 'Amber solution with settled layer inside a 50 mL beaker',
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
    return () => window.removeEventListener('keydown', handleKey);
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
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentIdx = SLIDES.findIndex((s) => s.id === activeSlide);
  const prevSlide = currentIdx > 0 ? SLIDES[currentIdx - 1] : null;
  const nextSlide = currentIdx < SLIDES.length - 1 ? SLIDES[currentIdx + 1] : null;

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
    <div className="min-h-screen bg-canvas text-ink flex flex-col">
      {/* Whisper-quiet single-row header matching the reference PDF */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-8 px-6 sm:px-10">
          <button
            type="button"
            onClick={() => goToSlide('home')}
            className="font-sans text-[15px] font-medium text-[#9e9e9e] hover:text-ink transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {PROFILE.name}
          </button>

          <nav
            className="hidden md:flex items-center gap-6 lg:gap-7 font-sans text-[12.5px] text-[#8f8f8f]"
            aria-label="Portfolio slides"
          >
            {SLIDES.slice(0, SLIDES.length - 1).map((slide) => {
              const isActive = activeSlide === slide.id;
              return (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => goToSlide(slide.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'text-ink underline underline-offset-4'
                      : 'hover:text-ink'
                  }`}
                >
                  {slide.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => goToSlide('cv')}
              aria-current={activeSlide === 'cv' ? 'page' : undefined}
              className={`hidden md:inline-block font-sans text-[12.5px] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeSlide === 'cv'
                  ? 'text-ink underline underline-offset-4 font-medium'
                  : 'text-[#8f8f8f] hover:text-ink'
              }`}
            >
              CV
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="md:hidden p-2 text-ink-secondary hover:text-ink cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav
            className="md:hidden border-t border-rule bg-white px-6 py-4 space-y-1 font-sans text-sm"
            aria-label="Mobile portfolio slides"
          >
            {SLIDES.map((slide) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => goToSlide(slide.id)}
                className={`block w-full text-left py-2 cursor-pointer ${
                  activeSlide === slide.id ? 'text-ink font-medium underline underline-offset-4' : 'text-[#6f6f6f]'
                }`}
              >
                {slide.label}
              </button>
            ))}
          </nav>
        )}
      </header>

      <main className="flex-1 w-full">
        {/* ================= SLIDE 1: HOME ================= */}
        {activeSlide === 'home' && (
          <div key="home" className="slide-enter">
            {/* Opening minimal identity band echoing Page 1 of the reference PDF */}
            <section className="mx-auto max-w-[920px] px-6 sm:px-10 pt-10 pb-8 sm:pt-14 sm:pb-10">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10 sm:mb-12">
                <div>
                  <h1 className="font-serif text-[16px] sm:text-[18px] font-normal tracking-[0.04em] text-[#7a7a7a]">
                    Rubab <span className="tracking-[0.08em]">FAWAD</span>
                  </h1>
                  <p className="mt-1 font-serif text-[13.5px] text-[#8f8f8f] flex flex-wrap items-center gap-x-2.5 gap-y-0.5 tabular-nums">
                    <a
                      href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                      className="hover:text-ink transition-colors"
                    >
                      {PROFILE.phone}
                    </a>
                    <span aria-hidden="true">·</span>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="hover:text-ink transition-colors"
                    >
                      {PROFILE.email}
                    </a>
                    <span aria-hidden="true">·</span>
                    <a
                      href={PROFILE.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline hover:text-ink transition-colors"
                    >
                      LinkedIn
                    </a>
                  </p>
                </div>

                {/* Subtle monochrome circular academic links matching Page 1 */}
                <div className="flex items-center gap-3.5" aria-label="Academic links">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    title="Email"
                    aria-label="Email Rubab Fawad"
                    className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-ink text-white hover:opacity-75 transition-opacity"
                  >
                    <Mail className="w-3 h-3" aria-hidden="true" />
                  </a>
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="LinkedIn"
                    aria-label="LinkedIn profile"
                    className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-ink text-white hover:opacity-75 transition-opacity"
                  >
                    <Linkedin className="w-3 h-3" aria-hidden="true" />
                  </a>
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="GitHub"
                    aria-label="GitHub profile"
                    className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-ink text-white hover:opacity-75 transition-opacity"
                  >
                    <Github className="w-3 h-3" aria-hidden="true" />
                  </a>
                  <a
                    href={PROFILE.stanfordPortfolio}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Stanford PAI Portfolio"
                    aria-label="Stanford PAI portfolio"
                    className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-ink text-white font-serif text-[11px] font-semibold hover:opacity-75 transition-opacity"
                  >
                    P
                  </a>
                </div>
              </div>

              {/* Iconic centered fine-art black-and-white portrait frame (Page 2) */}
              <div className="mx-auto max-w-[680px]">
                <PhotoSlot
                  storageKey="rf_portrait"
                  alt="Portrait of Rubab Fawad"
                  variant="portrait"
                  aspectClass="aspect-[20/19]"
                  label="Replace portrait"
                  grayscale
                  defaultSrc="/assets/aistudio/WhatsApp_Image_2026-12-22_at_2.17.27_AM_a471e90e.jpeg"
                  value={photos['rf_portrait'] ?? null}
                  onImageChange={(val) => setPhoto('rf_portrait', val)}
                />
              </div>
            </section>

            {/* Classic narrow academic reading column echoing Page 3 */}
            <section className="mx-auto max-w-[820px] px-6 sm:px-10 pt-10 sm:pt-14 pb-12">
              <div className="border-t border-rule pt-8">
                <h2 className="text-[15.5px] font-semibold underline text-ink">
                  About Me:
                </h2>

                <div className="mt-4 space-y-4 text-[15.5px] leading-[1.72] text-ink-secondary">
                  <p>
                    I am a <strong className="font-semibold text-ink">prospective graduate student</strong> actively seeking research opportunities, and an Organic Chemistry graduate from{' '}
                    <button
                      type="button"
                      onClick={() => goToSlide('research')}
                      className="underline text-ink hover:opacity-70 cursor-pointer"
                    >
                      Quaid-i-Azam University (QAU)
                    </button>
                    , Islamabad. I have had the opportunity to work at the intersection of{' '}
                    <strong className="font-semibold text-ink">
                      organic synthesis, computer-aided drug design (CADD), and carbon-dot nanomedicine
                    </strong>
                    , with a focus on molecular docking, ADMET profiling, and AI-assisted modeling—and I am equally eager to explore adjacent and emerging fields at the same time.
                  </p>

                  <p>
                    I completed an intensive two-semester Advanced Organic Synthesis Lab synthesizing heterocyclic derivatives and polymers, served as a Research Intern at{' '}
                    <button
                      type="button"
                      onClick={() => goToSlide('research')}
                      className="underline text-ink hover:opacity-70 cursor-pointer"
                    >
                      The Insilico Lab
                    </button>{' '}
                    and the{' '}
                    <button
                      type="button"
                      onClick={() => goToSlide('research')}
                      className="underline text-ink hover:opacity-70 cursor-pointer"
                    >
                      Multiomics Global Research Community
                    </button>
                    , and placed <strong className="font-semibold text-ink">2nd Rank Nationwide</strong> (99/100, Gold Award) in the National Chemistry Olympiad.
                  </p>

                  <p>
                    I also taught <em>Probability for Artificial Intelligence</em> as a Section Leader at{' '}
                    <a
                      href={PROFILE.stanfordPortfolio}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline text-ink hover:opacity-70"
                    >
                      Stanford Code in Place
                    </a>{' '}
                    (selected among the top 500 of 2,700 global applicants). While I am grateful for the research foundation I have built in these fields, I remain open to new directions and collaborations that bridge experimental science, computation, and real-world impact.
                  </p>
                </div>

                {/* PUBLICATIONS (2026) — square bullets & underlined titles matching Page 3 */}
                <div className="mt-12">
                  <h2 className="text-[15.5px] font-semibold uppercase tracking-[0.02em] underline text-ink">
                    Publications (2026)
                  </h2>

                  <ul className="academic-list mt-4 space-y-2.5 text-[15.5px] leading-[1.6] text-ink">
                    {PUBLICATIONS.map((pub) => (
                      <li key={pub.id}>
                        <a
                          href={pub.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="underline hover:opacity-70"
                        >
                          {pub.title.replace(/\.$/, '')}
                        </a>
                        , <em>{pub.journal}</em>, {pub.year} (First author · Q1, IF {pub.impactFactor})
                        {' — '}
                        <button
                          type="button"
                          onClick={() => setActiveBibtex(pub)}
                          className="underline text-ink-secondary hover:text-ink cursor-pointer"
                        >
                          BibTeX
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* PRESENTATIONS & REPORTS (2026) — properly separated from peer-reviewed publication */}
                <div className="mt-9">
                  <h2 className="text-[15.5px] font-semibold uppercase tracking-[0.02em] underline text-ink">
                    Presentations &amp; Reports (2026)
                  </h2>

                  <ul className="academic-list mt-4 space-y-2.5 text-[15.5px] leading-[1.6] text-ink">
                    <li>
                      <a
                        href="https://github.com/rubabfawad805-svg/Capstone_Project/blob/main/report.pdf"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline hover:opacity-70"
                      >
                        Structure-Based Drug Screening Against Target 5QCU (Capstone Report)
                      </a>
                      , <em>The Insilico Lab</em>, Apr 2026
                    </li>
                    <li>
                      <a
                        href="https://docs.google.com/presentation/d/1cgRD8Pa4DSqrMqjvI2nkSBGzE02evaLv1So_Rsz13PU/edit?usp=sharing"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline hover:opacity-70"
                      >
                        Carbon Dot–Based Nanomedicine for Breast Cancer Applications (Proposal Talk)
                      </a>
                      , <em>Multiomics GRC</em>, Mar 2026
                    </li>
                    <li>
                      <a
                        href="https://youtu.be/t0YZd8kKKtY?si=Rqd6UDg4IC8yMTVn"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline hover:opacity-70"
                      >
                        Stereochemical Analysis of Substituted Biphenyl (Oral Presentation &amp; 3D Model)
                      </a>
                      , <em>QAU</em>, Jun 2026
                    </li>
                  </ul>
                </div>

                {/* Iconic serene horizontal timeline graphic matching Page 3 */}
                <div className="mt-10">
                  <TimelineGraphic />
                </div>

                {/* Warm personal closing echoing Page 4 */}
                <div className="mt-12 space-y-5 text-[15.5px] leading-[1.72] text-ink-secondary">
                  <p>
                    I enjoy learning across disciplines—whether synthesizing new molecules, debugging computational pipelines, reading literature, or organizing campus science events. Explore the slides above for my{' '}
                    <button
                      type="button"
                      onClick={() => goToSlide('research')}
                      className="underline text-ink hover:opacity-70 cursor-pointer"
                    >
                      research
                    </button>
                    ,{' '}
                    <button
                      type="button"
                      onClick={() => goToSlide('achievements')}
                      className="underline text-ink hover:opacity-70 cursor-pointer"
                    >
                      achievements
                    </button>
                    ,{' '}
                    <button
                      type="button"
                      onClick={() => goToSlide('teaching')}
                      className="underline text-ink hover:opacity-70 cursor-pointer"
                    >
                      teaching &amp; talks
                    </button>
                    , and{' '}
                    <button
                      type="button"
                      onClick={() => goToSlide('hobbies')}
                      className="underline text-ink hover:opacity-70 cursor-pointer"
                    >
                      hobby &amp; photography
                    </button>
                    .
                  </p>

                  <div>
                    <h3 className="text-[15px] font-semibold underline text-ink">
                      Obsessions:
                    </h3>
                    <p className="mt-1.5">{obsessions}</p>
                  </div>

                  <div>
                    <h3 className="text-[15px] font-semibold underline text-ink">
                      Favorite Quote:
                    </h3>
                    <p className="mt-1.5 italic text-ink-secondary">{favoriteQuote}</p>
                  </div>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* ================= SLIDE 2: RESEARCH ================= */}
        {activeSlide === 'research' && (
          <div key="research" className="slide-enter mx-auto max-w-[820px] px-6 sm:px-10 pt-10 sm:pt-14 pb-12">
            <h1 className="text-[28px] sm:text-[34px] font-normal tracking-[0.02em] text-ink">
              Research &amp; Projects
            </h1>
            <p className="mt-2 text-[15.5px] italic text-ink-muted">
              Computational drug design, nanomedicine, synthetic organic chemistry, and applied AI.
            </p>

            {/* Research & Projects gallery visuals */}
            <div className="mt-9 grid grid-cols-1 sm:grid-cols-3 gap-5">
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

            <div className="mt-12 border-t border-rule pt-8 space-y-10 text-[15.5px] leading-[1.72] text-ink-secondary">
              {/* Research Experience */}
              <div>
                <h2 className="text-[15.5px] font-semibold uppercase tracking-[0.02em] underline text-ink mb-6">
                  Research Experience
                </h2>

                <div className="space-y-9">
                  {RESEARCH_EXPERIENCE.map((item) => (
                    <article key={item.id}>
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="text-[17px] font-semibold text-ink">
                          {item.organization} — {item.role}
                        </h3>
                        <span className="font-sans text-[12px] text-ink-muted tabular-nums">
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
                            className="underline text-ink hover:opacity-70"
                          >
                            {l.label}
                          </a>
                        ))}
                      </p>
                    </article>
                  ))}
                </div>
              </div>

              {/* Education */}
              <div className="border-t border-rule pt-8">
                <h2 className="text-[15.5px] font-semibold uppercase tracking-[0.02em] underline text-ink mb-4">
                  Education
                </h2>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-[17px] font-semibold text-ink">
                    {EDUCATION.institution}
                  </h3>
                  <span className="font-sans text-[12px] text-ink-muted tabular-nums">
                    {EDUCATION.period}
                  </span>
                </div>
                <p className="mt-0.5 italic text-ink-secondary">
                  {EDUCATION.degree} (Major: {EDUCATION.major}) · CGPA: {EDUCATION.cgpa}
                </p>
                <p className="mt-3">{EDUCATION.labTraining}</p>
                <p className="mt-2.5 text-[14.5px]">
                  <button
                    type="button"
                    onClick={() => goToSlide('lab-gallery')}
                    className="underline text-ink hover:opacity-70 cursor-pointer"
                  >
                    View undergraduate research lab gallery ({labFrameCount} frames)
                  </button>
                </p>
                <p className="mt-2.5">
                  <strong className="font-semibold text-ink">Relevant coursework:</strong>{' '}
                  {EDUCATION.coursework.join(', ')}.
                </p>
              </div>

              {/* Projects */}
              <div className="border-t border-rule pt-8">
                <h2 className="text-[15.5px] font-semibold uppercase tracking-[0.02em] underline text-ink mb-4">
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
                            className="underline text-ink hover:opacity-70"
                          >
                            {l.label}
                          </a>
                        ))}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Skills */}
              <div className="border-t border-rule pt-8">
                <h2 className="text-[15.5px] font-semibold uppercase tracking-[0.02em] underline text-ink mb-4">
                  Skills &amp; Technical Tools
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {SKILLS.map((s) => (
                    <div key={s.group}>
                      <h3 className="font-semibold text-ink text-[15px]">{s.group}</h3>
                      <p className="mt-1 text-[14.5px] leading-relaxed">{s.items}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ================= SLIDE 3: UNDERGRAD LAB GALLERY (IMAGES ONLY) ================= */}
        {activeSlide === 'lab-gallery' && (
          <div key="lab-gallery" className="slide-enter mx-auto max-w-[1040px] px-6 sm:px-10 pt-10 sm:pt-14 pb-12">
            <div className="flex flex-wrap items-baseline justify-between gap-4">
              <div>
                <h1 className="text-[28px] sm:text-[34px] font-normal tracking-[0.02em] text-ink">
                  Undergraduate Research Labs
                </h1>
                <p className="mt-1.5 text-[15px] italic text-ink-muted">
                  Quaid-i-Azam University — {labFrameCount} image frames
                </p>
              </div>
              {labFrameCount < 24 && (
                <button
                  type="button"
                  onClick={addLabFrame}
                  className="font-sans text-[12px] text-ink-secondary underline underline-offset-4 hover:text-ink transition-colors cursor-pointer whitespace-nowrap"
                >
                  + Add image frame
                </button>
              )}
            </div>

            <div className="mt-9 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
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
                        title: `Lab Photograph ${String(j + 1).padStart(2, '0')}`,
                      }
                    : null;
                }).filter(
                  (x): x is { frameNum: number; src: string; alt: string; title: string } => x !== null
                );

                return Array.from({ length: labFrameCount }, (_, idx) => {
                  const frameNum = idx + 1;
                  const key = `rf_lab_gallery_${frameNum}`;
                  const motif = LAB_MOTIFS[idx % LAB_MOTIFS.length];
                  const fallback = DEFAULT_LAB_PHOTOS[idx];
                  const overrideSrc = photos[key] ?? null;
                  const displayedSrc = overrideSrc ?? fallback?.src ?? null;
                  const altText = fallback?.alt ?? `Undergraduate research lab photograph ${frameNum}`;

                  return (
                    <PhotoSlot
                      key={key}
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
                  );
                });
              })()}
            </div>
          </div>
        )}

        {/* ================= SLIDE 4: ACHIEVEMENTS ================= */}
        {activeSlide === 'achievements' && (
          <div key="achievements" className="slide-enter mx-auto max-w-[820px] px-6 sm:px-10 pt-10 sm:pt-14 pb-12">
            <h1 className="text-[28px] sm:text-[34px] font-normal tracking-[0.02em] text-ink">
              Achievements &amp; Training
            </h1>
            <p className="mt-2 text-[15.5px] italic text-ink-muted">
              Academic honors, national awards, scientific conferences, and specialized coursework.
            </p>

            <div className="mt-9 grid grid-cols-1 sm:grid-cols-3 gap-5">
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

            <div className="mt-12 border-t border-rule pt-8 space-y-10 text-[15.5px] leading-[1.7] text-ink-secondary">
              <div>
                <h2 className="text-[15.5px] font-semibold uppercase tracking-[0.02em] underline text-ink mb-4">
                  Honors &amp; Awards
                </h2>
                <ul className="academic-list space-y-3">
                  {HONORS.map((item) => (
                    <li key={item.title}>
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
                                className="underline text-ink hover:opacity-70"
                              >
                                {l.label}
                              </a>
                            ))}
                          </span>
                        </>
                      )}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-rule pt-8">
                <h2 className="text-[15.5px] font-semibold uppercase tracking-[0.02em] underline text-ink mb-4">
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
                              className="underline text-ink hover:opacity-70"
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

              <div className="border-t border-rule pt-8">
                <h2 className="text-[15.5px] font-semibold uppercase tracking-[0.02em] underline text-ink mb-4">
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
                              className="underline text-ink hover:opacity-70"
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
            </div>
          </div>
        )}

        {/* ================= SLIDE 4: TEACHING & TALKS ================= */}
        {activeSlide === 'teaching' && (
          <div key="teaching" className="slide-enter mx-auto max-w-[820px] px-6 sm:px-10 pt-10 sm:pt-14 pb-12">
            <h1 className="text-[28px] sm:text-[34px] font-normal tracking-[0.02em] text-ink">
              Teaching, Talks &amp; Service
            </h1>
            <p className="mt-2 text-[15.5px] italic text-ink-muted">
              Mentoring international cohorts, academic presentations, and campus leadership.
            </p>

            <div className="mt-9 grid grid-cols-1 sm:grid-cols-3 gap-5">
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

            <div className="mt-12 border-t border-rule pt-8 space-y-10 text-[15.5px] leading-[1.72] text-ink-secondary">
              <div>
                <h2 className="text-[15.5px] font-semibold uppercase tracking-[0.02em] underline text-ink mb-4">
                  Teaching Experience
                </h2>
                <h3 className="text-[17px] font-semibold text-ink">
                  {TEACHING.institution} — {TEACHING.role}
                </h3>
                <p className="font-sans text-[12px] text-ink-muted mt-0.5 tabular-nums">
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
                      className="underline text-ink hover:opacity-70"
                    >
                      {l.label}
                    </a>
                  ))}
                </p>
              </div>

              <div className="border-t border-rule pt-8">
                <h2 className="text-[15.5px] font-semibold uppercase tracking-[0.02em] underline text-ink mb-4">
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
                        className="underline text-ink hover:opacity-70"
                      >
                        {talk.link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-rule pt-8">
                <h2 className="text-[15.5px] font-semibold uppercase tracking-[0.02em] underline text-ink mb-4">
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
                          className="underline text-ink hover:opacity-70"
                        >
                          {l.label}
                        </a>
                      ))}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* ================= SLIDE 5: HOBBY & PHOTOGRAPHY ================= */}
        {activeSlide === 'hobbies' && (
          <div key="hobbies" className="slide-enter mx-auto max-w-[820px] px-6 sm:px-10 pt-10 sm:pt-14 pb-12">
            <h1 className="text-[28px] sm:text-[34px] font-normal tracking-[0.02em] text-ink">
              Hobby &amp; Photography
            </h1>
            <p className="mt-2 text-[15.5px] italic text-ink-muted">
              Photography, reading, visual storytelling, and the quiet moments beyond the laboratory.
            </p>

            {/* Dedicated Photography gallery with 3 generated sample photographs */}
            <div className="mt-9">
              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
                <h2 className="text-[15.5px] font-semibold uppercase tracking-[0.02em] underline text-ink">
                  Photography
                </h2>
                <span className="font-sans text-[11px] text-ink-muted">
                  Click any photo to view larger · Click any caption to edit
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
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

              {/* Curated expandable photography categories (default 3 frames each + add more) */}
              <div className="mt-12 space-y-10">
                {[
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
                ].map((collection) => {
                  const frames = Array.from({ length: collection.count }, (_, idx) => {
                    const num = idx + 1;
                    // Reuse legacy key for first 3 frames of original collections if already stored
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
                      <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
                        <div>
                          <h3 className="text-[15.5px] font-semibold text-ink">
                            {collection.title}
                          </h3>
                          <span className="text-[13px] italic text-ink-muted">
                            {collection.subtitle}
                          </span>
                        </div>
                        {collection.count < 24 && (
                          <button
                            type="button"
                            onClick={() =>
                              addCollectionFrame(collection.id, collection.isCustom)
                            }
                            className="font-sans text-[11.5px] text-ink-secondary underline underline-offset-4 hover:text-ink transition-colors cursor-pointer whitespace-nowrap"
                          >
                            + Add frame ({collection.count})
                          </button>
                        )}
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

                {/* Add custom photography category (e.g. Travel, Skies, Macro, Food) */}
                <div className="pt-6 border-t border-rule">
                  {!addingCategory ? (
                    <button
                      type="button"
                      onClick={() => setAddingCategory(true)}
                      className="font-sans text-[12px] text-ink-secondary underline underline-offset-4 hover:text-ink transition-colors cursor-pointer"
                    >
                      + Add another photography category (e.g., Skies, Travel, Macro)
                    </button>
                  ) : (
                    <form
                      onSubmit={handleAddCustomCategory}
                      className="flex flex-wrap items-center gap-3 font-sans text-xs"
                    >
                      <input
                        type="text"
                        value={newCategoryTitle}
                        onChange={(e) => setNewCategoryTitle(e.target.value)}
                        placeholder="Category name (e.g., Skies, Streets)"
                        className="border-b border-ink bg-transparent py-1.5 text-sm font-serif text-ink focus:outline-none min-w-[220px]"
                        autoFocus
                      />
                      <button
                        type="submit"
                        className="bg-ink px-3.5 py-1.5 text-white hover:bg-black transition-colors cursor-pointer whitespace-nowrap"
                      >
                        Add category
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setAddingCategory(false);
                          setNewCategoryTitle('');
                        }}
                        className="text-ink-muted hover:text-ink cursor-pointer"
                      >
                        Cancel
                      </button>
                    </form>
                  )}
                </div>
              </div>
            </div>

            <div className="mt-12 border-t border-rule pt-8 space-y-10 text-[15.5px] leading-[1.72] text-ink-secondary">
              {/* Travelling, Riding, Badminton & Exploring */}
              <div>
                <h2 className="text-[15.5px] font-semibold uppercase tracking-[0.02em] underline text-ink mb-4">
                  Travelling, Riding, Badminton &amp; Exploring
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-6">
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
                <h2 className="text-[15.5px] font-semibold underline text-ink mb-3">
                  Outside the Laboratory:
                </h2>
                <ul className="academic-list space-y-2.5">
                  <li>
                    <strong className="font-semibold text-ink">Photography:</strong>{' '}
                    Observing light, quiet landscapes, study spaces, and everyday scientific beauty through a calm minimalist lens. (Replace the three sample photographs above with your own shots anytime.)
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
                  <label
                    htmlFor="obsessions-input"
                    className="block text-[15.5px] font-semibold underline text-ink mb-2"
                  >
                    Obsessions:
                  </label>
                  <textarea
                    id="obsessions-input"
                    rows={2}
                    value={obsessions}
                    onChange={(e) => handleObsessionsChange(e.target.value)}
                    className="w-full bg-transparent border-b border-rule py-2 text-[15.5px] leading-relaxed text-ink-secondary focus:border-ink focus:outline-none resize-none"
                  />
                  <p className="mt-1 font-sans text-[11px] text-ink-muted">
                    Editable personal note — saved in your browser and reflected on the Home slide.
                  </p>
                </div>

                <div>
                  <label
                    htmlFor="quote-input"
                    className="block text-[15.5px] font-semibold underline text-ink mb-2"
                  >
                    Favorite Quote:
                  </label>
                  <textarea
                    id="quote-input"
                    rows={2}
                    value={favoriteQuote}
                    onChange={(e) => handleQuoteChange(e.target.value)}
                    className="w-full bg-transparent border-b border-rule py-2 text-[15.5px] italic leading-relaxed text-ink-secondary focus:border-ink focus:outline-none resize-none"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ================= SLIDE 6: CV ================= */}
        {activeSlide === 'cv' && (
          <div key="cv" className="slide-enter mx-auto max-w-[920px] px-6 sm:px-10 pt-10 sm:pt-14 pb-12">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-4 pb-6 border-b border-rule">
              <div>
                <h1 className="text-[28px] sm:text-[34px] font-normal tracking-[0.02em] text-ink">
                  Curriculum Vitae
                </h1>
                <p className="mt-1 text-[14.5px] italic text-ink-muted">
                  {PROFILE.name} — Updated 2026
                </p>
              </div>
              <div className="flex items-center gap-5 font-sans text-[12.5px]">
                <a
                  href={CV_PDF_PATH}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 underline text-ink-secondary hover:text-ink whitespace-nowrap"
                >
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  Open in new tab
                </a>
                <a
                  href={CV_PDF_PATH}
                  download="Rubab_Fawad_CV.pdf"
                  className="inline-flex items-center gap-1.5 bg-ink px-4 py-2 text-white hover:bg-black transition-colors whitespace-nowrap"
                >
                  <Download className="w-3.5 h-3.5" aria-hidden="true" />
                  Download PDF
                </a>
              </div>
            </div>

            <div className="mt-8 w-full h-[78vh] min-h-[540px] border border-rule bg-surface-muted">
              <iframe
                src={CV_PDF_PATH}
                title="Rubab Fawad Curriculum Vitae PDF"
                className="w-full h-full border-0"
              />
            </div>
          </div>
        )}
      </main>

      {/* Whisper-quiet slide navigation & email footer matching Page 4 */}
      <footer className="mx-auto w-full max-w-[820px] px-6 sm:px-10 pt-4 pb-14">
        <div className="border-t border-rule pt-6 flex items-center justify-between gap-4 font-sans text-[12px] text-[#8f8f8f]">
          <div>
            {prevSlide ? (
              <button
                type="button"
                onClick={() => goToSlide(prevSlide.id)}
                className="inline-flex items-center gap-1.5 hover:text-ink transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                {prevSlide.label}
              </button>
            ) : (
              <span />
            )}
          </div>
          <div>
            {nextSlide && (
              <button
                type="button"
                onClick={() => goToSlide(nextSlide.id)}
                className="inline-flex items-center gap-1.5 hover:text-ink transition-colors cursor-pointer"
              >
                {nextSlide.label}
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        <p className="mt-6 font-serif text-[14.5px] text-[#9e9e9e] flex flex-wrap items-center gap-x-3 gap-y-1">
          <span>
            E-mail:{' '}
            <a href={`mailto:${PROFILE.email}`} className="hover:text-ink transition-colors">
              {PROFILE.email}
            </a>
          </span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">
            Phone:{' '}
            <a href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`} className="hover:text-ink transition-colors">
              {PROFILE.phone}
            </a>
          </span>
          <span aria-hidden="true">·</span>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-ink transition-colors"
          >
            LinkedIn
          </a>
        </p>
      </footer>

      <BibtexModal publication={activeBibtex} onClose={() => setActiveBibtex(null)} />

      {/* Minimalist fullscreen lightbox viewer for Hobby photography & Lab gallery */}
      {lightboxIndex !== null && lightboxItems && lightboxItems[lightboxIndex] && (
        <div
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/90 p-4 sm:p-8"
          onClick={() => {
            setLightboxIndex(null);
            setLightboxItems(null);
          }}
          role="dialog"
          aria-modal="true"
          aria-label="Image viewer"
        >
          <button
            type="button"
            onClick={() => {
              setLightboxIndex(null);
              setLightboxItems(null);
            }}
            aria-label="Close photograph"
            className="absolute top-5 right-5 p-2 text-white/80 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>

          <div
            className="relative max-w-4xl w-full flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={lightboxItems[lightboxIndex].src}
              alt={lightboxItems[lightboxIndex].alt}
              referrerPolicy="no-referrer"
              className={`max-h-[75vh] w-auto object-contain ${lightboxItems[lightboxIndex].lightBg ? 'bg-white' : ''}`}
            />
            <div className="mt-4 w-full flex items-center justify-between gap-4 text-white/90">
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
                  className="p-2 text-white/75 hover:text-white transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-5 h-5" />
                </button>
              ) : (
                <span className="w-9" />
              )}
              <div className="text-center">
                <p className="font-serif text-lg">
                  {lightboxItems[lightboxIndex].title}
                </p>
                {lightboxItems[lightboxIndex].caption && (
                  <p className="font-serif text-sm italic text-white/70">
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
                  className="p-2 text-white/75 hover:text-white transition-colors cursor-pointer"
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
