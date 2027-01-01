import type { SectionId } from '~~/shared/types/portfolio'

export type LocaleCode = 'id' | 'en'

export interface UiCopyDictionary {
  readonly nav: Record<SectionId, string>
  readonly hero: {
    readonly available: string
    readonly unavailable: string
    readonly headlineLead: string
    readonly headlineItalic: string
    readonly headlineTail: string
    readonly subline: string
    readonly proofKpiLabel: string
    readonly proofKpiValue: string
    readonly proofEfficiencyLabel: string
    readonly proofEfficiencyValue: string
    readonly proofSystemsLabel: string
    readonly proofSystemsValue: string
    readonly exploreCaseStudies: string
    readonly openContact: string
    readonly downloadCv: string
    readonly scrollCue: string
    readonly sculptureHint: string
    readonly sculptureDragging: string
    readonly motionCalm: string
    readonly motionStill: string
  }
  readonly projects: {
    readonly eyebrow: string
    readonly heading: string
    readonly allTab: string
    readonly frontendTab: string
    readonly fullstackTab: string
    readonly filterByLayer: string
    readonly filterByTech: string
    readonly resetFilters: string
    readonly allLayers: string
    readonly countResults: string
    readonly emptyState: string
    readonly showAll: string
    readonly readCaseStudy: string
    readonly live: string
    readonly repo: string
    readonly systemArchitecture: string
    readonly layersCount: string
    readonly inspect: string
    readonly viewMedia: string
    readonly viewArchitecture: string
  }
  readonly caseStudy: {
    readonly backToWorkbench: string
    readonly caseStudyLabel: string
    readonly seoSuffix: string
    readonly roleLabel: string
    readonly yearLabel: string
    readonly visitLive: string
    readonly sourceCode: string
    readonly challengeTitle: string
    readonly solutionTitle: string
    readonly architectureEyebrow: string
    readonly architectureHeading: string
    readonly decisionsEyebrow: string
    readonly decisionsHeading: string
    readonly stackHeading: string
    readonly prevLabel: string
    readonly nextLabel: string
  }
  readonly stack: {
    readonly eyebrow: string
    readonly heading: string
    readonly allShort: string
    readonly layers: Record<'all' | 'frontend' | 'backend' | 'infra', {
      readonly label: string
      readonly description: string
    }>
  }
  readonly about: {
    readonly eyebrow: string
    readonly heading: string
    readonly manifesto: string
    readonly originLabel: string
    readonly focusLabel: string
    readonly principlesLabel: string
    readonly seoTitle: string
    readonly backHome: string
    readonly teaserLabel: string
    readonly teaserHeading: string
    readonly teaserCta: string
    readonly storyLabel: string
    readonly interestsLabel: string
    readonly galleryLabel: string
    readonly galleryEmptyTitle: string
    readonly galleryEmptyHint: string
    readonly portraitEmptyHint: string
    readonly educationLabel: string
    readonly toolkitLabel: string
  }
  readonly articles: {
    readonly seoTitle: string
    readonly eyebrow: string
    readonly statusBadge: string
    readonly heading: string
    readonly intro: string
    readonly roadmapLabel: string
    readonly roadmapHeading: string
    readonly draftLabel: string
    readonly ctaHeading: string
    readonly ctaDescription: string
    readonly readAbout: string
    readonly draftTopics: readonly {
      readonly index: string
      readonly category: string
      readonly title: string
      readonly summary: string
    }[]
  }
  readonly experience: {
    readonly eyebrow: string
    readonly heading: string
    readonly hint: string
    readonly achievementsLabel: string
    readonly stackLabel: string
    readonly educationHeading: string
  }
  readonly principles: {
    readonly eyebrow: string
    readonly heading: string
  }
  readonly playground: {
    readonly eyebrow: string
    readonly heading: string
    readonly description: string
    readonly openPalette: string
    readonly experimentsLabel: string
    readonly launchAction: string
    readonly runAction: string
    readonly activeStatus: string
    readonly experiments: {
      readonly sculptureTitle: string
      readonly sculptureKind: string
      readonly sculptureDetail: string
      readonly cliTitle: string
      readonly cliKind: string
      readonly cliDetail: string
      readonly paletteTitle: string
      readonly paletteKind: string
      readonly paletteDetail: string
    }
    readonly terminalFocused: string
    readonly terminalIdle: string
    readonly terminalPlaceholder: string
  }
  readonly contact: {
    readonly eyebrow: string
    readonly heading: string
    readonly copyPrompt: string
    readonly mainChannel: string
    readonly copyEmail: string
    readonly copied: string
    readonly downloadCv: string
    readonly formName: string
    readonly formNamePlaceholder: string
    readonly formEmail: string
    readonly formEmailPlaceholder: string
    readonly formSubject: string
    readonly formSubjectPlaceholder: string
    readonly formMessage: string
    readonly formMessagePlaceholder: string
    readonly sendMessage: string
    readonly sendingMessage: string
  }
  readonly footer: {
    readonly editionBasalt: string
    readonly editionChalk: string
    readonly description: string
    readonly cmsAdmin: string
    readonly backToTop: string
  }
  readonly command: {
    readonly buttonLabel: string
    readonly mobileButtonLabel: string
    readonly placeholder: string
    readonly emptyPrefix: string
    readonly emptyHint: string
    readonly resetSearch: string
    readonly navHint: string
    readonly countSuffix: string
    readonly activeBadge: string
    readonly switchToLight: string
    readonly switchToDark: string
    readonly switchLanguage: string
    readonly groups: Record<'Studi Kasus' | 'Aksi Cepat' | 'Filter Arsitektur' | 'Navigasi', string>
    readonly actions: {
      readonly caseStudySuffix: string
      readonly themeSubtitle: string
      readonly languageSubtitle: string
      readonly openAdminTitle: string
      readonly openAdminSubtitle: string
      readonly focusTerminalTitle: string
      readonly focusTerminalSubtitle: string
      readonly copyEmailPrefix: string
      readonly copyEmailSubtitle: string
      readonly openProfilePrefix: string
      readonly filterStackPrefix: string
      readonly resetFilterTitle: string
      readonly resetFilterSubtitle: string
      readonly jumpSectionPrefix: string
    }
  }
  readonly theme: {
    readonly activateDark: string
    readonly activateLight: string
    readonly darkLabel: string
    readonly lightLabel: string
  }
  readonly proof: {
    readonly kpiLabel: string
    readonly efficiencyLabel: string
    readonly frameworksLabel: string
    readonly systemsLabel: string
  }
  readonly capabilities: {
    readonly eyebrow: string
    readonly heading: string
    readonly items: {
      readonly formsTitle: string
      readonly formsDesc: string
      readonly formsTag: string
      readonly mfeTitle: string
      readonly mfeDesc: string
      readonly mfeTag: string
      readonly fullstackTitle: string
      readonly fullstackDesc: string
      readonly fullstackTag: string
    }
  }
  readonly stackSnapshot: {
    readonly eyebrow: string
    readonly heading: string
    readonly hint: string
    readonly frontendLabel: string
    readonly backendLabel: string
    readonly infraLabel: string
  }
}

