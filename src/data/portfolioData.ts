export interface ExternalLink {
  label: string;
  url: string;
}

export interface NewsItem {
  date: string;
  year: string;
  category: 'Publication' | 'Teaching' | 'Award' | 'Research' | 'Education';
  text: string;
  link?: ExternalLink;
}

export interface ResearchItem {
  id: string;
  organization: string;
  role: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
  links: ExternalLink[];
}

export interface DockingResult {
  compound: string;
  affinity: number;
  unit: string;
  note: string;
}

export interface PublicationItem {
  id: string;
  authorsBefore: string;
  authorHighlight: string;
  authorsAfter: string;
  year: string;
  title: string;
  journal: string;
  publisher: string;
  impactFactor: string;
  quartile: string;
  roleNote: string;
  articleType: string;
  url: string;
  apa: string;
  bibtex: string;
}

export interface PresentationItem {
  title: string;
  date: string;
  venue: string;
  description: string;
  link: ExternalLink;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: 'Drug Discovery' | 'Applied AI';
  context: string;
  description: string;
  tools: string[];
  links: ExternalLink[];
}

export interface RecordItem {
  title: string;
  date?: string;
  organization?: string;
  description?: string;
  links?: ExternalLink[];
}

export const CV_PDF_PATH = '/assets/aistudio/Rubab_Fawad_CV__1__2592ce3f.pdf';

export const PROFILE = {
  name: 'Rubab Fawad',
  degreeLine: 'B.S. in Chemistry (Major: Organic Chemistry)',
  institution: 'Quaid-i-Azam University (QAU), Islamabad, Pakistan',
  period: 'Sep 2022 – Jun 2026',
  email: 'rubabfawad805@gmail.com',
  phone: '+92 341 1650025',
  linkedin: 'https://www.linkedin.com/in/rubab-fawad-969335297/',
  github: 'https://github.com/rubabfawad805-svg',
  stanfordPortfolio: 'https://pai.stanford.edu/pai1/portfolio',
  bio: [
    'I am an Organic Chemistry graduate from Quaid-i-Azam University working at the intersection of synthetic chemistry, computer-aided drug design, and carbon-dot nanomedicine. My research focuses on how structure-based modeling and data-driven pipelines can accelerate the discovery of targeted therapeutics before wet-lab synthesis.',
    'I am a first-author researcher in the Journal of Drug Delivery Science and Technology (Elsevier, Q1, IF 5.2), a Section Leader for Stanford Code in Place’s Probability for Artificial Intelligence course, and a 2nd-rank national awardee in Pakistan’s National Chemistry Olympiad.',
  ],
  interests: [
    'Organic Synthesis & Heterocyclic Chemistry',
    'Computer-Aided Drug Design (CADD)',
    'Nanomedicine & Targeted Drug Delivery',
    'AI & Machine Learning for Chemistry',
  ],
  highlights: [
    { value: '3.6 / 4.0', label: '3rd in Organic Section · B.S. Chemistry, QAU' },
    { value: 'Q1 · IF 5.2', label: 'First-Author Elsevier Paper' },
    { value: '2nd Rank', label: 'National Chemistry Olympiad (99/100)' },
    { value: 'Top 500', label: 'Of 2,700 Stanford PAI Applicants' },
    { value: '10 / 10', label: 'Harvard CS50x Puzzle Day (Team Lead)' },
    { value: 'Merit Award', label: 'HEC Merit Scholarship & PM Youth Laptop' },
    { value: 'Band 7.0', label: 'IELTS Academic (CEFR C1)' },
    { value: '2 Internships', label: 'Insilico Lab & Multiomics GRC' },
  ],
};

