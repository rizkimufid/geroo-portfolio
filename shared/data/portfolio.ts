import type {
  EducationHighlight,
  EngineeringPrinciple,
  ExperienceItem,
  NavSectionItem,
  PersonalAboutContent,
  PortfolioContentBundle,
  PortfolioProfile,
  ProjectCaseStudy,
  StackItem,
  StackLayerMeta,
} from '../types/portfolio'

export const NAV_SECTIONS: readonly NavSectionItem[] = [
  { id: 'hero', label: 'Home', href: '#hero', icon: 'house' },
  { id: 'how-i-build', label: 'Process', href: '#how-i-build', icon: 'layout' },
  { id: 'projects', label: 'Works', href: '#projects', icon: 'folder-notch' },
  { id: 'experience', label: 'Experience', href: '#experience', icon: 'briefcase' },
  { id: 'contact', label: 'Contact', href: '#contact', icon: 'paper-plane' },
  { id: 'about', label: 'About', href: '/about', icon: 'compass' },
  { id: 'articles', label: 'Articles', href: '/articles', icon: 'book-open-text' },
] as const

export const DEFAULT_EDUCATION_HIGHLIGHTS: readonly EducationHighlight[] = [
  {
    degree: 'S1 Teknik Informatika (IPK 3.48 / 4.00)',
    institution: 'Universitas Putra Indonesia YPTK Padang',
    period: '2020 — 2025',
    detail: 'Skripsi penerapan K-Nearest Neighbor untuk prediksi penjualan obat.',
  },
  {
    degree: 'Chairman · UKM-IT Cybernetix',
    institution: 'Organisasi Teknologi Mahasiswa, Padang',
    period: '2022 — 2024',
    detail: 'Memimpin pengembangan web & workshop teknis mahasiswa.',
  },
  {
    degree: 'Head of Programming · Forum Studi Informatika',
    institution: 'Komunitas Belajar Informatika',
    period: '2021 — 2023',
    detail: 'Mengisi kelas Web Design, UI/UX, Java, PHP, dan Flutter.',
  },
] as const

export const EDUCATION_AND_LEADERSHIP = DEFAULT_EDUCATION_HIGHLIGHTS

export const DEFAULT_PORTFOLIO_PROFILE: PortfolioProfile = {
  handle: 'geroo',
  monogram: 'RM.',
  name: 'Rizki Mufid',
  role: 'Frontend & Product Engineer',
  headlineLead: 'Merancang antarmuka',
  headlineItalic: 'dinamis & presisi',
  headlineTail: 'yang cepat dipindai dan siap produksi.',
  summary:
    'Berbasis di Padang, membangun antarmuka enterprise sejak 2024 serta sistem fullstack dengan ElysiaJS, Bun, dan Nitro.',
  currentFocus:
    'Dynamic Form Builder (JSON Schema), Micro Frontend, NPM versioned package, serta antarmuka Vue, React, dan Angular.',
  location: 'Padang, Indonesia',
  timezone: 'Asia/Jakarta',
  availableForWork: true,
  availabilityNote: 'Terbuka untuk peran Frontend Engineer, Product Engineer, atau kolaborasi web',
  responseTime: 'Balasan rata-rata < 24 jam kerja',
  email: 'rizkimufid.rm@gmail.com',
  socials: [
    {
      id: 'github',
      label: 'GitHub',
      handle: '@rizkimufid',
      href: 'https://github.com/rizkimufid',
      icon: 'github-logo',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      handle: 'in/rzkmufid',
      href: 'https://www.linkedin.com/in/rzkmufid/',
      icon: 'linkedin-logo',
    },
    {
      id: 'email',
      label: 'Email',
      handle: 'rizkimufid.rm@gmail.com',
      href: 'mailto:rizkimufid.rm@gmail.com',
      icon: 'envelope-simple',
    },
  ],
} as const

