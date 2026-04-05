import { BasePage } from './BasePage.js'

export class EmployeeListPage extends BasePage {
  constructor(page) {
    super(page)

    this.addEmployeeButton = page.getByRole('button', { name: 'Add' })

    this.searchNameInput = page
      .locator('.oxd-input-group')
      .filter({ hasText: 'Employee Name' })
      .locator('input')

    this.searchEmployeeIdInput = page
      .locator('.oxd-input-group')
      .filter({ hasText: 'Employee Id' })
      .locator('input')

    this.searchButton = page.getByRole('button', { name: 'Search' })
    this.tableRows = page.locator('.oxd-table-body .oxd-table-row')
    this.confirmDeleteButton = page.getByRole('button', {
      name: 'Yes, Delete'
    })
    this.noRecordsMessage = page.locator('span.oxd-text--span').filter({
      hasText: /No Records Found|\(0\) Record Found/
    })
  }

  async navigate() {
    await this.page.goto('/web/index.php/pim/viewEmployeeList', {
      waitUntil: 'domcontentloaded'
    })
    await this.addEmployeeButton.waitFor({ timeout: 15000 })
  }

  async clickAddEmployee() {
    await this.addEmployeeButton.click()
  }

  async searchByName(name) {
    await this.searchNameInput.fill(name)
    const suggestion = this.page
      .locator('.oxd-autocomplete-dropdown .oxd-autocomplete-option')
      .first()
    await suggestion.waitFor({ timeout: 5000 }).catch(() => {})
    if (await suggestion.isVisible().catch(() => false)) {
      await suggestion.click()
    }
    await this.searchButton.click()
    await this.waitForPageLoad()
  }

  async searchById(employeeId) {
    await this.searchEmployeeIdInput.clear()
    await this.searchEmployeeIdInput.fill(String(employeeId))
    await this.searchButton.click()
    await this.page
      .locator('.oxd-table-body .oxd-table-row, span.oxd-text--span')
      .first()
      .waitFor({ timeout: 10000 })
  }

  _getRowByExactId(employeeId) {
    return this.tableRows.filter({
      has: this.page.locator('.oxd-table-cell', {
        hasText: new RegExp(`^\\s*${String(employeeId)}\\s*$`)
      })
    })
  }

  async getFirstRowText() {
    await this.tableRows.first().waitFor({ timeout: 5000 })
    // Читаем текст только из ячеек с данными, пропуская checkbox и кнопки действий
    const cells = this.tableRows.first().locator('.oxd-table-cell')
    const texts = []
    const count = await cells.count()
    for (let i = 1; i < count - 1; i++) {
      texts.push(await cells.nth(i).textContent())
    }
    return texts.join(' ')
  }

  async getRowTextByExactId(employeeId) {
    const row = this._getRowByExactId(employeeId)
    await row.first().waitFor({ timeout: 5000 })
    const cells = row.first().locator('.oxd-table-cell')
    const texts = []
    const count = await cells.count()
    for (let i = 1; i < count - 1; i++) {
      texts.push(await cells.nth(i).textContent())
    }
    return texts.join(' ')
  }

  async getRowCount() {
    return this.tableRows.count()
  }

  async deleteFirstFoundEmployee(employeeId) {
    const row = employeeId
      ? this._getRowByExactId(employeeId).first()
      : this.tableRows.first()
    const deleteBtn = row.locator('button').last()
    await deleteBtn.click()
    await this.confirmDeleteButton.waitFor()
    await this.confirmDeleteButton.click()
    await this.page.locator('.oxd-toast--success').waitFor({ timeout: 5000 })
  }

  async clickEditFirstFoundEmployee(employeeId) {
    const row = employeeId
      ? this._getRowByExactId(employeeId).first()
      : this.tableRows.first()
    const editBtn = row.locator('button').first()
    await editBtn.click()
    await this.page
      .getByRole('heading', { name: 'Personal Details' })
      .waitFor({ timeout: 15000 })
  }

  async editLastName(newLastName) {
    const lastNameInput = this.page.locator('input[name="lastName"]')
    await lastNameInput.fill(newLastName)
    await this.page.getByRole('button', { name: 'Save' }).first().click()
    await this.page.locator('.oxd-toast--success').waitFor({ timeout: 5000 })
  }
}