export const NEWS_ITEMS: NewsItem[] = [
  {
    date: 'Nov 2026',
    year: '2026',
    category: 'Award',
    text: 'Achieved an overall Band 7 (CEFR C1 level) on the IELTS Academic with the British Council.',
    link: { label: 'Score Report', url: 'https://drive.google.com/file/d/1Ke_QGZCV6VHL55EFzHnZJ0BlmYEODKw9/view?usp=sharing' },
  },
  {
    date: 'Oct – Nov 2026',
    year: '2026',
    category: 'Teaching',
    text: 'Served as Section Leader teaching Probability for Artificial Intelligence (PAI) at Stanford Code in Place (6 weeks, remote), selected among the top 500 of 2,700 global applicants.',
    link: { label: 'Certificate', url: 'https://drive.google.com/file/d/1vgl_nRXvlAWEYaXg-wr3x4bzPWijrndQ/view?usp=sharing' },
  },
  {
    date: '2026',
    year: '2026',
    category: 'Publication',
    text: 'First-author review paper published in Journal of Drug Delivery Science and Technology (Elsevier, IF 5.2, Q1) on carbon dot–based nanomedicine in breast cancer.',
    link: { label: 'ScienceDirect', url: 'https://www.sciencedirect.com/science/article/abs/pii/S1773224726012591?via%3Dihub' },
  },
  {
    date: 'Jun 2026',
    year: '2026',
    category: 'Education',
    text: 'Completed B.S. in Chemistry (Major: Organic Chemistry) at Quaid-i-Azam University and presented final-semester oral talk on stereochemical analysis of substituted biphenyl.',
    link: { label: 'Talk Video', url: 'https://youtu.be/t0YZd8kKKtY?si=Rqd6UDg4IC8yMTVn' },
  },
  {
    date: 'Apr 2026',
    year: '2026',
    category: 'Research',
    text: 'Completed CADD internship at The Insilico Lab, screening ligands against target 5QCU with AlphaFold3, AutoDock Vina, PyRx, and SwissADME.',
    link: { label: 'Report PDF', url: 'https://github.com/rubabfawad805-svg/Capstone_Project/blob/main/report.pdf' },
  },
  {
    date: 'Apr 2026',
    year: '2026',
    category: 'Award',
    text: 'Led team during Harvard CS50x Puzzle Day, solving 10/10 puzzles.',
    link: { label: 'Certificate', url: 'https://drive.google.com/file/d/1dwP1rbFlhiHoZyRU1CFXFU1lalwgGjqT/view?usp=sharing' },
  },
  {
    date: 'Feb 2026',
    year: '2026',
    category: 'Award',
    text: 'Placed 2nd Rank Nationwide (99/100, Gold Award) in the National Chemistry Olympiad Batch-I.',
    link: { label: 'Gold Award', url: 'https://drive.google.com/file/d/1Yj2m-fNs-5eR7qGB6ftpO1fNkHWXjIap/view?usp=sharing' },
  },
];

export const EDUCATION = {
  institution: 'Quaid-i-Azam University (QAU)',
  distinction: 'Pakistan’s top-ranked public research university (QS World University Rankings)',
  location: 'Islamabad, Pakistan',
  degree: 'Bachelor of Science (BS) in Chemistry',
  major: 'Organic Chemistry',
  period: 'Sep 2022 – Jun 2026',
  cgpa: '3.6 / 4.0',
  standing: '3rd Position in Organic Chemistry Section',
  coursework: [
    'Advanced Organic Synthesis',
    'Spectroscopic Methods',
    'Retrosynthesis',
    'Stereochemistry',
    'Natural Products',
  ],
  labTraining:
    'In place of a traditional final-year thesis, completed an intensive two-semester Advanced Organic Synthesis Lab—synthesizing polymers from lab-grade monomers and compounds including heterocyclic derivatives, oxazoles, azepines, quinoxalines, pyrimidines, urea/thiourea derivatives, BINOL, and Diels–Alder adducts with anticancer, anti-inflammatory, and antibacterial potential.',
};

