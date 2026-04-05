import { BasePage } from './BasePage.js'

export class DashboardPage extends BasePage {
  constructor(page) {
    super(page)

    this.dashboardHeading = page.getByRole('heading', { name: 'Dashboard' })
    this.userDropdown = page.locator('.oxd-userdropdown-tab')
    this.logoutMenuItem = page.getByRole('menuitem', { name: 'Logout' })
    this.pimMenuLink = page.getByRole('link', { name: 'PIM' })
  }

  async isLoaded() {
    return this.dashboardHeading.isVisible()
  }

  async logout() {
    await this.userDropdown.click()
    await this.logoutMenuItem.click()
  }

  async navigateToPim() {
    await this.pimMenuLink.click()
  }
}
