import type { SectionId } from '~~/shared/types/portfolio'

export type LocaleCode = 'id' | 'en'

export interface UiCopyDictionary {
  readonly nav: Record<SectionId, string>
  readonly hero: {
    readonly available: string
    readonly exploreCaseStudies: string
    readonly openWorkbench: string
    readonly downloadCv: string
  }
  readonly projects: {
    readonly eyebrow: string
    readonly heading: string
    readonly allTab: string
    readonly frontendTab: string
    readonly fullstackTab: string
    readonly emptyState: string
    readonly showAll: string
    readonly readCaseStudy: string
    readonly live: string
    readonly repo: string
  }
  readonly caseStudy: {
    readonly backToWorkbench: string
    readonly caseStudyLabel: string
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
  }
  readonly experience: {
    readonly eyebrow: string
    readonly heading: string
    readonly hint: string
    readonly educationHeading: string
  }
  readonly principles: {
    readonly heading: string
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
    readonly validatedNote: string
    readonly sendMessage: string
    readonly sendingMessage: string
  }
  readonly footer: {
    readonly editionLabel: string
    readonly description: string
    readonly cmsAdmin: string
    readonly backToTop: string
  }
  readonly command: {
    readonly buttonLabel: string
    readonly placeholder: string
    readonly emptyPrefix: string
    readonly emptyHint: string
    readonly resetSearch: string
    readonly navHint: string
    readonly countSuffix: string
    readonly switchToLight: string
    readonly switchToDark: string
    readonly switchLanguage: string
  }
  readonly theme: {
    readonly activateDark: string
    readonly activateLight: string
    readonly darkMenuLabel: string
    readonly lightMenuLabel: string
    readonly themeTag: string
    readonly languageTag: string
  }
}

