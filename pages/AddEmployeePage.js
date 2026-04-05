import { BasePage } from './BasePage.js'

export class AddEmployeePage extends BasePage {
  constructor(page) {
    super(page)

    this.firstNameInput = page.locator('input[name="firstName"]')
    this.lastNameInput = page.locator('input[name="lastName"]')
    this.saveButton = page.getByRole('button', { name: 'Save' })
    this.employeeIdInput = this.page
      .locator('.oxd-input-group')
      .filter({ hasText: 'Employee Id' })
      .locator('input')

    this.personalDetailsHeading = page.getByRole('heading', {
      name: 'Personal Details'
    })
    this.successToast = page.locator('.oxd-toast--success')
  }

  async navigate() {
    await this.page.goto('/web/index.php/pim/addEmployee')
  }

  _generateEmployeeId() {
    // Генерируем 10-значный ID с редким префиксом 77 + случайные цифры
    const random = String(Math.floor(Math.random() * 100000000)).padStart(
      8,
      '0'
    )
    return '77' + random
  }

  async fillAndSave(firstName, lastName) {
    await this.firstNameInput.fill(firstName)
    await this.lastNameInput.fill(lastName)
    const uniqueId = this._generateEmployeeId()
    await this.employeeIdInput.clear()
    await this.employeeIdInput.fill(uniqueId)
    this._capturedEmployeeId = uniqueId
    await this.saveButton.click()
    await this.personalDetailsHeading.waitFor({ timeout: 10000 })
  }

  getEmployeeId() {
    return this._capturedEmployeeId
  }
}
