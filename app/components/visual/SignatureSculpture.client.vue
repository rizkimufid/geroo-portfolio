<script setup lang="ts">
import {
  ACESFilmicToneMapping,
  AmbientLight,
  Color,
  DirectionalLight,
  Mesh,
  MeshBasicMaterial,
  MeshPhysicalMaterial,
  PerspectiveCamera,
  PlaneGeometry,
  PMREMGenerator,
  Scene,
  SphereGeometry,
  Vector3,
  WebGLRenderer,
} from 'three'

const props = withDefaults(
  defineProps<{
    compact?: boolean
  }>(),
  {
    compact: false,
  },
)

const containerRef = ref<HTMLElement | null>(null)
const webglFailed = ref(false)
const isDragging = ref(false)
const isHovered = ref(false)
const prefersReducedMotion = ref(false)

const { isDark } = useTheme()
const { copy } = useLocale()
const { isPaused, toggleSculptureMotion } = useSculptureControl()

let cleanupFn: (() => void) | null = null
let activeMaterial: MeshPhysicalMaterial | null = null

watch(isDark, (dark) => {
  if (!activeMaterial) {
    return
  }
  activeMaterial.color.set(dark ? '#2c2b29' : '#242321')
  activeMaterial.emissive.set(dark ? '#0d0d0f' : '#08080a')
  activeMaterial.envMapIntensity = 1.15
})

function buildStudioEnvironment(renderer: WebGLRenderer) {
  const pmrem = new PMREMGenerator(renderer)
  const envScene = new Scene()
  envScene.background = new Color('#141416')

  // Softened studio softboxes + warm mineral accent rim to avoid harsh chrome glare
  const panels: Array<{
    pos: [number, number, number]
    rot: [number, number, number]
    size: [number, number]
    color: string
  }> = [
    { pos: [0, 6.5, 4], rot: [Math.PI / 2.6, 0, 0], size: [18, 5.5], color: '#d4d0c6' },
    { pos: [-7.5, 2.5, 4.5], rot: [0, Math.PI / 2.5, 0], size: [14, 4.5], color: '#c8c4ba' },
    { pos: [7.5, -1.5, 3.5], rot: [0, -Math.PI / 2.4, 0.3], size: [13, 5.0], color: '#9c988e' },
    { pos: [0, -6.5, 2], rot: [-Math.PI / 2.4, 0, 0], size: [16, 6.0], color: '#6e6b64' },
    { pos: [0, 2, -8], rot: [0, 0, 0.35], size: [22, 4.0], color: '#d4a366' },
    { pos: [-4, -4, -6], rot: [-0.4, 0.5, 0], size: [10, 8.0], color: '#7c7970' },
  ]

  const disposables: Array<{ dispose: () => void }> = []

  for (const panel of panels) {
    const geo = new PlaneGeometry(panel.size[0], panel.size[1])
    const mat = new MeshBasicMaterial({ color: panel.color })
    const mesh = new Mesh(geo, mat)
    mesh.position.set(...panel.pos)
    mesh.rotation.set(...panel.rot)
    envScene.add(mesh)
    disposables.push(geo, mat)
  }

  const target = pmrem.fromScene(envScene, 0.04)
  for (const item of disposables) {
    item.dispose()
  }
  pmrem.dispose()

  return target
}

function displaceSculpture(
  basePositions: Float32Array,
  targetPositions: Float32Array,
  time: number,
  ampScale: number,
) {
  const v = new Vector3()
  const count = basePositions.length / 3

  for (let i = 0; i < count; i += 1) {
    const ix = i * 3
    const bx = basePositions[ix]!
    const by = basePositions[ix + 1]!
    const bz = basePositions[ix + 2]!

    const w1 = Math.sin(bx * 2.2 + time * 0.55) * Math.cos(by * 1.9 - time * 0.42)
    const w2 = Math.sin(bz * 2.8 + bx * 1.45 - time * 0.36) * 0.65
    const w3 = Math.cos(by * 3.25 + bz * 1.8 + time * 0.28) * 0.38
    const fold = Math.sin((bx - by + bz) * 3.1 - time * 0.26) * 0.22

    const displacement = 1 + (w1 * 0.20 + w2 * 0.14 + w3 * 0.08 + fold) * ampScale

    v.set(bx, by, bz).multiplyScalar(displacement)
    v.y *= 1.08
    v.x *= 0.98

    targetPositions[ix] = v.x
    targetPositions[ix + 1] = v.y
    targetPositions[ix + 2] = v.z
  }
}

