import { defineConfig, devices } from '@playwright/test'

export default defineConfig({
  testDir: './tests',
  fullyParallel: false,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  workers: 1,
  reporter: [
    ['list'],
    ['html'],
    ['allure-playwright', { outputFolder: 'allure-results' }]
  ],
  use: {
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure'
  },

  projects: [
    {
      name: 'hrm',
      use: {
        ...devices['Desktop Chrome'],
        baseURL: 'https://opensource-demo.orangehrmlive.com'
      },
      testMatch: ['**/auth.spec.js', '**/employees.spec.js']
    },
    {
      name: 'api',
      use: {
        ...devices['Desktop Chrome'],
        baseURL: 'https://apichallenges.eviltester.com'
      },
      testMatch: ['**/api-challenges.spec.js']
    }
  ]
})
