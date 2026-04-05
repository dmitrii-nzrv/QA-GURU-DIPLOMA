import { hrmTest as test, expect } from '../fixtures/index.js'
import { CREDENTIALS } from '../data/testData.js'

test.describe('Авторизация', () => {
  test('Успешный вход с корректными данными', async ({ hrm }) => {
    await hrm.loginAs(CREDENTIALS.valid.username, CREDENTIALS.valid.password)

    await expect(hrm.dashboardPage.dashboardHeading).toBeVisible()
  })

  test('Ошибка при вводе неверного пароля', async ({ hrm }) => {
    await hrm.loginPage.navigate()
    await hrm.loginPage.login(
      CREDENTIALS.invalidPassword.username,
      CREDENTIALS.invalidPassword.password
    )

    await expect(hrm.loginPage.errorAlert).toBeVisible()
    const message = await hrm.loginPage.getErrorMessage()
    expect(message).toContain('Invalid credentials')
  })

  test('Ошибка валидации при пустых логине и пароле', async ({ hrm }) => {
    await hrm.loginPage.navigate()
    await hrm.loginPage.loginButton.click()

    await expect(hrm.loginPage.usernameRequiredError).toBeVisible()
    await expect(hrm.loginPage.passwordRequiredError).toBeVisible()
  })

  test('Успешный выход из системы', async ({ hrm }) => {
    await hrm.loginAs(CREDENTIALS.valid.username, CREDENTIALS.valid.password)

    await hrm.logout()

    await expect(hrm.loginPage.loginButton).toBeVisible()
  })
})