export const UI_COPY: Record<LocaleCode, UiCopyDictionary> = {
  id: {
    nav: {
      hero: 'Beranda',
      'how-i-build': 'Proses',
      projects: 'Karya',
      experience: 'Pengalaman',
      about: 'Tentang',
      articles: 'Artikel',
      playground: 'Lab',
      contact: 'Kontak',
    },
    hero: {
      available: 'Terbuka untuk peran & proyek',
      unavailable: 'Sedang fokus pada proyek aktif',
      headlineLead: 'Merancang antarmuka',
      headlineItalic: 'dinamis & presisi',
      headlineTail: 'yang cepat dipindai dan siap produksi.',
      subline: 'Frontend & Product Engineer spesialis Micro Frontend, sistem form dinamis, dan produk web utuh.',
      proofKpiLabel: 'Target KPI',
      proofKpiValue: '+80%',
      proofEfficiencyLabel: 'Efisiensi Kode',
      proofEfficiencyValue: '+10%',
      proofSystemsLabel: 'Sistem Produksi',
      proofSystemsValue: '4',
      exploreCaseStudies: 'Lihat Karya',
      openContact: 'Mulai Diskusi',
      downloadCv: 'Unduh CV',
      scrollCue: 'Gulir untuk eksplorasi',
      sculptureHint: 'Geser untuk memutar · Smoked Basalt',
      sculptureDragging: 'Memutar bentuk 3D...',
      motionCalm: 'Gerak: Tenang',
      motionStill: 'Gerak: Diam',
    },
    projects: {
      eyebrow: '01 / Karya Pilihan',
      heading: 'Arsip karya & dampak nyata.',
      allTab: 'Semua',
      frontendTab: 'Frontend',
      fullstackTab: 'Fullstack',
      filterByLayer: 'Lapisan',
      filterByTech: 'Teknologi',
      resetFilters: 'Reset Filter',
      allLayers: 'Semua',
      countResults: 'proyek',
      emptyState: 'Belum ada proyek yang cocok dengan filter ini.',
      showAll: 'Tampilkan Semua',
      readCaseStudy: 'Bedah Studi Kasus',
      live: 'Live',
      repo: 'Repo',
      systemArchitecture: 'Arsitektur Sistem',
      layersCount: '4 Lapisan',
      inspect: 'Inspeksi',
      viewMedia: 'Pratinjau',
      viewArchitecture: 'Arsitektur',
    },
    caseStudy: {
      backToWorkbench: 'Kembali ke Karya',
      caseStudyLabel: 'Studi Kasus',
      seoSuffix: 'Studi Kasus',
      roleLabel: 'Peran',
      yearLabel: 'Tahun',
      visitLive: 'Kunjungi Live Sistem',
      sourceCode: 'Kode Sumber',
      challengeTitle: '01 / Tantangan & Bottleneck Awal',
      solutionTitle: '02 / Solusi Arsitektur',
      architectureEyebrow: '03 / Bedah Lapisan Sistem',
      architectureHeading: 'Alur data dari antarmuka klien hingga penyimpanan.',
      decisionsEyebrow: '04 / Keputusan Engineering Kunci',
      decisionsHeading: 'Mengapa arsitektur ini dipilih.',
      stackHeading: 'Tumpukan Teknologi dalam Sistem Ini',
      prevLabel: 'Sebelumnya',
      nextLabel: 'Berikutnya',
    },
    stack: {
      eyebrow: 'Kapabilitas',
      heading: 'Kapabilitas teknis lintas lapisan.',
      allShort: 'Semua',
      layers: {
        all: {
          label: 'Semua',
          description: 'Fokus utama di Frontend Craft, didukung kemampuan Fullstack praktis.',
        },
        frontend: {
          label: 'Frontend & UI',
          description: 'Vue, React, Angular, Micro Frontend, & Dynamic Form Builder.',
        },
        backend: {
          label: 'Fullstack & API',
          description: 'ElysiaJS/Bun, Nitro/Node, PHP, & database relasional praktis.',
        },
        infra: {
          label: 'Tooling & QA',
          description: 'NPM Package versioning, VitePress, GitLab/GitHub, & SonarQube.',
        },
      },
    },
    about: {
      eyebrow: '02 / Tentang & Prinsip',
      heading: 'Di balik antarmuka.',
      manifesto: 'Profesional dalam tujuan. Eksperimental dalam eksplorasi. Personal dalam desain.',
      originLabel: 'Basis & Latar',
      focusLabel: 'Fokus Saat Ini',
      principlesLabel: 'Prinsip Rekayasa',
      seoTitle: 'Tentang',
      backHome: 'Kembali ke Beranda',
      teaserLabel: 'Di Balik Layar',
      teaserHeading: 'Kenali cerita perjalanan, pendidikan, dan foto pribadi saya.',
      teaserCta: 'Buka Halaman Tentang',
      storyLabel: 'Cerita & Perjalanan',
      interestsLabel: 'Minat & Ketertarikan',
      galleryLabel: 'Galeri Personal',
      galleryEmptyTitle: 'Belum ada foto di galeri',
      galleryEmptyHint: 'Tambahkan foto pribadi melalui tab Personal di /admin.',
      portraitEmptyHint: 'Unggah foto portrait (4:5) lewat /admin → Personal',
      educationLabel: 'Pendidikan, Organisasi & Kepemimpinan',
      toolkitLabel: 'Teknologi Sehari-hari',
    },
    articles: {
      seoTitle: 'Artikel',
      eyebrow: 'Catatan & Tulisan',
      statusBadge: 'Segera Hadir',
      heading: 'Ruang belajar menulis di publik.',
      intro: 'Halaman ini disiapkan untuk catatan teknis, bedah arsitektur frontend, dan pelajaran nyata dari proyek sehari-hari. Saat ini masih dalam tahap persiapan draf pertama.',
      roadmapLabel: 'Rencana Topik Awal',
      roadmapHeading: 'Hal-hal yang ingin mulai saya tulis.',
      draftLabel: 'Draf Rencana',
      ctaHeading: 'Sambil menunggu artikel pertama tayang',
      ctaDescription: 'Jelajahi studi kasus yang sudah dirilis atau kenali cerita di balik pekerjaan saya.',
      readAbout: 'Baca Halaman Tentang',
      draftTopics: [
        {
          index: '01',
          category: 'Arsitektur UI',
          title: 'Memecah aplikasi frontend besar jadi modul yang tetap ringan',
          summary: 'Catatan seputar batas komponen, micro-frontend, dan berbagi design token tanpa saling mengunci antar tim.',
        },
        {
          index: '02',
          category: 'Sistem Form',
          title: 'Merancang Dynamic Form Builder berbasis JSON Schema',
          summary: 'Pendekatan validasi deklaratif, wizard bertingkat, dan versioning package agar form kompleks tetap mudah dirawat.',
        },
        {
          index: '03',
          category: 'Motion & UX',
          title: 'Membuat animasi scroll yang terasa rapi tanpa membebani halaman',
          summary: 'Pengalaman mengatur easing curve, ScrollTrigger, aksesibilitas keyboard, dan fallback reduced-motion.',
        },
      ],
    },
    experience: {
      eyebrow: '03 / Pengalaman & Kredensial',
      heading: 'Riwayat kerja & tanggung jawab.',
      hint: 'Pilih peran untuk melihat tanggung jawab & stack',
      achievementsLabel: 'Pencapaian & Tanggung Jawab',
      stackLabel: 'Teknologi Terkait',
      educationHeading: 'Pendidikan, Organisasi & Kepemimpinan',
    },
    principles: {
      eyebrow: 'Prinsip Rekayasa',
      heading: 'Prinsip yang membentuk cara saya membangun.',
    },
    playground: {
      eyebrow: '04 / Lab & Utilitas',
      heading: 'Ruang eksperimen & utilitas.',
      description: 'Area interaktif untuk kontrol bentuk 3D, Geroo Workbench CLI, serta navigasi cepat keyboard.',
      openPalette: 'Buka Command Palette',
      experimentsLabel: 'Indeks Eksperimen',
      launchAction: 'Buka',
      runAction: 'Jalankan',
      activeStatus: 'Aktif',
      experiments: {
        sculptureTitle: 'Bentuk 3D Smoked Basalt',
        sculptureKind: 'Three.js / WebGL',
        sculptureDetail: 'Fokus ke bagian Hero dan ubah mode gerak patung 3D (Tenang / Diam).',
        cliTitle: 'Geroo Workbench CLI',
        cliKind: 'Utilitas Interaktif',
        cliDetail: 'Jalankan perintah demo di terminal dan fokuskan input CLI.',
        paletteTitle: 'Command Palette Keyboard',
        paletteKind: 'Ctrl+K / ⌘K',
        paletteDetail: 'Buka navigasi cepat studi kasus, filter stack, dan pergantian tema.',
      },
      terminalFocused: 'Fokus Aktif',
      terminalIdle: 'Siap',
      terminalPlaceholder: 'Ketik perintah (help, projects, stack frontend)...',
    },
    contact: {
      eyebrow: '05 / Kontak',
      heading: 'Punya produk atau tantangan arsitektur yang layak dibangun?',
      copyPrompt: 'Kirim konteks singkat lewat formulir atau salin alamat email langsung.',
      mainChannel: 'Jalur Utama',
      copyEmail: 'Salin Email',
      copied: 'Tersalin',
      downloadCv: 'Unduh CV / Resume (PDF)',
      formName: 'Nama Lengkap',
      formNamePlaceholder: 'Nama Anda',
      formEmail: 'Email Balasan',
      formEmailPlaceholder: 'nama@perusahaan.com',
      formSubject: 'Subjek / Ruang Lingkup',
      formSubjectPlaceholder: 'Misal: Peran Frontend Engineer / Kolaborasi Produk',
      formMessage: 'Konteks Kebutuhan',
      formMessagePlaceholder: 'Ceritakan masalah, jadwal, atau sistem yang ingin dibangun...',
      sendMessage: 'Kirim Pesan',
      sendingMessage: 'Mengirim...',
    },
    footer: {
      editionBasalt: 'Smoked Basalt Edition',
      editionChalk: 'Chalk Edition',
      description: 'Rizki Mufid (@geroo) — Dibangun di atas Nuxt 4, TypeScript strict, Tailwind v4, dan Three.js.',
      cmsAdmin: 'CMS Admin',
      backToTop: 'Ke Atas',
    },
    command: {
      buttonLabel: 'Perintah',
      mobileButtonLabel: 'Buka Command Palette',
      placeholder: 'Cari karya, pindah bagian, atau jalankan aksi...',
      emptyPrefix: 'Tidak ada perintah yang cocok dengan',
      emptyHint: 'Coba kata kunci seperti "dynamic", "playground", "theme", atau "email".',
      resetSearch: 'Reset Pencarian',
      navHint: '↑↓ Navigasi · Enter Eksekusi',
      countSuffix: 'perintah tersedia',
      activeBadge: 'Aktif',
      switchToLight: 'Beralih ke Mode Chalk (Terang)',
      switchToDark: 'Beralih ke Mode Basalt (Gelap)',
      switchLanguage: 'Switch Language to English (EN)',
      groups: {
        'Studi Kasus': 'Studi Kasus',
        'Aksi Cepat': 'Aksi Cepat',
        'Filter Arsitektur': 'Filter Arsitektur',
        'Navigasi': 'Navigasi',
      },
      actions: {
        caseStudySuffix: 'Studi Kasus',
        themeSubtitle: 'Ganti skema warna antara Mode Basalt (gelap) dan Chalk (terang).',
        languageSubtitle: 'Ubah bahasa antarmuka portfolio (ID / EN).',
        openAdminTitle: 'Buka /admin CMS Editor',
        openAdminSubtitle: 'Kelola profil, studi kasus, stack, pengalaman, dan unggah CV PDF.',
        focusTerminalTitle: 'Fokus ke Geroo Workbench CLI',
        focusTerminalSubtitle: 'Lompat ke bagian Lab dan aktifkan input terminal.',
        copyEmailPrefix: 'Salin Email',
        copyEmailSubtitle: 'Salin alamat email langsung ke clipboard.',
        openProfilePrefix: 'Buka',
        filterStackPrefix: 'Filter Lapisan',
        resetFilterTitle: 'Tampilkan Semua Karya',
        resetFilterSubtitle: 'Reset filter kategori & lapisan teknologi aktif.',
        jumpSectionPrefix: 'Lompat ke bagian',
      },
    },
    theme: {
      activateDark: 'Aktifkan mode Basalt (gelap)',
      activateLight: 'Aktifkan mode Chalk (terang)',
      darkLabel: 'Mode Basalt (Gelap)',
      lightLabel: 'Mode Chalk (Terang)',
    },
    proof: {
      kpiLabel: 'Akselerasi target KPI',
      efficiencyLabel: 'Efisiensi kode (SonarQube)',
      frameworksLabel: 'Framework produksi',
      systemsLabel: 'Studi kasus rilis',
    },
    capabilities: {
      eyebrow: 'Fokus Keahlian',
      heading: 'Yang biasa saya bangun bersama tim.',
      items: {
        formsTitle: 'Dynamic Form & Design Systems',
        formsDesc: 'Form builder berbasis JSON Schema, wizard bertingkat, validasi deklaratif, dan NPM package terversi.',
        formsTag: 'JSON Schema · NPM',
        mfeTitle: 'Micro Frontend & Enterprise UI',
        mfeDesc: 'Arsitektur modular lintas aplikasi Vue, React, dan Angular, termasuk tampilan Web GIS & preview 3D.',
        mfeTag: 'Vue · React · Angular',
        fullstackTitle: 'Fullstack Web Products',
        fullstackDesc: 'Aplikasi end-to-end dengan Nuxt/Nitro, ElysiaJS di atas Bun runtime, serta PostgreSQL & MySQL.',
        fullstackTag: 'Nuxt · ElysiaJS · SQL',
      },
    },
    stackSnapshot: {
      eyebrow: 'Teknologi Inti',
      heading: 'Stack yang dipakai sehari-hari.',
      hint: 'Klik teknologi untuk melompat ke karya terkait.',
      frontendLabel: 'Frontend & UI',
      backendLabel: 'Backend & Data',
      infraLabel: 'Tooling & QA',
    },
  },
  en: {
    nav: {
      hero: 'Home',
      'how-i-build': 'Process',
      projects: 'Works',
      experience: 'Experience',
      about: 'About',
      articles: 'Articles',
      playground: 'Lab',
      contact: 'Contact',
    },
    hero: {
      available: 'Open for roles & builds',
      unavailable: 'Currently committed on active build',
      headlineLead: 'Crafting interfaces',
      headlineItalic: 'dynamic & precise',
      headlineTail: 'built for speed and production.',
      subline: 'Frontend & Product Engineer building micro frontends, dynamic form systems, and end-to-end web products.',
      proofKpiLabel: 'KPI Target',
      proofKpiValue: '+80%',
      proofEfficiencyLabel: 'Code Efficiency',
      proofEfficiencyValue: '+10%',
      proofSystemsLabel: 'Shipped Systems',
      proofSystemsValue: '4',
      exploreCaseStudies: 'Explore Works',
      openContact: 'Get in Touch',
      downloadCv: 'Download CV',
      scrollCue: 'Scroll to explore',
      sculptureHint: 'Drag to rotate · Smoked Basalt',
      sculptureDragging: 'Rotating 3D form...',
      motionCalm: 'Motion: Calm',
      motionStill: 'Motion: Still',
    },
    projects: {
      eyebrow: '01 / Selected Works',
      heading: 'Selected systems & measurable impact.',
      allTab: 'All',
      frontendTab: 'Frontend',
      fullstackTab: 'Fullstack',
      filterByLayer: 'Layer',
      filterByTech: 'Tech Stack',
      resetFilters: 'Reset Filters',
      allLayers: 'All',
      countResults: 'projects',
      emptyState: 'No projects match the active filters.',
      showAll: 'Show All',
      readCaseStudy: 'Read Case Study',
      live: 'Live',
      repo: 'Repo',
      systemArchitecture: 'System Architecture',
      layersCount: '4 Layers',
      inspect: 'Inspect',
      viewMedia: 'Preview',
      viewArchitecture: 'Architecture',
    },
    caseStudy: {
      backToWorkbench: 'Back to Works',
      caseStudyLabel: 'Case Study',
      seoSuffix: 'Case Study',
      roleLabel: 'Role',
      yearLabel: 'Year',
      visitLive: 'Visit Live System',
      sourceCode: 'Source Code',
      challengeTitle: '01 / Initial Challenge & Bottleneck',
      solutionTitle: '02 / Architectural Solution',
      architectureEyebrow: '03 / System Layer Breakdown',
      architectureHeading: 'Data flow from client UI to persistence.',
      decisionsEyebrow: '04 / Key Engineering Decisions',
      decisionsHeading: 'Why this architecture was chosen.',
      stackHeading: 'Technology Stack in This System',
      prevLabel: 'Previous',
      nextLabel: 'Next',
    },
    stack: {
      eyebrow: 'Capabilities',
      heading: 'Technical capability across layers.',
      allShort: 'All',
      layers: {
        all: {
          label: 'All',
          description: 'Core focus in Frontend Craft, backed by practical Fullstack delivery.',
        },
        frontend: {
          label: 'Frontend & UI',
          description: 'Vue, React, Angular, Micro Frontends, & Dynamic Form Builders.',
        },
        backend: {
          label: 'Fullstack & API',
          description: 'ElysiaJS/Bun, Nitro/Node, PHP, & relational data modeling.',
        },
        infra: {
          label: 'Tooling & QA',
          description: 'NPM Package versioning, VitePress, GitLab/GitHub, & SonarQube.',
        },
      },
    },
    about: {
      eyebrow: '02 / About & Principles',
      heading: 'Behind the interface.',
      manifesto: 'Professional by purpose. Experimental by nature. Personal by design.',
      originLabel: 'Base & Origin',
      focusLabel: 'Current Focus',
      principlesLabel: 'Engineering Principles',
      seoTitle: 'About',
      backHome: 'Back to Home',
      teaserLabel: 'Behind the Work',
      teaserHeading: 'Read my full story, education, leadership, and personal photos.',
      teaserCta: 'Open About Page',
      storyLabel: 'Story & Journey',
      interestsLabel: 'Interests',
      galleryLabel: 'Personal Gallery',
      galleryEmptyTitle: 'No photos in the gallery yet',
      galleryEmptyHint: 'Upload personal photos via the Personal tab in /admin.',
      portraitEmptyHint: 'Upload a portrait (4:5) via /admin → Personal',
      educationLabel: 'Education, Organizations & Leadership',
      toolkitLabel: 'Daily Toolkit',
    },
    articles: {
      seoTitle: 'Articles',
      eyebrow: 'Notes & Writing',
      statusBadge: 'Coming Soon',
      heading: 'A space to learn writing in public.',
      intro: 'This page is reserved for engineering notes, frontend architecture breakdowns, and real lessons from shipping products. First drafts are currently being shaped.',
      roadmapLabel: 'Initial Topic Notes',
      roadmapHeading: 'Topics I plan to write about first.',
      draftLabel: 'Planned Draft',
      ctaHeading: 'While the first articles are being written',
      ctaDescription: 'Explore shipped case studies or read the story behind how I build interfaces.',
      readAbout: 'Visit About Page',
      draftTopics: [
        {
          index: '01',
          category: 'UI Architecture',
          title: 'Keeping large frontend apps modular without slowing teams down',
          summary: 'Field notes on component boundaries, micro-frontends, and sharing design tokens cleanly across repositories.',
        },
        {
          index: '02',
          category: 'Form Systems',
          title: 'Building a JSON Schema-driven dynamic form builder',
          summary: 'Patterns for declarative validation, multi-step wizards, and versioned NPM packages that stay maintainable.',
        },
        {
          index: '03',
          category: 'Motion & UX',
          title: 'Crafting purposeful scroll choreography without jank',
          summary: 'Practical takeaways on studio easing curves, ScrollTrigger pacing, keyboard focus, and reduced-motion fallbacks.',
        },
      ],
    },
    experience: {
      eyebrow: '03 / Experience & Credentials',
      heading: 'Work history & credentials.',
      hint: 'Select a role to inspect responsibilities & stack',
      achievementsLabel: 'Achievements & Responsibilities',
      stackLabel: 'Related Stack',
      educationHeading: 'Education, Organizations & Leadership',
    },
    principles: {
      eyebrow: 'Engineering Principles',
      heading: 'Principles that shape how I build.',
    },
    playground: {
      eyebrow: '04 / Playground & Lab',
      heading: 'Interactive lab & utilities.',
      description: 'Interactive workspace for 3D form controls, Geroo Workbench CLI, and keyboard navigation.',
      openPalette: 'Open Command Palette',
      experimentsLabel: 'Experiment Index',
      launchAction: 'Launch',
      runAction: 'Run',
      activeStatus: 'Active',
      experiments: {
        sculptureTitle: 'Smoked Basalt 3D Form',
        sculptureKind: 'Three.js / WebGL',
        sculptureDetail: 'Scroll to Hero and toggle the 3D sculpture motion mode (Calm / Still).',
        cliTitle: 'Geroo Workbench CLI',
        cliKind: 'Interactive Utility',
        cliDetail: 'Run a live showcase command in the terminal and focus the CLI input.',
        paletteTitle: 'Keyboard Command Palette',
        paletteKind: 'Ctrl+K / ⌘K',
        paletteDetail: 'Open quick navigation for case studies, stack filters, and theme switch.',
      },
      terminalFocused: 'Focused',
      terminalIdle: 'Ready',
      terminalPlaceholder: 'Type a command (help, projects, stack frontend)...',
    },
    contact: {
      eyebrow: '05 / Contact',
      heading: 'Have a product or architecture challenge worth building?',
      copyPrompt: 'Send brief context via the form or copy the direct email address.',
      mainChannel: 'Direct Channel',
      copyEmail: 'Copy Email',
      copied: 'Copied',
      downloadCv: 'Download CV / Resume (PDF)',
      formName: 'Full Name',
      formNamePlaceholder: 'Your name',
      formEmail: 'Reply Email',
      formEmailPlaceholder: 'name@company.com',
      formSubject: 'Subject / Scope',
      formSubjectPlaceholder: 'e.g. Frontend Engineer Role / Product Collaboration',
      formMessage: 'Project Context',
      formMessagePlaceholder: 'Share the problem, timeline, or system you want to build...',
      sendMessage: 'Send Message',
      sendingMessage: 'Sending...',
    },
    footer: {
      editionBasalt: 'Smoked Basalt Edition',
      editionChalk: 'Chalk Edition',
      description: 'Rizki Mufid (@geroo) — Built with Nuxt 4, strict TypeScript, Tailwind v4, and Three.js.',
      cmsAdmin: 'CMS Admin',
      backToTop: 'Back to Top',
    },
    command: {
      buttonLabel: 'Command',
      mobileButtonLabel: 'Open Command Palette',
      placeholder: 'Search works, jump to section, or run action...',
      emptyPrefix: 'No commands matched',
      emptyHint: 'Try keywords like "dynamic", "playground", "theme", or "email".',
      resetSearch: 'Reset Search',
      navHint: '↑↓ Navigate · Enter Execute',
      countSuffix: 'commands available',
      activeBadge: 'Active',
      switchToLight: 'Switch to Chalk Mode (Light)',
      switchToDark: 'Switch to Basalt Mode (Dark)',
      switchLanguage: 'Ganti Bahasa ke Indonesia (ID)',
      groups: {
        'Studi Kasus': 'Case Studies',
        'Aksi Cepat': 'Quick Actions',
        'Filter Arsitektur': 'Architecture Filters',
        'Navigasi': 'Navigation',
      },
      actions: {
        caseStudySuffix: 'Case Study',
        themeSubtitle: 'Switch color scheme between Basalt (dark) and Chalk (light) mode.',
        languageSubtitle: 'Switch portfolio interface language (ID / EN).',
        openAdminTitle: 'Open /admin CMS Editor',
        openAdminSubtitle: 'Manage profile, case studies, stack, experience, and CV PDF upload.',
        focusTerminalTitle: 'Focus Geroo Workbench CLI',
        focusTerminalSubtitle: 'Jump to Lab section and focus the terminal input.',
        copyEmailPrefix: 'Copy Email',
        copyEmailSubtitle: 'Copy direct email address to clipboard.',
        openProfilePrefix: 'Open',
        filterStackPrefix: 'Filter Layer',
        resetFilterTitle: 'Show All Works',
        resetFilterSubtitle: 'Reset active category and stack layer filters.',
        jumpSectionPrefix: 'Jump to section',
      },
    },
    theme: {
      activateDark: 'Switch to Basalt dark mode',
      activateLight: 'Switch to Chalk light mode',
      darkLabel: 'Basalt Mode (Dark)',
      lightLabel: 'Chalk Mode (Light)',
    },
    proof: {
      kpiLabel: 'KPI target acceleration',
      efficiencyLabel: 'Code efficiency (SonarQube)',
      frameworksLabel: 'Production frameworks',
      systemsLabel: 'Shipped case studies',
    },
    capabilities: {
      eyebrow: 'What I Build',
      heading: 'How I contribute to product & engineering teams.',
      items: {
        formsTitle: 'Dynamic Forms & Design Systems',
        formsDesc: 'JSON Schema form builders, multi-step wizards, declarative validation, and versioned NPM packages.',
        formsTag: 'JSON Schema · NPM',
        mfeTitle: 'Micro Frontends & Enterprise UI',
        mfeDesc: 'Modular architecture across Vue, React, and Angular host apps, including Web GIS & 3D preview interfaces.',
        mfeTag: 'Vue · React · Angular',
        fullstackTitle: 'Fullstack Web Products',
        fullstackDesc: 'End-to-end products built with Nuxt/Nitro, ElysiaJS on Bun runtime, and PostgreSQL/MySQL.',
        fullstackTag: 'Nuxt · ElysiaJS · SQL',
      },
    },
    stackSnapshot: {
      eyebrow: 'Core Stack',
      heading: 'Technologies used in daily production.',
      hint: 'Click any technology to jump to related works.',
      frontendLabel: 'Frontend & UI',
      backendLabel: 'Backend & Data',
      infraLabel: 'Tooling & QA',
    },
  },
}
