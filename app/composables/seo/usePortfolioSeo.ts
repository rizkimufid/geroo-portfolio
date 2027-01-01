import type { ProjectCaseStudy } from '~~/shared/types/portfolio'

export function usePortfolioSeo(
  project?: MaybeRefOrGetter<ProjectCaseStudy | undefined>,
  pageMode: 'home' | 'about' | 'articles' | 'project' = 'home',
) {
  const { profile, personal } = usePortfolioData()
  const { locale, copy } = useLocale()
  const requestUrl = useRequestURL()
  const resolvedProject = computed(() => toValue(project))

  const origin = computed(() => requestUrl.origin || 'https://geroo.dev')
  const canonicalUrl = computed(() => `${origin.value}${requestUrl.pathname}`)
  const ogImageUrl = computed(() => {
    if (pageMode === 'about' && personal.value.portraitUrl) {
      return personal.value.portraitUrl.startsWith('http')
        ? personal.value.portraitUrl
        : `${origin.value}${personal.value.portraitUrl}`
    }
    return `${origin.value}/og-image.png`
  })

  const pageTitle = computed(() => {
    if (resolvedProject.value) {
      return `${resolvedProject.value.title} — ${copy.value.caseStudy.seoSuffix} | ${profile.value.name}`
    }
    if (pageMode === 'about') {
      return `${copy.value.about.seoTitle} — ${profile.value.name} | ${profile.value.role}`
    }
    if (pageMode === 'articles') {
      return `${copy.value.articles.seoTitle} — ${profile.value.name} | ${profile.value.role}`
    }
    return `${profile.value.name} — ${profile.value.role}`
  })

  const pageDescription = computed(() => {
    if (resolvedProject.value) {
      return `${resolvedProject.value.tagline} ${resolvedProject.value.problem}`
    }
    if (pageMode === 'about') {
      return personal.value.intro
    }
    if (pageMode === 'articles') {
      return copy.value.articles.intro
    }
    return profile.value.summary
  })

  useSeoMeta({
    title: pageTitle,
    description: pageDescription,
    ogSiteName: () => `${profile.value.handle}. — ${profile.value.name}`,
    ogLocale: () => (locale.value === 'en' ? 'en_US' : 'id_ID'),
    ogTitle: pageTitle,
    ogDescription: pageDescription,
    ogType: () => (resolvedProject.value ? 'article' : 'website'),
    ogUrl: canonicalUrl,
    ogImage: ogImageUrl,
    ogImageWidth: 1200,
    ogImageHeight: 630,
    ogImageAlt: pageTitle,
    twitterCard: 'summary_large_image',
    twitterTitle: pageTitle,
    twitterDescription: pageDescription,
    twitterImage: ogImageUrl,
  })

  const structuredData = computed(() => {
    if (pageMode === 'about') {
      return JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'ProfilePage',
        'mainEntity': {
          '@type': 'Person',
          'name': profile.value.name,
          'jobTitle': profile.value.role,
          'description': personal.value.intro,
          'image': ogImageUrl.value,
          'address': {
            '@type': 'PostalAddress',
            'addressLocality': profile.value.location,
          },
          'sameAs': profile.value.socials
            .filter(item => item.href.startsWith('http'))
            .map(item => item.href),
        },
      })
    }

    if (resolvedProject.value) {
      return JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'CreativeWork',
        'name': resolvedProject.value.title,
        'headline': resolvedProject.value.tagline,
        'description': resolvedProject.value.solution,
        'dateCreated': resolvedProject.value.year,
        'author': {
          '@type': 'Person',
          'name': profile.value.name,
          'jobTitle': profile.value.role,
        },
      })
    }

    return JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Person',
      'name': profile.value.name,
      'jobTitle': profile.value.role,
      'description': profile.value.summary,
      'email': profile.value.email,
      'address': {
        '@type': 'PostalAddress',
        'addressLocality': profile.value.location,
      },
      'sameAs': profile.value.socials
        .filter(item => item.href.startsWith('http'))
        .map(item => item.href),
    })
  })

  useHead({
    script: [
      {
        key: 'portfolio-jsonld',
        type: 'application/ld+json',
        innerHTML: structuredData,
      },
    ],
  })
}