export const PUBLICATIONS: PublicationItem[] = [
  {
    id: 'carbon-dot-2026',
    authorsBefore: '',
    authorHighlight: 'Fawad, R. (first author)',
    authorsAfter: ', Nadeem, F., Khan, A., et al.',
    year: '2026',
    title: 'Carbon dot–based nanomedicine for overcoming therapeutic resistance in breast cancer.',
    journal: 'Journal of Drug Delivery Science and Technology',
    publisher: 'Elsevier',
    impactFactor: '5.2',
    quartile: 'Q1',
    roleNote: 'First-author review article',
    articleType: 'Review Article',
    url: 'https://www.sciencedirect.com/science/article/abs/pii/S1773224726012591?via%3Dihub',
    apa: 'Fawad, R., Nadeem, F., Khan, A., et al. (2026). Carbon dot–based nanomedicine for overcoming therapeutic resistance in breast cancer. Journal of Drug Delivery Science and Technology. Elsevier.',
    bibtex: `@article{fawad2026carbondot,
  title   = {Carbon dot-based nanomedicine for overcoming therapeutic resistance in breast cancer},
  author  = {Fawad, Rubab and Nadeem, F. and Khan, A. and others},
  journal = {Journal of Drug Delivery Science and Technology},
  publisher = {Elsevier},
  year    = {2026},
  note    = {Review article},
  url     = {https://www.sciencedirect.com/science/article/abs/pii/S1773224726012591?via%3Dihub}
}`,
  },
];

export const RESEARCH_EXPERIENCE: ResearchItem[] = [
  {
    id: 'insilico-lab',
    organization: 'The Insilico Lab',
    role: 'Computer-Aided Drug Design (CADD) Intern',
    period: 'Apr 2026',
    location: 'Three-week virtual training',
    summary:
      'Focused on structure-based drug design and AI-assisted modeling via AlphaFold3. Prepared protein structures with PyMOL and Open Babel, then executed molecular docking and binding-site analyses using AutoDock Vina, PyRx, and Discovery Studio.',
    highlights: [
      'Screened Coumarin, Geraniol, and Galantamine against Lipinski’s Rule of Five and docked all three candidates to target 5QCU.',
      'Identified Galantamine as the strongest predicted binder (−8.2 kcal/mol), outperforming Coumarin (−6.1 kcal/mol) and Geraniol (−5.1 kcal/mol).',
      'Evaluated pharmacokinetic profiles and drug-likeness with SwissADME, demonstrating how in silico screening prioritizes candidates prior to wet-lab assays.',
    ],
    links: [
      { label: 'Internship Certificate', url: 'https://drive.google.com/file/d/1zikHuRvjgRTytH9IzRn8SubHN17V80K6/view?usp=sharing' },
      { label: 'Capstone Report (PDF)', url: 'https://github.com/rubabfawad805-svg/Capstone_Project/blob/main/report.pdf' },
    ],
  },
  {
    id: 'multiomics-grc',
    organization: 'Multiomics Global Research Community',
    role: 'Research Intern (SWIP Cohort 7) & Bootcamp Participant',
    period: 'Jan – Jul 2026',
    location: 'Remote (Bootcamp: Dec 2025 – Jan 2026)',
    summary:
      'Collaborated on group review manuscript development covering literature searching, critical appraisal, scientific writing, referencing, and interpretation of scientific data.',
    highlights: [
      'Conducted a narrative literature review on carbon-dot-based nanomedicine, exploring targeted drug delivery, multidrug resistance, and therapeutic mechanisms.',
      'Produced scientific figures and contributed directly to manuscript organization and drafting.',
      'Completed supplementary coursework in SPSS & R Programming and Systematic Review & Meta-Analysis.',
    ],
    links: [
      { label: 'Experience Letter', url: 'https://drive.google.com/file/d/1haXTFPrWTY6W6wHG_OBr_U9EVpfW5efD/view?usp=sharing' },
      { label: 'SPSS & R Certificate', url: 'https://drive.google.com/file/d/1M7Pqzit86WXSjob9wgeQni_GKjXU5y6w/view?usp=sharing' },
      { label: 'Meta-Analysis Certificate', url: 'https://drive.google.com/file/d/1497pEyYe9FBCkigu6jxDiuvSgbhTgBfb/view?usp=sharing' },
    ],
  },
];

