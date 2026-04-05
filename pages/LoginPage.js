import { BasePage } from './BasePage.js'

export class LoginPage extends BasePage {
  constructor(page) {
    super(page)

    this.usernameInput = page.getByPlaceholder('Username')
    this.passwordInput = page.getByPlaceholder('Password')
    this.loginButton = page.getByRole('button', { name: 'Login' })
    this.errorAlert = page.locator('.oxd-alert-content-text')
    this.usernameRequiredError = page
      .locator('.oxd-form-row')
      .nth(0)
      .locator('.oxd-text--span')
    this.passwordRequiredError = page
      .locator('.oxd-form-row')
      .nth(1)
      .locator('.oxd-text--span')
  }

  async navigate() {
    await this.page.goto('/web/index.php/auth/login')
  }

  async login(username, password) {
    await this.usernameInput.fill(username)
    await this.passwordInput.fill(password)
    await this.loginButton.click()
  }

  async getErrorMessage() {
    return this.errorAlert.textContent()
  }
}
