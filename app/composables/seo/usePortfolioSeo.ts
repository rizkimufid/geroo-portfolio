import type { ProjectCaseStudy } from '~~/shared/types/portfolio'

export function usePortfolioSeo(project?: MaybeRefOrGetter<ProjectCaseStudy | undefined>) {
  const { profile } = usePortfolioData()
  const { locale } = useLocale()
  const requestUrl = useRequestURL()
  const resolvedProject = computed(() => toValue(project))

  const origin = computed(() => requestUrl.origin || 'https://geroo.dev')
  const canonicalUrl = computed(() => `${origin.value}${requestUrl.pathname}`)
  const ogImageUrl = computed(() => `${origin.value}/og-image.png`)

  const pageTitle = computed(() =>
    resolvedProject.value
      ? `${resolvedProject.value.title} — Studi Kasus | ${profile.value.name}`
      : `${profile.value.name} — ${profile.value.role}`,
  )

  const pageDescription = computed(() =>
    resolvedProject.value
      ? `${resolvedProject.value.tagline} ${resolvedProject.value.problem}`
      : profile.value.summary,
  )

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
