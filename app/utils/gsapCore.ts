export interface GsapStudio {
  gsap: typeof import('gsap').gsap
  ScrollTrigger: typeof import('gsap/ScrollTrigger').ScrollTrigger
  MorphSVGPlugin: typeof import('gsap/MorphSVGPlugin').MorphSVGPlugin
  DrawSVGPlugin: typeof import('gsap/DrawSVGPlugin').DrawSVGPlugin
  MotionPathPlugin: typeof import('gsap/MotionPathPlugin').MotionPathPlugin
  Flip: typeof import('gsap/Flip').Flip
  CustomEase: typeof import('gsap/CustomEase').CustomEase
}

let cachedStudioPromise: Promise<GsapStudio> | null = null

export function isReducedMotionPreferred(): boolean {
  return typeof window !== 'undefined'
    && typeof window.matchMedia === 'function'
    && window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function loadGsapStudio(): Promise<GsapStudio | null> {
  if (!import.meta.client) {
    return Promise.resolve(null)
  }

  if (!cachedStudioPromise) {
    cachedStudioPromise = Promise.all([
      import('gsap'),
      import('gsap/ScrollTrigger'),
      import('gsap/MorphSVGPlugin'),
      import('gsap/DrawSVGPlugin'),
      import('gsap/MotionPathPlugin'),
      import('gsap/Flip'),
      import('gsap/CustomEase'),
    ]).then(([
      { gsap },
      { ScrollTrigger },
      { MorphSVGPlugin },
      { DrawSVGPlugin },
      { MotionPathPlugin },
      { Flip },
      { CustomEase },
    ]) => {
      gsap.registerPlugin(
        ScrollTrigger,
        MorphSVGPlugin,
        DrawSVGPlugin,
        MotionPathPlugin,
        Flip,
        CustomEase,
      )

      CustomEase.create('studioSnap', 'M0,0 C0.18,0.9 0.22,1 1,1')
      CustomEase.create('studioFlow', 'M0,0 C0.32,0 0.2,1 1,1')
      CustomEase.create('studioPop', 'M0,0 C0.14,0.85 0.3,1.12 0.55,1.04 0.78,0.98 0.88,1 1,1')

      return {
        gsap,
        ScrollTrigger,
        MorphSVGPlugin,
        DrawSVGPlugin,
        MotionPathPlugin,
        Flip,
        CustomEase,
      }
    })
  }

  return cachedStudioPromise
}
