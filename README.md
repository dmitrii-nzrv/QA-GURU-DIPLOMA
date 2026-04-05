<h1 align="center">Дипломный проект по автоматизации тестирования <a href="https://opensource-demo.orangehrmlive.com">OrangeHRM</a> и <a href="https://apichallenges.eviltester.com">API Challenges</a> с использованием Playwright</h1>

## Содержание

- <a href="#tools">Инструменты</a>
- <a href="#arch">Архитектура</a>
- <a href="#cases">Тест-кейсы</a>
- <a href="#autotests">Запуск автотестов</a>
- <a href="#allure">Allure-отчёты</a>
- <a href="#ci">CI/CD</a>

---

<a id="tools"></a>

## Инструменты

<p>
  <img src="https://github.com/devicons/devicon/blob/master/icons/javascript/javascript-original.svg" title="JavaScript" alt="JavaScript" width="40" height="40"/>
  <img src="https://github.com/devicons/devicon/blob/master/icons/nodejs/nodejs-original.svg" title="Node.js" alt="Node.js" width="40" height="40"/>
  <img src="https://github.com/devicons/devicon/blob/master/icons/playwright/playwright-original.svg" title="Playwright" alt="Playwright" width="40" height="40"/>
  <img src="https://github.com/devicons/devicon/blob/master/icons/git/git-original.svg" title="Git" alt="Git" width="40" height="40"/>
  <img src="https://github.com/devicons/devicon/blob/master/icons/githubactions/githubactions-original.svg" title="GitHub Actions" alt="GitHub Actions" width="40" height="40"/>
  <img src="https://github.com/allure-framework/allure2/blob/main/.idea/icon.png" title="Allure Report" alt="Allure Report" width="40" height="40"/>
</p>

Тесты разработаны на языке `JavaScript` с использованием фреймворка `Playwright Test`. При проектировании тестов применены паттерны **Page Object Model** и **Facade**.

---

<a id="arch"></a>

## Архитектура

```
pages/          — Page Object Model (наследуют BasePage)
facades/        — Фасады поверх POM (тесты работают только через фасады)
fixtures/       — Playwright fixtures (DI для тестов)
services/       — Сервисный слой для API (аналог POM для REST)
data/           — Централизованные тестовые данные
tests/          — Спецификации (3 файла, 13 тестов)
```

---

<a id="cases"></a>

## Тест-кейсы

### UI-тесты — OrangeHRM Demo

**Авторизация:**

- Успешный вход с корректными данными
- Ошибка при вводе неверного пароля
- Ошибка валидации при пустых логине и пароле
- Успешный выход из системы

**Управление сотрудниками:**

- Добавление нового сотрудника
- Поиск сотрудника по Employee ID
- Редактирование данных сотрудника
- Удаление сотрудника

### API-тесты — API Challenges

- GET /todos — получение списка задач
- POST /todos — создание новой задачи
- PUT /todos/:id — обновление задачи
- DELETE /todos/:id — удаление задачи
- GET /challenges — получение списка челленджей

---

<a id="autotests"></a>

## Запуск автотестов

```bash
npm test                  # Все тесты
npm run test:hrm          # Только UI-тесты (OrangeHRM)
npm run test:api          # Только API-тесты
npm run test:auth         # Только тесты авторизации
npm run test:employees    # Только тесты сотрудников
npm run test:ui           # Playwright UI mode (отладка)
```

---

<a id="allure"></a>

## Allure-отчёты

После прогона тестов результаты сохраняются в папку `allure-results/`.

```bash
npm run allure:generate   # Сгенерировать HTML-отчёт
npm run allure:open       # Открыть отчёт в браузере
npm run allure:serve      # Сгенерировать и сразу открыть
```

### Пример Allure-отчёта

![Allure Report](screenshots/mainAllure.png)
![Allure Report](screenshots/fullAllure.png)

---

<a id="ci"></a>

## CI/CD

В процессе.
# QA-GURU-DIPLOMA