onMounted(() => {
  const containerEl = containerRef.value
  if (!containerEl) {
    return
  }
  const container: HTMLElement = containerEl

  let renderer: WebGLRenderer
  try {
    renderer = new WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    })
  }
  catch {
    webglFailed.value = true
    return
  }

  const motionQuery = typeof window.matchMedia === 'function'
    ? window.matchMedia('(prefers-reduced-motion: reduce)')
    : null
  prefersReducedMotion.value = motionQuery?.matches ?? false

  const isNarrow = window.innerWidth < 768
  const segments = props.compact ? 36 : isNarrow ? 36 : 48
  const baseAmp = props.compact ? 0.85 : 0.95

  renderer.toneMapping = ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.15
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isNarrow ? 1.5 : 2))

  const width = Math.max(container.clientWidth, 1)
  const height = Math.max(container.clientHeight, 1)
  renderer.setSize(width, height)
  renderer.domElement.style.width = '100%'
  renderer.domElement.style.height = '100%'
  renderer.domElement.style.display = 'block'
  container.appendChild(renderer.domElement)

  const scene = new Scene()
  const camera = new PerspectiveCamera(36, width / height, 0.1, 100)
  camera.position.set(0, 0, props.compact ? 4.9 : 4.6)

  const envTarget = buildStudioEnvironment(renderer)
  scene.environment = envTarget.texture

  const geometry = new SphereGeometry(1.22, segments, segments)
  const positionAttr = geometry.attributes.position!
  const basePositions = new Float32Array(positionAttr.array as Float32Array)
  const workingPositions = positionAttr.array as Float32Array

  const material = new MeshPhysicalMaterial({
    color: new Color(isDark.value ? '#2c2b29' : '#242321'),
    emissive: new Color(isDark.value ? '#0d0d0f' : '#08080a'),
    emissiveIntensity: 0.35,
    metalness: 0.78,
    roughness: 0.42,
    clearcoat: 0.20,
    clearcoatRoughness: 0.35,
    reflectivity: 0.65,
    envMapIntensity: 1.15,
  })
  activeMaterial = material

  const mesh = new Mesh(geometry, material)
  scene.add(mesh)

  const ambient = new AmbientLight('#d4d0c6', 0.55)
  const keyLight = new DirectionalLight('#f4f2ec', 2.2)
  keyLight.position.set(4.5, 5.5, 5.5)
  const rimAccent = new DirectionalLight('#d4a366', 1.1)
  rimAccent.position.set(-5.5, 1.5, -3.5)
  const rimBottom = new DirectionalLight('#9c988e', 1.0)
  rimBottom.position.set(2, -5.5, -2.5)
  scene.add(ambient, keyLight, rimAccent, rimBottom)

  const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 }
  const dragState = {
    active: false,
    lastX: 0,
    lastY: 0,
    offsetX: 0,
    offsetY: 0,
    velX: 0,
    velY: 0,
  }
  let currentAmp = baseAmp
  const scrollState = {
    rotY: 0,
    rotX: 0,
    ampBoost: 0,
    scale: 1,
    cameraZ: props.compact ? 4.9 : 4.55,
  }
  const pulseState = {
    strength: 0,
    phase: 0,
  }
  let scrollTriggerCleanup: (() => void) | null = null
  let gsapInstance: typeof import('gsap').gsap | null = null
  let isInViewport = true
  let isDocHidden = typeof document !== 'undefined' ? document.hidden : false
  let rafId = 0
  let animationClock = 1.8
  let lastFrameTime = performance.now()

  function renderFrame() {
    renderer.render(scene, camera)
  }

  function applyCurrentTransform(elapsed: number) {
    mesh.rotation.y = -0.45 + elapsed * 0.14 + pointer.x * 0.34 + dragState.offsetY + scrollState.rotY
    mesh.rotation.x = 0.25 + Math.sin(elapsed * 0.2) * 0.12 - pointer.y * 0.24 + dragState.offsetX + scrollState.rotX
    mesh.rotation.z = 0.1 + Math.cos(elapsed * 0.16) * 0.08
    mesh.scale.setScalar(scrollState.scale)
    camera.position.z = scrollState.cameraZ
  }

  // Initial sculpted frame
  displaceSculpture(basePositions, workingPositions, animationClock, baseAmp)
  positionAttr.needsUpdate = true
  geometry.computeVertexNormals()
  applyCurrentTransform(animationClock)
  renderFrame()

  function shouldAnimate(): boolean {
    return !prefersReducedMotion.value && !isPaused.value && isInViewport && !isDocHidden
  }

  function stopLoop() {
    if (rafId) {
      cancelAnimationFrame(rafId)
      rafId = 0
    }
  }

  const animate = (now: number) => {
    if (!shouldAnimate()) {
      rafId = 0
      return
    }
    const delta = Math.min((now - lastFrameTime) * 0.001, 0.05)
    lastFrameTime = now
    animationClock += delta

    pointer.x += (pointer.targetX - pointer.x) * 0.06
    pointer.y += (pointer.targetY - pointer.y) * 0.06

    if (!dragState.active) {
      dragState.offsetX += dragState.velX
      dragState.offsetY += dragState.velY
      dragState.velX *= 0.92
      dragState.velY *= 0.92
    }

    const targetAmp = (dragState.active ? baseAmp * 1.15 : baseAmp)
      + scrollState.ampBoost
      + pulseState.strength
    currentAmp += (targetAmp - currentAmp) * 0.08

    displaceSculpture(basePositions, workingPositions, animationClock + pulseState.phase, currentAmp)
    positionAttr.needsUpdate = true
    geometry.computeVertexNormals()
    applyCurrentTransform(animationClock)
    renderFrame()

    rafId = requestAnimationFrame(animate)
  }

  // Wire GSAP ScrollTrigger choreography directly into the 3D mesh & camera
  if (!prefersReducedMotion.value) {
    void (async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([
        import('gsap'),
        import('gsap/ScrollTrigger'),
      ])
      gsap.registerPlugin(ScrollTrigger)
      gsapInstance = gsap

      const heroSection = container.closest('section') ?? container
      const scrollCtx = gsap.context(() => {
        gsap.to(scrollState, {
          rotY: 2.1,
          rotX: 0.42,
          ampBoost: 0.36,
          scale: 0.88,
          cameraZ: props.compact ? 5.3 : 5.1,
          ease: 'none',
          scrollTrigger: {
            trigger: heroSection,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.85,
            onUpdate: () => {
              if (!shouldAnimate()) {
                applyCurrentTransform(animationClock)
                renderFrame()
              }
            },
          },
        })
      })
      scrollTriggerCleanup = () => scrollCtx.revert()
    })()
  }

  function syncAnimationLoop() {
    if (shouldAnimate()) {
      if (!rafId) {
        lastFrameTime = performance.now()
        rafId = requestAnimationFrame(animate)
      }
    }
    else {
      stopLoop()
    }
  }

  function handleContainerPointerMove(event: PointerEvent) {
    const rect = container.getBoundingClientRect()
    const safeW = Math.max(rect.width, 1)
    const safeH = Math.max(rect.height, 1)
    pointer.targetX = ((event.clientX - rect.left) / safeW) * 2 - 1
    pointer.targetY = -(((event.clientY - rect.top) / safeH) * 2 - 1)

    if (dragState.active) {
      const dx = event.clientX - dragState.lastX
      const dy = event.clientY - dragState.lastY
      dragState.lastX = event.clientX
      dragState.lastY = event.clientY
      dragState.velY = dx * 0.0085
      dragState.velX = dy * 0.0085
      dragState.offsetY += dragState.velY
      dragState.offsetX += dragState.velX

      if (!shouldAnimate()) {
        applyCurrentTransform(animationClock)
        renderFrame()
      }
    }
  }

  function handlePointerDown(event: PointerEvent) {
    dragState.active = true
    isDragging.value = true
    dragState.lastX = event.clientX
    dragState.lastY = event.clientY
    dragState.velX = 0
    dragState.velY = 0
    if (gsapInstance && !prefersReducedMotion.value && !isPaused.value) {
      gsapInstance.fromTo(
        pulseState,
        { strength: 0.42 },
        { strength: 0, duration: 1.0, ease: 'elastic.out(1, 0.45)', overwrite: true },
      )
      gsapInstance.to(pulseState, {
        phase: '+=1.4',
        duration: 0.9,
        ease: 'power2.out',
      })
    }
    if (typeof container.setPointerCapture === 'function') {
      try {
        container.setPointerCapture(event.pointerId)
      }
      catch {
        // Ignore capture errors on synthetic events
      }
    }
  }

  function handlePointerUp(event: PointerEvent) {
    dragState.active = false
    isDragging.value = false
    if (typeof container.releasePointerCapture === 'function') {
      try {
        if (container.hasPointerCapture?.(event.pointerId)) {
          container.releasePointerCapture(event.pointerId)
        }
      }
      catch {
        // Ignore release errors
      }
    }
  }

  function handlePointerEnter() {
    isHovered.value = true
  }

  function handlePointerLeave() {
    isHovered.value = false
    dragState.active = false
    isDragging.value = false
    pointer.targetX = 0
    pointer.targetY = 0
  }

  function handleResize() {
    if (!container) {
      return
    }
    const nextW = Math.max(container.clientWidth, 1)
    const nextH = Math.max(container.clientHeight, 1)
    camera.aspect = nextW / nextH
    camera.updateProjectionMatrix()
    renderer.setSize(nextW, nextH)
    if (!shouldAnimate()) {
      renderFrame()
    }
  }

  function handleVisibilityChange() {
    isDocHidden = document.hidden
    syncAnimationLoop()
  }

  function handleMotionPreferenceChange(event: MediaQueryListEvent) {
    prefersReducedMotion.value = event.matches
    syncAnimationLoop()
  }

  const resizeObserver = new ResizeObserver(handleResize)
  resizeObserver.observe(container)

  let intersectionObserver: IntersectionObserver | null = null
  if (typeof IntersectionObserver !== 'undefined') {
    intersectionObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0]
        if (entry) {
          isInViewport = entry.isIntersecting
          syncAnimationLoop()
        }
      },
      { threshold: 0.05 },
    )
    intersectionObserver.observe(container)
  }

  container.addEventListener('pointerdown', handlePointerDown)
  container.addEventListener('pointermove', handleContainerPointerMove, { passive: true })
  container.addEventListener('pointerup', handlePointerUp)
  container.addEventListener('pointercancel', handlePointerUp)
  container.addEventListener('pointerenter', handlePointerEnter)
  container.addEventListener('pointerleave', handlePointerLeave)
  document.addEventListener('visibilitychange', handleVisibilityChange)
  motionQuery?.addEventListener('change', handleMotionPreferenceChange)

  const stopPauseWatch = watch(isPaused, () => {
    syncAnimationLoop()
  })

  syncAnimationLoop()

  cleanupFn = () => {
    stopLoop()
    stopPauseWatch()
    scrollTriggerCleanup?.()
    container.removeEventListener('pointerdown', handlePointerDown)
    container.removeEventListener('pointermove', handleContainerPointerMove)
    container.removeEventListener('pointerup', handlePointerUp)
    container.removeEventListener('pointercancel', handlePointerUp)
    container.removeEventListener('pointerenter', handlePointerEnter)
    container.removeEventListener('pointerleave', handlePointerLeave)
    document.removeEventListener('visibilitychange', handleVisibilityChange)
    motionQuery?.removeEventListener('change', handleMotionPreferenceChange)
    resizeObserver.disconnect()
    intersectionObserver?.disconnect()
    geometry.dispose()
    material.dispose()
    envTarget.dispose()
    renderer.dispose()
    activeMaterial = null
    if (renderer.domElement.parentNode === container) {
      container.removeChild(renderer.domElement)
    }
  }
})

