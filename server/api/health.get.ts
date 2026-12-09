export default defineEventHandler(() => {
  return {
    status: 'ok',
    service: 'geroo-portfolio',
    timestamp: new Date().toISOString(),
  }
})