export const DOCKING_RESULTS: DockingResult[] = [
  {
    compound: 'Galantamine',
    affinity: -8.2,
    unit: 'kcal/mol',
    note: 'Strongest predicted binding affinity to target 5QCU in AutoDock Vina / PyRx screening.',
  },
  {
    compound: 'Coumarin',
    affinity: -6.1,
    unit: 'kcal/mol',
    note: 'Intermediate binding affinity; screened against Lipinski’s Rule of Five and SwissADME.',
  },
  {
    compound: 'Geraniol',
    affinity: -5.1,
    unit: 'kcal/mol',
    note: 'Lowest predicted binding energy among the three natural-product test ligands.',
  },
];

export const TEACHING = {
  role: 'Section Leader — Probability for Artificial Intelligence (PAI)',
  institution: 'Stanford Code in Place',
  period: 'Oct – Nov 2026 · 6 weeks (Remote)',
  summary:
    'Selected among the top 500 out of 2,700 global applicants—bridging chemistry and computing to mentor an international student cohort. Led six weekly live sections on conditional probability, random variables, maximum likelihood estimation (MLE), logistic regression, and deep learning, while creating interactive puzzles and study tools.',
  links: [
    { label: 'Stanford PAI Portfolio', url: 'https://pai.stanford.edu/pai1/portfolio' },
    { label: 'Teaching Certificate', url: 'https://drive.google.com/file/d/1vgl_nRXvlAWEYaXg-wr3x4bzPWijrndQ/view?usp=sharing' },
  ],
};

export const PRESENTATIONS: PresentationItem[] = [
  {
    title: 'Stereochemical Analysis of Substituted Biphenyl',
    date: 'Jun 2026',
    venue: 'Quaid-i-Azam University (Final Semester Oral Presentation)',
    description:
      'Delivered an oral presentation exploring biphenyl stereochemistry and axial chirality, accompanied by a custom 3D ball-and-stick molecular model and recorded YouTube walkthrough.',
    link: { label: 'Watch on YouTube', url: 'https://youtu.be/t0YZd8kKKtY?si=Rqd6UDg4IC8yMTVn' },
  },
  {
    title: 'Carbon Dot–Based Nanomedicine for Breast Cancer Applications',
    date: 'Mar 2026',
    venue: 'Multiomics Global Research Community',
    description:
      'Presented the research proposal to an international cohort of researchers across institutions, leading an accessible Q&A discussion on targeted delivery mechanisms.',
    link: { label: 'View Slides', url: 'https://docs.google.com/presentation/d/1cgRD8Pa4DSqrMqjvI2nkSBGzE02evaLv1So_Rsz13PU/preview' },
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'drug-discovery-pipeline',
    title: 'AI-Driven Drug Discovery & ADMET Prediction Pipeline',
    category: 'Drug Discovery',
    context: 'International Hackathon & CADD Capstone',
    description:
      'End-to-end computational workflow combining structure-based molecular docking preparation, virtual screening, and ADMET/drug-likeness evaluation to rank lead candidates prior to experimental synthesis.',
    tools: ['Python', 'AutoDock Vina', 'SwissADME', 'PyRx'],
    links: [
      { label: 'GitHub Repository', url: 'https://github.com/rubabfawad805-svg/Capstone_Project' },
      { label: 'Report PDF', url: 'https://github.com/rubabfawad805-svg/Capstone_Project/blob/main/report.pdf' },
    ],
  },
  {
    id: 'car-damage-analyzer',
    title: 'AI-Powered Car Damage Analyzer',
    category: 'Applied AI',
    context: 'International Hackathon',
    description:
      'Computer-vision application built during an international hackathon to identify and estimate vehicle exterior damage from uploaded imagery, accompanied by an architecture slide deck.',
    tools: ['Python', 'GenAI', 'Computer Vision'],
    links: [
      { label: 'GitHub Repository', url: 'https://github.com/rubabfawad805-svg/Car_Damage_Estimator' },
      { label: 'Presentation Slides', url: 'https://docs.google.com/presentation/d/1vkL7Rsr6uHMDda8RC93FKWK7zYudHKYMPV2M8lgpPQM/preview' },
    ],
  },
  {
    id: 'ai-study-assistant',
    title: 'AI Study Assistant',
    category: 'Applied AI',
    context: 'International Hackathon',
    description:
      'Interactive study helper designed to support structured revision, concept breakdown, and active learning for university coursework.',
    tools: ['Python', 'GenAI', 'Prompt Design'],
    links: [
      { label: 'GitHub Repository', url: 'https://github.com/rubabfawad805-svg/AI-study-assistants' },
    ],
  },
];

