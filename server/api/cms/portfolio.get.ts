import type { PortfolioContentBundle } from '~~/shared/types/portfolio'

export default defineEventHandler(async (): Promise<PortfolioContentBundle> => {
  return await readPortfolioBundle()
})