export const DEFAULT_STACK_LAYERS: readonly StackLayerMeta[] = [
  {
    id: 'all',
    label: 'Semua',
    shortLabel: 'Semua',
    description: 'Fokus utama di Frontend Craft, didukung kemampuan Fullstack praktis.',
    icon: 'stack',
  },
  {
    id: 'frontend',
    label: 'Frontend & UI',
    shortLabel: 'Frontend',
    description: 'Vue, React, Angular, Micro Frontend, & Dynamic Form Builder.',
    icon: 'browsers',
  },
  {
    id: 'backend',
    label: 'Fullstack & API',
    shortLabel: 'Fullstack / API',
    description: 'ElysiaJS/Bun, Nitro/Node, PHP, & database relasional praktis.',
    icon: 'database',
  },
  {
    id: 'infra',
    label: 'Tooling & QA',
    shortLabel: 'Tooling',
    description: 'NPM Package versioning, VitePress, GitLab/GitHub, & SonarQube.',
    icon: 'seal-check',
  },
] as const

export const DEFAULT_STACK_ITEMS: readonly StackItem[] = [
  {
    id: 'vue',
    name: 'Vue.js',
    layer: 'frontend',
    role: 'Composition API & Dynamic UI',
    icon: 'browsers',
    highlight: true,
  },
  {
    id: 'react',
    name: 'React',
    layer: 'frontend',
    role: 'SPA, Redux, Chakra & POS UI',
    icon: 'browsers',
    highlight: true,
  },
  {
    id: 'angular',
    name: 'Angular',
    layer: 'frontend',
    role: 'Enterprise & Micro Frontend',
    icon: 'browsers',
    highlight: true,
  },
  {
    id: 'micro-frontend',
    name: 'Micro Frontend',
    layer: 'frontend',
    role: 'Arsitektur Modular Lintas App',
    icon: 'stack',
    highlight: true,
  },
  {
    id: 'form-builder',
    name: 'Form Builder & Schema',
    layer: 'frontend',
    role: 'JSON Schema, Wizard & DataTables',
    icon: 'package',
    highlight: true,
  },
  {
    id: 'typescript',
    name: 'TypeScript & JS',
    layer: 'frontend',
    role: 'Strict Types & Schema Contract',
    icon: 'code',
    highlight: true,
  },
  {
    id: 'tailwind-ui',
    name: 'Tailwind, Chakra & Shadcn',
    layer: 'frontend',
    role: 'Design Tokens & Responsive UI',
    icon: 'layout',
  },
  {
    id: 'gis-3d',
    name: 'Web GIS & 3D View',
    layer: 'frontend',
    role: 'Peta Spasial Indonesia & Preview 3D',
    icon: 'globe',
    highlight: true,
  },
  {
    id: 'nuxt-next',
    name: 'Nuxt & Next.js',
    layer: 'frontend',
    role: 'SSR Web & Proyek Personal',
    icon: 'globe',
  },
  {
    id: 'elysia-bun',
    name: 'ElysiaJS & Bun',
    layer: 'backend',
    role: 'API POS Kafe Berlatensi Rendah',
    icon: 'lightning',
    highlight: true,
  },
  {
    id: 'postgres-mysql',
    name: 'PostgreSQL & MySQL',
    layer: 'backend',
    role: 'Skema Relasional & Transaksi',
    icon: 'database',
    highlight: true,
  },
  {
    id: 'nitro-php',
    name: 'Nitro, Node & PHP',
    layer: 'backend',
    role: 'BFF, Built-in CMS & Web App',
    icon: 'cpu',
  },
  {
    id: 'npm-tooling',
    name: 'NPM Package & QA',
    layer: 'infra',
    role: 'Versioning, VitePress, Git & Sonar',
    icon: 'seal-check',
    highlight: true,
  },
] as const