export const HONORS: RecordItem[] = [
  {
    title: 'IELTS Academic — Overall Band 7 (CEFR C1)',
    date: 'Nov 2026',
    organization: 'British Council',
    links: [{ label: 'Certificate', url: 'https://drive.google.com/file/d/1Ke_QGZCV6VHL55EFzHnZJ0BlmYEODKw9/view?usp=sharing' }],
  },
  {
    title: 'Section Leader, Probability for AI (PAI)',
    date: 'Oct – Nov 2026',
    organization: 'Stanford Code in Place (6 weeks, remote)',
    links: [{ label: 'Certificate', url: 'https://drive.google.com/file/d/1vgl_nRXvlAWEYaXg-wr3x4bzPWijrndQ/view?usp=sharing' }],
  },
  {
    title: '2nd Rank Nationwide (99/100) — Gold Award',
    date: 'Feb 2026',
    organization: 'National Chemistry Olympiad Batch-I (Roll No. 330959)',
    links: [
      { label: 'Gold Award', url: 'https://drive.google.com/file/d/1Yj2m-fNs-5eR7qGB6ftpO1fNkHWXjIap/view?usp=sharing' },
      { label: 'Official Results', url: 'https://results.greatfuture.org.pk/result/' },
    ],
  },
  {
    title: 'Harvard CS50x Puzzle Day — 10/10 Puzzles Solved',
    date: 'Apr 2026',
    organization: 'Harvard CS50x · Team Lead',
    links: [{ label: 'Certificate', url: 'https://drive.google.com/file/d/1dwP1rbFlhiHoZyRU1CFXFU1lalwgGjqT/view?usp=sharing' }],
  },
  {
    title: 'HEC Merit-Based Scholarship & Prime Minister’s Youth Laptop',
    date: 'Feb 2026',
    organization: '3rd Position in Organic Chemistry Section, QAU — awarded for placing in the top three of the class throughout the program',
    links: [{ label: 'LinkedIn Post', url: 'https://lnkd.in/p/duwBJ7qt' }],
  },
];

export const LEADERSHIP: RecordItem[] = [
  {
    title: 'Outreach and Workshop Speaker',
    date: 'Sep – Oct 2026',
    organization: 'QAU Science Society & iCodeGuru',
    description:
      'Served as liaison introducing students to international programs including Stanford Probability for AI and Code in Place, building cross-organizational partnerships.',
    links: [{ label: 'Post', url: 'https://lnkd.in/p/dCziSMmC' }],
  },
  {
    title: 'Graphic & Media Team Member',
    date: 'Sep 2024 – Aug 2025',
    organization: 'Quaidian Science Society (QSS), QAU',
    description:
      'Designed posters, formal seminar invitations, and short videos translating academic events into clear visual communications.',
    links: [{ label: 'Post', url: 'https://lnkd.in/p/dktrhJkd' }],
  },
  {
    title: 'Readers Club Member & Event Organizer',
    date: 'Sep 2024 – Aug 2025',
    organization: 'Quaidian Library Society (QLS), QAU',
    description:
      'Led event logistics for the annual Book & Fun Fair and coordinated reading-focused literary initiatives.',
    links: [{ label: 'Certificate', url: 'https://drive.google.com/file/d/1ePtrhj9r62oqSugeI4f46bhlWNhCRStB/view?usp=sharing' }],
  },
  {
    title: 'Student Volunteer — Abdus Salam Science Festival (All Students Science Festival, ASSF’25)',
    date: '3 – 5 Nov 2025',
    organization: 'Quaidian Science Society (QSS), QAU',
    description:
      'Managed exhibition stall operations, participant coordination, and on-schedule delivery of student project showcases.',
    links: [{ label: 'Post', url: 'https://lnkd.in/p/duiRxFAA' }],
  },
];

