import { test as base } from '@playwright/test'
import { HrmFacade } from '../facades/index.js'

export const test = base.extend({
  hrm: async ({ page }, use) => {
    const hrm = new HrmFacade(page)
    await use(hrm)
  }
})

export { expect } from '@playwright/test'
