import { hrmTest as test, expect } from '../fixtures/index.js'
import { CREDENTIALS, EMPLOYEE } from '../data/testData.js'

let createdEmployeeId = null

test.describe('Управление сотрудниками', () => {
  test.beforeEach(async ({ hrm }) => {
    await hrm.loginAs(CREDENTIALS.valid.username, CREDENTIALS.valid.password)
  })

  test('Добавление нового сотрудника', async ({ hrm }) => {
    await hrm.addEmployee(EMPLOYEE.firstName, EMPLOYEE.lastName)

    await expect(hrm.addEmployeePage.personalDetailsHeading).toBeVisible()

    createdEmployeeId = await hrm.addEmployeePage.getEmployeeId()
  })

  test('Поиск сотрудника по Employee ID', async ({ hrm }) => {
    await hrm.employeeListPage.navigate()
    await hrm.employeeListPage.searchById(createdEmployeeId)

    const resultText = await hrm.employeeListPage.getRowTextByExactId(
      createdEmployeeId
    )

    expect(resultText).toContain(EMPLOYEE.firstName)
  })

  test('Редактирование данных сотрудника', async ({ hrm }) => {
    await hrm.editEmployee(createdEmployeeId, {
      lastName: EMPLOYEE.editedLastName
    })

    await expect(
      hrm.page.locator('.oxd-toast--success')
    ).toBeVisible()
  })

  test('Удаление сотрудника', async ({ hrm }) => {
    await hrm.employeeListPage.navigate()
    await hrm.employeeListPage.searchById(createdEmployeeId)
    await hrm.employeeListPage.deleteFirstFoundEmployee(createdEmployeeId)

    await hrm.employeeListPage.navigate()
    await hrm.employeeListPage.searchById(createdEmployeeId)

    await expect(hrm.employeeListPage.noRecordsMessage).toBeVisible()
  })
})