export const CONFERENCES: RecordItem[] = [
  {
    title: "CHEMCON'23 — Chemical Sciences: Technology, Innovation and Sustainability",
    date: '23 – 25 Oct 2023',
    organization: 'Quaid-i-Azam University (21st International, 1st Inter-Islamic & 33rd National Chemistry Conference)',
    links: [{ label: 'Certificate', url: 'https://drive.google.com/file/d/1ed5h961SwKDK96qkXKD1HPIXHUxEIcYW/view?usp=sharing' }],
  },
  {
    title: 'ChemTalk Scientific Seminar Series',
    date: 'Oct – Dec 2025',
    organization: 'Quaid-i-Azam University · Recent Trends in Chemical Sciences & Technology',
    links: [{ label: 'Certificate', url: 'https://drive.google.com/file/d/1bi3tEErNUSdlB1NQE3jcafSfrPpiz1NJ/view?usp=sharing' }],
  },
  {
    title: 'Publishing with Purpose: Research Integrity & Ethics',
    date: '2025',
    organization: 'Wiley',
    links: [{ label: 'Post', url: 'https://lnkd.in/p/dsUY8xzZ' }],
  },
];

export const TRAINING: RecordItem[] = [
  {
    title: '3-Day Workshop on NMR Spectroscopy (Remote)',
    date: '26 – 28 Mar 2026',
    organization: 'OIC-COMSTECH Secretariat, Islamabad',
    links: [{ label: 'Certificate', url: 'https://drive.google.com/file/d/17RE-7V7XIScNaHvkXwhvQLFOoinmoWMB/view?usp=sharing' }],
  },
  {
    title: 'GenAI Application Developer Program (Top Performer)',
    date: 'Oct – Nov 2025',
    organization: 'HEC / ULEF USA',
    links: [{ label: 'Certificate', url: 'https://drive.google.com/file/d/1mHL6NqKtGuOxYh5qUbxyZ5kLpuYchEUP/view?usp=sharing' }],
  },
  {
    title: 'Ultimate Research Bootcamp',
    date: 'Dec 2025 – Jan 2026',
    organization: 'Multiomics Global Research Community · Research methodology, scientific writing, and literature review',
    links: [{ label: 'Certificate', url: 'https://drive.google.com/file/d/1NjEfES1X4DuwWJ9a8t_BIX5385f84v3q/view?usp=sharing' }],
  },
];

export const SKILLS = [
  {
    group: 'Chemistry & Scientific Analysis',
    items: 'Organic Synthesis (Heterocyclic Derivatives, etc.), Spectral Data Elucidation (¹H/¹³C NMR, IR, UV-Vis, MS), Apparatus Handling (Spectrometer, Rotary Evaporator, Vacuum Distillator, Soxhlet Apparatus)',
  },
  {
    group: 'Computational Chemistry & CADD',
    items: 'Molecular Docking, Protein Structure Analysis, Protein–Ligand Interaction Analysis, Virtual Screening, ADMET Profiling, Drug-Likeness Screening, AlphaFold3',
  },
  {
    group: 'Scientific Software',
    items: 'PyMOL, AutoDock Vina, Open Babel, SwissADME, PyRx, Discovery Studio, ChemDraw, EndNote, BioRender',
  },
  {
    group: 'Programming & AI',
    items: 'Python, SPSS, GenAI, Probability for AI',
  },
];

export const GALLERY_SLOTS = [
  {
    id: 'gallery-lab',
    title: 'Organic Synthesis Lab',
    caption: 'Quaid-i-Azam University, Islamabad',
    aspect: 'aspect-[4/3]',
    motif: 'hexagon' as const,
  },
  {
    id: 'gallery-talk',
    title: 'Stereochemistry Talk & 3D Model',
    caption: 'Final-semester oral presentation, Jun 2026',
    aspect: 'aspect-[4/3]',
    motif: 'biphenyl' as const,
  },
  {
    id: 'gallery-stanford',
    title: 'Teaching & Outreach',
    caption: 'Stanford Code in Place & QAU Science Society',
    aspect: 'aspect-[4/3]',
    motif: 'network' as const,
  },
];
