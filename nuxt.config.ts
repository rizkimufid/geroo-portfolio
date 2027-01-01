import tailwindcss from '@tailwindcss/vite'

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: ['@nuxt/eslint'],
  devtools: { enabled: true },
  runtimeConfig: {
    adminSecret: '',
    resendApiKey: '',
    contactToEmail: 'rizkimufid.rm@gmail.com',
  },
  nitro: {
    serverAssets: [
      {
        baseName: 'cms',
        dir: './server/data',
      },
    ],
    storage: {
      cms: {
        driver: 'fs',
        base: './server/data',
      },
      uploads: {
        driver: 'fs',
        base: './public/media',
      },
    },
  },
  app: {
    head: {
      htmlAttrs: {
        lang: 'id',
      },
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'theme-color', content: '#FBFBF9' },
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,600;12..96,700;12..96,800&family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap',
        },
      ],
      script: [
        {
          key: 'theme-init',
          innerHTML: "(function(){try{var k=localStorage.getItem('geroo:theme');var dark=k==='dark';document.documentElement.classList.toggle('dark',dark);var m=document.querySelector('meta[name=\"theme-color\"]');if(m)m.setAttribute('content',dark?'#121214':'#FBFBF9');}catch(e){}})()",
          tagPosition: 'head',
        },
      ],
    },
  },
  css: ['~/assets/css/main.css'],
  compatibilityDate: '2025-07-15',
  vite: {
    plugins: [tailwindcss()],
  },
  imports: {
    dirs: ['composables/**'],
  },
  components: [
    {
      path: '~/components',
      pathPrefix: false,
    },
  ],
})