export const DEFAULT_PROJECT_CASE_STUDIES: readonly ProjectCaseStudy[] = [
  {
    slug: 'dynamic-form-ecosystem',
    indexLabel: '01',
    title: 'Dynamic Form Builder & Micro Frontend',
    tagline: 'Ekosistem form builder JSON Schema & micro frontend lintas Vue, React, Angular.',
    category: 'Frontend · Skyworx Indonesia',
    year: '2025 — 2026',
    role: 'Frontend Developer',
    featured: true,
    problem:
      'Tim produk di industri perbankan dan finansial sering mengulang pembuatan puluhan form kompleks dengan validasi bertingkat, wizard multi-langkah, dan tabel data di berbagai aplikasi host.',
    solution:
      'Mengarsiteki ekosistem modular (builder, consumer, dan internal/NPM package) berbasis JSON Schema, auto-layout, dan Micro Frontend dengan dukungan Vue, React, serta Angular.',
    keyDecisions: [
      {
        title: 'JSON Schema + Auto-Layout sebagai Kontrak Tunggal',
        rationale:
          'Struktur field, validasi, form wizard, dan conditional logic diatur deklaratif tanpa menulis ulang halaman satu per satu.',
      },
      {
        title: 'NPM Versioned Package + Dokumentasi VitePress',
        rationale:
          'Memastikan pembaruan fitur lintas aplikasi host (schema versioning, dynamic routing, integrated DataTables) tetap aman dan terdokumentasi.',
      },
      {
        title: 'Refaktor Terukur lewat SonarQube & KPI',
        rationale:
          'Meningkatkan efisiensi kode 10% dan mengakselerasi pencapaian target pengembangan hingga 80%.',
      },
    ],
    architecture: [
      {
        id: 'df-ui',
        layer: 'UI & State',
        icon: 'browsers',
        title: 'Visual Form Builder & Micro Frontend',
        detail: 'Canvas builder, auto-layout, conditional logic, & integrasi lintas aplikasi Vue/React/Angular.',
        latencyOrSla: 'Multi-framework',
        tech: ['Vue', 'React', 'Angular', 'Micro Frontend'],
      },
      {
        id: 'df-ds',
        layer: 'Design System',
        icon: 'package',
        title: 'Internal / NPM Versioned Package',
        detail: 'Paket terversi untuk form wizard, validasi, dynamic routing, dan integrated DataTables.',
        latencyOrSla: 'Versioned NPM',
        tech: ['NPM Package', 'JSON Schema', 'VitePress'],
      },
      {
        id: 'df-bff',
        layer: 'BFF / API',
        icon: 'sliders-horizontal',
        title: 'Schema Versioning & Action Mapping',
        detail: 'Pemetaan dinamis skema form & aksi tabel ke kontrak endpoint backend.',
        latencyOrSla: 'Schema-driven',
        tech: ['TypeScript', 'JSON Schema'],
      },
      {
        id: 'df-deploy',
        layer: 'Data & Deploy',
        icon: 'seal-check',
        title: 'SonarQube & GitLab Release',
        detail: 'Audit kualitas kode SonarQube, pelacakan versi log GitLab, & pemantauan KPI.',
        latencyOrSla: '+10% efisiensi kode',
        tech: ['GitLab', 'GitHub', 'SonarQube'],
      },
    ],
    stackIds: ['vue', 'react', 'angular', 'micro-frontend', 'form-builder', 'typescript', 'npm-tooling'],
    metrics: [
      { label: 'Target KPI', value: '+80%', context: 'Akselerasi pencapaian target' },
      { label: 'Efisiensi Kode', value: '+10%', context: 'Refaktor analisis SonarQube' },
      { label: 'Modul Inti', value: '3 Core', context: 'Builder, Consumer, NPM Pkg' },
    ],
    repoUrl: 'https://github.com/rizkimufid',
  },
  {
    slug: 'kotak-pos-system',
    indexLabel: '02',
    title: 'KOTAK — Cafe POS System',
    tagline: 'Aplikasi kasir kafe fullstack dengan React, ElysiaJS, Bun runtime, dan PostgreSQL.',
    category: 'Fullstack · Freelance',
    year: '2024',
    role: 'Fullstack Developer',
    featured: false,
    problem:
      'Operasional kasir kafe membutuhkan alur transaksi cepat di jam sibuk serta API pencatatan order yang ringan dan mudah dirawat.',
    solution:
      'Membangun POS kafe end-to-end dengan antarmuka kasir ReactJS dan API ElysiaJS di atas runtime Bun yang terhubung ke PostgreSQL.',
    keyDecisions: [
      {
        title: 'Bun sebagai Unified Runtime & Package Manager',
        rationale:
          'Mempercepat pengembangan dan mengoptimalkan responsivitas API ElysiaJS untuk transaksi kasir.',
      },
      {
        title: 'Antarmuka Kasir Minim Klik',
        rationale:
          'Mempercepat input pesanan dan ringkasan pembayaran di layar kasir saat antrean padat.',
      },
    ],
    architecture: [
      {
        id: 'kt-ui',
        layer: 'UI & State',
        icon: 'browsers',
        title: 'Cafe Cashier Interface',
        detail: 'Katalog menu cepat, keranjang pesanan real-time, & ringkasan pembayaran.',
        latencyOrSla: 'Instant cart UX',
        tech: ['React', 'TypeScript'],
      },
      {
        id: 'kt-ds',
        layer: 'Design System',
        icon: 'layout',
        title: 'Touch-Friendly POS UI',
        detail: 'Target sentuh lega dengan hierarki harga yang jelas dibaca kasir.',
        latencyOrSla: 'Tablet & Desktop',
        tech: ['Tailwind CSS'],
      },
      {
        id: 'kt-bff',
        layer: 'BFF / API',
        icon: 'lightning',
        title: 'ElysiaJS High-Speed API',
        detail: 'Endpoint menu, transaksi, dan rekap penjualan di atas Bun runtime.',
        latencyOrSla: 'Low-latency Bun',
        tech: ['ElysiaJS', 'Bun'],
      },
      {
        id: 'kt-deploy',
        layer: 'Data & Deploy',
        icon: 'database',
        title: 'PostgreSQL Store',
        detail: 'Penyimpanan relasional untuk menu, order, dan laporan harian kafe.',
        latencyOrSla: 'ACID reliable',
        tech: ['PostgreSQL'],
      },
    ],
    stackIds: ['react', 'elysia-bun', 'postgres-mysql', 'typescript'],
    metrics: [
      { label: 'Runtime', value: 'Bun', context: 'Unified runtime & API cepat' },
      { label: 'Cakupan', value: 'Fullstack', context: 'React, ElysiaJS, PostgreSQL' },
      { label: 'Alur Kasir', value: 'Minim Klik', context: 'Cepat di jam ramai' },
    ],
    repoUrl: 'https://github.com/rizkimufid',
  },
  {
    slug: 'andalas-enterprise-webapp',
    indexLabel: '03',
    title: 'Andalas Drilling & 3D Wellbore GIS',
    tagline: 'Platform pemantauan pengeboran & sumuran dengan preview sumuran 3D dan peta GIS area pengeboran se-Indonesia.',
    category: 'Frontend · PT. Andalas Petroleum',
    year: '2024 — 2025',
    role: 'Front-end Engineer',
    featured: false,
    problem:
      'Tim eksplorasi & operasi pengeboran membutuhkan pemetaan spasial titik pengeboran se-Indonesia serta inspeksi profil sumuran 3D secara interaktif langsung di browser.',
    solution:
      'Mengembangkan antarmuka web responsif murni React + Chakra UI dengan peta GIS area pengeboran se-Indonesia, visualisasi preview sumuran 3D, manajemen state Redux, serta integrasi API FastAPI via Axios.',
    keyDecisions: [
      {
        title: 'Peta GIS Interaktif Area Pengeboran se-Indonesia',
        rationale:
          'Memudahkan pemantauan sebaran lokasi sumur dan area pengeboran secara spasial langsung dari browser.',
      },
      {
        title: 'Visualisasi Preview Sumuran 3D + State Redux',
        rationale:
          'Menyajikan profil sumuran 3D interaktif yang tersinkronisasi dengan parameter data dari endpoint FastAPI milik tim backend.',
      },
    ],
    architecture: [
      {
        id: 'ap-ui',
        layer: 'UI & State',
        icon: 'globe',
        title: 'Indonesia Drilling GIS & 3D Wellbore View',
        detail: 'Peta GIS sebaran area pengeboran se-Indonesia & preview interaktif sumuran 3D di browser.',
        latencyOrSla: 'Interactive 3D & GIS',
        tech: ['React', 'Web GIS', '3D Preview'],
      },
      {
        id: 'ap-ds',
        layer: 'Design System',
        icon: 'layout',
        title: 'Chakra UI & Redux State',
        detail: 'Komponen responsif Chakra UI dengan state terpusat Redux untuk filter sumur & lapisan peta.',
        latencyOrSla: 'Pure React SPA',
        tech: ['Chakra UI', 'Redux'],
      },
      {
        id: 'ap-bff',
        layer: 'BFF / API',
        icon: 'hard-drives',
        title: 'Axios Client -> FastAPI Backend',
        detail: 'Integrasi data sumuran & koordinat GIS dari layanan FastAPI yang dikelola tim backend.',
        latencyOrSla: 'Clean integration',
        tech: ['Axios', 'FastAPI (Backend Team)'],
      },
      {
        id: 'ap-deploy',
        layer: 'Data & Deploy',
        icon: 'git-branch',
        title: 'Cross-Team Git Collaboration',
        detail: 'Kolaborasi sinkron bersama tim UI/UX dan backend untuk pengiriman fitur berkelanjutan.',
        latencyOrSla: 'Team-aligned',
        tech: ['Git'],
      },
    ],
    stackIds: ['react', 'gis-3d', 'tailwind-ui', 'typescript'],
    metrics: [
      { label: 'Visualisasi', value: '3D Well', context: 'Preview sumuran 3D interaktif' },
      { label: 'Cakupan GIS', value: 'Indonesia', context: 'Peta area pengeboran nasional' },
      { label: 'Frontend', value: 'React', context: 'Chakra UI, Redux, Axios -> FastAPI' },
    ],
  },
  {
    slug: 'geroo-workbench-cms',
    indexLabel: '04',
    title: 'Geroo Workbench & Built-in CMS',
    tagline: 'Portfolio editorial interaktif dengan Command Palette, CLI, mobile bottom sheets, & CMS internal.',
    category: 'Fullstack · Personal Project',
    year: '2026',
    role: 'Creator (Frontend + Nitro CMS)',
    featured: false,
    problem:
      'Portfolio statis biasanya sulit diperbarui tanpa edit kode dan sering penuh teks sehingga pengunjung enggan membaca.',
    solution:
      'Membangun Light Editorial Workbench di atas Nuxt 4 & Tailwind v4 dengan pemisahan logika di composable per domain, ikon dual-state Phosphor, serta /admin CMS berbasis Nitro JSON.',
    keyDecisions: [
      {
        title: 'Scannable UI + Progressive Disclosure',
        rationale:
          'Halaman utama menampilkan ringkasan terukur & pratinjau interaktif, sementara bedah arsitektur lengkap dimuat di halaman studi kasus.',
      },
      {
        title: 'Built-in JSON CMS + Dialog Konfirmasi',
        rationale:
          'Memungkinkan pembaruan profil, proyek, stack, dan pengalaman dari browser dengan proteksi cookie HttpOnly.',
      },
    ],
    architecture: [
      {
        id: 'gw-ui',
        layer: 'UI & State',
        icon: 'terminal-window',
        title: 'Editorial Bento + CLI + Ctrl+K',
        detail: 'Navigasi keyboard cepat, bottom sheet mobile, & terminal interaktif.',
        latencyOrSla: '0 hydration warning',
        tech: ['Nuxt 4', 'Vue 3', 'TypeScript'],
      },
      {
        id: 'gw-ds',
        layer: 'Design System',
        icon: 'layout',
        title: 'Swiss Paper & Dual-State Icons',
        detail: 'Palet OKLCH kertas hangat & transisi ikon Phosphor line ke filled.',
        latencyOrSla: 'Tailwind v4',
        tech: ['Tailwind v4', 'Phosphor Icons'],
      },
      {
        id: 'gw-bff',
        layer: 'BFF / API',
        icon: 'lock',
        title: 'Nitro CMS & Contact API',
        detail: 'Autentikasi cookie HMAC Web Crypto, validasi CMS, & endpoint kontak.',
        latencyOrSla: 'Strict server check',
        tech: ['Nitro H3', 'Web Crypto'],
      },
      {
        id: 'gw-deploy',
        layer: 'Data & Deploy',
        icon: 'seal-check',
        title: 'Nitro Storage & Vitest',
        detail: 'Persistensi JSON dengan SSR hydration penuh & 19+ unit test.',
        latencyOrSla: 'Instant update',
        tech: ['Vitest', 'Nitro Storage'],
      },
    ],
    stackIds: ['vue', 'nuxt-next', 'typescript', 'tailwind-ui', 'nitro-php', 'npm-tooling'],
    metrics: [
      { label: 'Update CMS', value: '< 5 dtk', context: 'Langsung dari /admin' },
      { label: 'Arsitektur', value: 'Modular', context: 'Composable per domain' },
      { label: 'Verifikasi', value: '4 Gate', context: 'Lint, Type, Build, Test' },
    ],
    repoUrl: 'https://github.com/rizkimufid',
  },
] as const

