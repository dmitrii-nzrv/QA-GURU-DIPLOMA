import { LoginPage } from '../pages/index.js'
import { DashboardPage } from '../pages/index.js'
import { EmployeeListPage } from '../pages/index.js'
import { AddEmployeePage } from '../pages/index.js'

export class HrmFacade {
  constructor(page) {
    this.page = page
    this.loginPage = new LoginPage(page)
    this.dashboardPage = new DashboardPage(page)
    this.employeeListPage = new EmployeeListPage(page)
    this.addEmployeePage = new AddEmployeePage(page)
  }

  async loginAs(username, password) {
    await this.loginPage.navigate()
    await this.loginPage.login(username, password)
    await this.dashboardPage.dashboardHeading.waitFor({ timeout: 15000 })
    return this.dashboardPage
  }

  async addEmployee(firstName, lastName) {
    await this.employeeListPage.navigate()
    await this.employeeListPage.clickAddEmployee()
    await this.addEmployeePage.fillAndSave(firstName, lastName)
  }

  async findEmployee(name) {
    await this.employeeListPage.navigate()
    await this.employeeListPage.searchByName(name)
    return this.employeeListPage.getFirstRowText()
  }

  async editEmployee(employeeId, { lastName }) {
    await this.employeeListPage.navigate()
    await this.employeeListPage.searchById(employeeId)
    await this.employeeListPage.clickEditFirstFoundEmployee(employeeId)
    await this.employeeListPage.editLastName(lastName)
  }

  async deleteEmployee(name) {
    await this.employeeListPage.navigate()
    await this.employeeListPage.searchByName(name)
    await this.employeeListPage.deleteFirstFoundEmployee()
  }

  async logout() {
    await this.dashboardPage.logout()
  }
}