onBeforeUnmount(() => {
  cleanupFn?.()
  cleanupFn = null
})
</script>

<template>
  <div class="relative h-full w-full select-none">
    <div
      aria-hidden="true"
      class="pointer-events-none absolute inset-6 rounded-full bg-[radial-gradient(circle,rgba(212,163,102,0.10)_0%,rgba(215,212,204,0.04)_45%,transparent_72%)] blur-2xl"
    />

    <div
      ref="containerRef"
      role="img"
      aria-label="Interactive smoked basalt 3D organic sculpture"
      class="relative h-full w-full touch-none"
      :class="isDragging ? 'cursor-grabbing' : 'cursor-grab'"
    >
      <div
        v-if="webglFailed"
        class="flex h-full w-full items-center justify-center"
      >
        <div
          class="size-56 rounded-full bg-[radial-gradient(circle_at_30%_25%,#d4d0c6_0%,#424240_22%,#19191c_54%,#0e0e10_82%)] opacity-90 shadow-[0_24px_64px_rgba(0,0,0,0.6)] sm:size-72"
        />
      </div>
    </div>

    <div class="pointer-events-none absolute right-3 bottom-3 left-3 flex items-center justify-between gap-2">
      <span
        class="rounded-md bg-paper/80 px-2.5 py-1 font-mono text-xs text-ink-muted backdrop-blur-xs transition-opacity duration-200"
        :class="isHovered || isDragging ? 'opacity-100' : 'opacity-80'"
      >
        {{ isDragging ? copy.hero.sculptureDragging : copy.hero.sculptureHint }}
      </span>

      <button
        type="button"
        :aria-pressed="isPaused"
        :disabled="prefersReducedMotion"
        class="pointer-events-auto inline-flex min-h-[32px] cursor-pointer items-center gap-1.5 rounded-md border border-line-strong bg-paper/85 px-2.5 py-1 font-mono text-xs text-ink backdrop-blur-xs transition-colors hover:border-accent disabled:cursor-not-allowed disabled:opacity-60"
        @click.stop="toggleSculptureMotion"
      >
        <AppIcon
          :name="isPaused || prefersReducedMotion ? 'pause' : 'play'"
          :size="12"
          class="text-accent"
        />
        <span>{{ isPaused || prefersReducedMotion ? copy.hero.motionStill : copy.hero.motionCalm }}</span>
      </button>
    </div>
  </div>
</template>