export const DEFAULT_EXPERIENCE_TIMELINE: readonly ExperienceItem[] = [
  {
    id: 'exp-skyworx',
    role: 'Frontend Developer',
    company: 'PT. Skyworx Indonesia',
    period: 'Apr 2025 — Sekarang',
    location: 'Padang, Indonesia',
    type: 'Full-time',
    summary:
      'Mengembangkan solusi frontend perbankan & finansial dengan arsitektur Micro Frontend, Dynamic Form Builder, dan NPM package terversi.',
    achievements: [
      'Dynamic Form & Micro Frontend: Mengarsiteki ekosistem form builder (builder, consumer, package) berbasis JSON Schema, auto-layout, dan Micro Frontend lintas Vue, React, serta Angular.',
      'NPM Versioned Package: Memublikasikan & memelihara paket internal/NPM dengan schema versioning, dynamic routing, form wizard, validasi, conditional logic, dan integrated DataTables.',
      'Kualitas & KPI: Refaktor berbasis SonarQube meningkatkan efisiensi kode 10% dan pemantauan KPI mempercepat pencapaian target hingga 80%.',
    ],
    stackIds: ['vue', 'react', 'angular', 'micro-frontend', 'form-builder', 'typescript', 'npm-tooling'],
  },
  {
    id: 'exp-andalas',
    role: 'Front-end Engineer',
    company: 'PT. Andalas Petroleum Services',
    period: 'Agu 2024 — Jan 2025',
    location: 'Jakarta, Indonesia',
    type: 'Full-time',
    summary:
      'Fokus penuh pada sisi Frontend aplikasi pengeboran & sumuran (React + Chakra UI) dengan preview sumuran 3D dan peta GIS se-Indonesia, terintegrasi API FastAPI milik tim backend.',
    achievements: [
      '3D Wellbore & Indonesia GIS: Mengembangkan tampilan preview sumuran 3D dan peta GIS area pengeboran se-Indonesia di aplikasi web React.',
      'State & API Layer: Mengimplementasikan manajemen state terpusat Redux, antarmuka Chakra UI, dan data fetching Axios ke endpoint FastAPI.',
      'Kolaborasi Lintas Tim: Menyelaraskan kontrak data spasial dan alur antarmuka bersama tim UI/UX dan backend.',
    ],
    stackIds: ['react', 'gis-3d', 'tailwind-ui', 'typescript'],
  },
  {
    id: 'exp-foreach',
    role: 'Freelance Developer & UI/UX',
    company: 'Foreach',
    period: 'Apr 2024 — Des 2024',
    location: 'Padang, Indonesia',
    type: 'Freelance',
    summary:
      'Merancang UI/UX dan membangun aplikasi web serta sistem pendukung keputusan untuk kebutuhan sekolah.',
    achievements: [
      'Sistem Pendukung Keputusan: Mengembangkan SPK manajemen sekolah dan pemilihan ekstrakurikuler.',
      'UI/UX & Web Apps: Merancang antarmuka sistem absensi dan aplikasi web dengan Figma, Bootstrap, PHP, dan Flutter.',
    ],
    stackIds: ['nitro-php', 'postgres-mysql', 'tailwind-ui'],
  },
  {
    id: 'exp-kotak-pos',
    role: 'Fullstack Developer',
    company: 'KOTAK — POS System',
    period: '2024',
    location: 'Freelance / Self-Employed',
    type: 'Self-Employed',
    summary:
      'Merancang sistem Point of Sale (POS) kafe end-to-end dengan fokus kecepatan kasir dan responsivitas API.',
    achievements: [
      'Fullstack POS Kafe: Membangun antarmuka kasir ReactJS yang terhubung ke API ElysiaJS dan PostgreSQL.',
      'Bun Runtime: Memanfaatkan Bun sebagai unified runtime & package manager untuk mempercepat pengembangan dan respons API.',
    ],
    stackIds: ['react', 'elysia-bun', 'postgres-mysql', 'typescript'],
  },
] as const

