import { createDefaultPortfolioBundle } from '~~/shared/data/portfolio'
import type { PortfolioContentBundle } from '~~/shared/types/portfolio'

const CMS_STORAGE_KEY = 'portfolio.json'

export async function readPortfolioBundle(isDev = Boolean(import.meta.dev)): Promise<PortfolioContentBundle> {
  if (!isDev) {
    const assetStorage = useStorage('assets:cms')
    const bundled = await assetStorage.getItem<PortfolioContentBundle>(CMS_STORAGE_KEY)
    if (bundled && bundled.profile && Array.isArray(bundled.projects)) {
      return bundled
    }
    return createDefaultPortfolioBundle()
  }

  const storage = useStorage('cms')
  const existing = await storage.getItem<PortfolioContentBundle>(CMS_STORAGE_KEY)

  if (existing && existing.profile && Array.isArray(existing.projects)) {
    return existing
  }

  const seeded = createDefaultPortfolioBundle()
  await storage.setItem(CMS_STORAGE_KEY, seeded)
  return seeded
}

export async function writePortfolioBundle(
  bundle: PortfolioContentBundle,
): Promise<PortfolioContentBundle> {
  const storage = useStorage('cms')
  await storage.setItem(CMS_STORAGE_KEY, bundle)
  return bundle
}

export async function resetPortfolioBundle(): Promise<PortfolioContentBundle> {
  const seeded = createDefaultPortfolioBundle()
  const storage = useStorage('cms')
  await storage.setItem(CMS_STORAGE_KEY, seeded)
  return seeded
}
