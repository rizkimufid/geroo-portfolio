export function formatJakartaClock(date: Date, timeZone = 'Asia/Jakarta'): string {
  const formatter = new Intl.DateTimeFormat('id-ID', {
    timeZone,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  })
  return `${formatter.format(date).replace(/\./g, ':')} WIB`
}

export function useLiveClock(timeZone = 'Asia/Jakarta') {
  const formattedTime = ref<string>('--:--:-- WIB')
  const isHydrated = ref<boolean>(false)
  let timerId: ReturnType<typeof setInterval> | null = null

  function clearClockTimer() {
    if (timerId !== null) {
      clearInterval(timerId)
      timerId = null
    }
  }

  onMounted(() => {
    isHydrated.value = true
    formattedTime.value = formatJakartaClock(new Date(), timeZone)
    timerId = setInterval(() => {
      formattedTime.value = formatJakartaClock(new Date(), timeZone)
    }, 1000)
  })

  onScopeDispose(clearClockTimer)

  return {
    formattedTime: readonly(formattedTime),
    isHydrated: readonly(isHydrated),
  }
}