export const UI_COPY: Record<LocaleCode, UiCopyDictionary> = {
  id: {
    nav: {
      hero: 'Ikhtisar',
      projects: 'Studi Kasus',
      stack: 'Stack & Craft',
      experience: 'Pengalaman',
      contact: 'Kontak',
    },
    hero: {
      available: 'Available',
      exploreCaseStudies: 'Jelajahi Studi Kasus',
      openWorkbench: 'Buka Workbench',
      downloadCv: 'Unduh CV (PDF)',
    },
    projects: {
      eyebrow: '01 / Studi Kasus Pilihan',
      heading: 'Karya pilihan & dampak terukur.',
      allTab: 'Semua',
      frontendTab: 'Frontend',
      fullstackTab: 'Fullstack',
      emptyState: 'Belum ada proyek di kategori ini.',
      showAll: 'Tampilkan Semua',
      readCaseStudy: 'Bedah Studi Kasus',
      live: 'Live',
      repo: 'Repo',
    },
    caseStudy: {
      backToWorkbench: 'Kembali ke Workbench',
      caseStudyLabel: 'Studi Kasus',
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
      eyebrow: '02 / Stack & Craft',
      heading: 'Teknologi inti yang digunakan sehari-hari.',
      allShort: 'Semua',
    },
    experience: {
      eyebrow: '03 / Riwayat Engineering',
      heading: 'Pengalaman kerja & rekam jejak.',
      hint: 'Pilih perusahaan untuk melihat detail peran',
      educationHeading: 'Pendidikan, Organisasi & Kepemimpinan',
    },
    principles: {
      heading: 'Cara Kerja & Standar Kode',
    },
    contact: {
      eyebrow: '04 / Inisiasi Diskusi',
      heading: 'Punya tantangan arsitektur atau produk baru untuk dibangun?',
      copyPrompt: 'Kirim konteks singkat melalui formulir atau salin alamat email langsung.',
      mainChannel: 'Jalur Komunikasi Utama',
      copyEmail: 'Salin Email',
      copied: 'Tersalin',
      downloadCv: 'Unduh CV / Resume (PDF)',
      formName: 'Nama Lengkap',
      formNamePlaceholder: 'Nama Anda',
      formEmail: 'Email Balasan',
      formEmailPlaceholder: 'nama@perusahaan.com',
      formSubject: 'Subjek / Ruang Lingkup',
      formSubjectPlaceholder: 'Misal: Pengembangan Platform SaaS B2B / Posisi Frontend Engineer',
      formMessage: 'Konteks Kebutuhan',
      formMessagePlaceholder: 'Ceritakan gambaran masalah, jadwal target, atau arsitektur yang ingin dibangun...',
      validatedNote: 'Tervalidasi & disanitasi oleh Nuxt Nitro API',
      sendMessage: 'Kirim Pesan',
      sendingMessage: 'Mengirim Pesan...',
    },
    footer: {
      editionLabel: 'Kolofon Edisi',
      description: 'Dirancang dengan disiplin editorial Swiss di atas Nuxt 4, TypeScript strict, dan arsitektur composable modular.',
      cmsAdmin: 'CMS Admin',
      backToTop: 'Ke Atas',
    },
    command: {
      buttonLabel: 'Command',
      placeholder: 'Cari studi kasus, filter stack, atau lompat ke bagian...',
      emptyPrefix: 'Tidak ada perintah yang cocok dengan',
      emptyHint: 'Coba kata kunci seperti "dynamic", "vue", "theme", atau "email".',
      resetSearch: 'Reset Pencarian',
      navHint: '↑↓ Navigasi · Enter Eksekusi',
      countSuffix: 'perintah tersedia',
      switchToLight: 'Beralih ke Mode Terang (Swiss Paper)',
      switchToDark: 'Beralih ke Mode Gelap (Drafting Slate)',
      switchLanguage: 'Switch Language to English (EN)',
    },
    theme: {
      activateDark: 'Aktifkan mode gelap',
      activateLight: 'Aktifkan mode terang',
      darkMenuLabel: 'Mode Gelap (Dark Mode)',
      lightMenuLabel: 'Mode Terang (Light Mode)',
      themeTag: 'Tema',
      languageTag: 'Bahasa',
    },
  },
  en: {
    nav: {
      hero: 'Overview',
      projects: 'Case Studies',
      stack: 'Stack & Craft',
      experience: 'Experience',
      contact: 'Contact',
    },
    hero: {
      available: 'Available',
      exploreCaseStudies: 'Explore Case Studies',
      openWorkbench: 'Open Workbench',
      downloadCv: 'Download CV (PDF)',
    },
    projects: {
      eyebrow: '01 / Selected Case Studies',
      heading: 'Selected engineering work & measurable impact.',
      allTab: 'All',
      frontendTab: 'Frontend',
      fullstackTab: 'Fullstack',
      emptyState: 'No case studies found in this category.',
      showAll: 'Show All',
      readCaseStudy: 'Read Case Study',
      live: 'Live',
      repo: 'Repo',
    },
    caseStudy: {
      backToWorkbench: 'Back to Workbench',
      caseStudyLabel: 'Case Study',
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
      eyebrow: '02 / Stack & Craft',
      heading: 'Core technologies used in daily production.',
      allShort: 'All',
    },
    experience: {
      eyebrow: '03 / Engineering Track Record',
      heading: 'Work experience & engineering history.',
      hint: 'Select a company to inspect role details',
      educationHeading: 'Education, Organizations & Leadership',
    },
    principles: {
      heading: 'Engineering Principles & Code Standards',
    },
    contact: {
      eyebrow: '04 / Start a Conversation',
      heading: 'Have an architecture challenge or new product to ship?',
      copyPrompt: 'Send brief context via the form or copy the direct email address.',
      mainChannel: 'Primary Contact Channel',
      copyEmail: 'Copy Email',
      copied: 'Copied',
      downloadCv: 'Download CV / Resume (PDF)',
      formName: 'Full Name',
      formNamePlaceholder: 'Your name',
      formEmail: 'Reply Email',
      formEmailPlaceholder: 'name@company.com',
      formSubject: 'Subject / Scope',
      formSubjectPlaceholder: 'e.g. Frontend Lead / B2B SaaS Platform Collaboration',
      formMessage: 'Project Context',
      formMessagePlaceholder: 'Share problem overview, timeline, or architecture goals...',
      validatedNote: 'Validated & sanitized by Nuxt Nitro API',
      sendMessage: 'Send Message',
      sendingMessage: 'Sending...',
    },
    footer: {
      editionLabel: 'Colophon Edition',
      description: 'Crafted with Swiss editorial discipline on Nuxt 4, strict TypeScript, and modular composable architecture.',
      cmsAdmin: 'CMS Admin',
      backToTop: 'Back to Top',
    },
    command: {
      buttonLabel: 'Command',
      placeholder: 'Search case studies, filter stack, or jump to section...',
      emptyPrefix: 'No commands matched',
      emptyHint: 'Try keywords like "dynamic", "vue", "theme", or "email".',
      resetSearch: 'Reset Search',
      navHint: '↑↓ Navigate · Enter Execute',
      countSuffix: 'commands available',
      switchToLight: 'Switch to Light Mode (Swiss Paper)',
      switchToDark: 'Switch to Dark Mode (Drafting Slate)',
      switchLanguage: 'Ganti Bahasa ke Indonesia (ID)',
    },
    theme: {
      activateDark: 'Switch to dark mode',
      activateLight: 'Switch to light mode',
      darkMenuLabel: 'Dark Mode',
      lightMenuLabel: 'Light Mode',
      themeTag: 'Theme',
      languageTag: 'Language',
    },
  },
}