export const DEFAULT_ENGINEERING_PRINCIPLES: readonly EngineeringPrinciple[] = [
  {
    index: 'I',
    icon: 'stack',
    title: 'UI Bersih, Logika di Composable',
    description: 'Komponen fokus tampilan; seluruh state dan logika terpisah rapi per domain.',
  },
  {
    index: 'II',
    icon: 'package',
    title: 'Modular & Reusable',
    description: 'Pola berulang diabstraksi menjadi paket terversi atau skema deklaratif.',
  },
  {
    index: 'III',
    icon: 'lightning',
    title: 'Cepat Dipindai & Responsif',
    description: 'Hierarki visual jelas, navigasi mobile nyaman, dan rendering SSR cepat.',
  },
  {
    index: 'IV',
    icon: 'seal-check',
    title: 'Kualitas Terukur',
    description: 'Lint, strict TypeScript, SonarQube, dan unit test sebelum rilis.',
  },
] as const

export const DEFAULT_PERSONAL_ABOUT: PersonalAboutContent = {
  headline: 'Di luar baris kode dan antarmuka.',
  intro:
    'Lulusan Teknik Informatika UPI YPTK Padang yang aktif di komunitas teknologi dan senang merancang produk web yang rapi, cepat, serta mudah dirawat.',
  storyParagraphs: [
    'Perjalanan saya dimulai dari bangku kuliah Teknik Informatika di Universitas Putra Indonesia YPTK Padang, di mana skripsi saya berfokus pada penerapan algoritma K-Nearest Neighbor untuk prediksi penjualan obat.',
    'Selama kuliah, saya aktif memimpin pengembangan web dan workshop teknis di UKM-IT Cybernetix sebagai Chairman serta mengajar kelas Web Design, UI/UX, Java, PHP, dan Flutter di Forum Studi Informatika.',
  ],
  interests: [],
  gallery: [],
} as const

export function createDefaultPortfolioBundle(): PortfolioContentBundle {
  return {
    profile: structuredClone(DEFAULT_PORTFOLIO_PROFILE),
    personal: structuredClone(DEFAULT_PERSONAL_ABOUT),
    stackLayers: structuredClone(DEFAULT_STACK_LAYERS),
    stackItems: structuredClone(DEFAULT_STACK_ITEMS),
    projects: structuredClone(DEFAULT_PROJECT_CASE_STUDIES),
    experiences: structuredClone(DEFAULT_EXPERIENCE_TIMELINE),
    principles: structuredClone(DEFAULT_ENGINEERING_PRINCIPLES),
    education: structuredClone(DEFAULT_EDUCATION_HIGHLIGHTS),
    updatedAt: new Date().toISOString(),
  }
}
