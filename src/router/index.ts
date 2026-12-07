import { createRouter, createWebHistory, type RouterHistory } from 'vue-router'
import { routes } from './routes'
import { setPageMetadata } from '@/composables/usePageMetadata'
export function createSiteRouter(history?: RouterHistory) {
  const router = createRouter({ history: history || createWebHistory(import.meta.env.BASE_URL), routes,
    ...(!history ? { scrollBehavior: (to, _from, saved) => {
      const anchor = to.hash ? document.getElementById(to.hash.slice(1)) : undefined
      return saved || (anchor ? { el: anchor, top: 96 } : { top: 0 })
    } } : {}),
  })
  router.beforeEach(to => {
    const open = to.query.open
    if ((to.name === 'sercs' || to.name === 'casualties') && typeof open === 'string' && /^[1-9]\d*$/.test(open)) {
      return { name: to.name === 'sercs' ? 'serc' : 'casualty', params: { slug: open } }
    }
  })
  router.afterEach(to => setPageMetadata(String(to.meta.title || 'BULSCA')))
  return router
}
export default createSiteRouter()
