export class BasePage {
  constructor(page) {
    this.page = page
  }

  async navigate(path) {
    await this.page.goto(path)
  }

  async waitForPageLoad() {
    await this.page.waitForLoadState('domcontentloaded')
  }

  async getTitle() {
    return this.page.title()
  }
}
