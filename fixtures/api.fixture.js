import { test as base } from '@playwright/test'
import { ApiChallengesService } from '../services/index.js'

export const test = base.extend({
  api: async ({ request }, use) => {
    const api = new ApiChallengesService(request)
    await api.createChallenger()
    await use(api)
  }
})
