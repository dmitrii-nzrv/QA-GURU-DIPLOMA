import { apiTest as test, expect } from '../fixtures/index.js'
import { TODO } from '../data/testData.js'

test.describe('API Challenges', () => {
  test('GET /todos — получение списка задач', async ({ api }) => {
    const response = await api.getTodos()

    expect(response.status()).toBe(200)
    const body = await response.json()
    expect(body).toHaveProperty('todos')
    expect(Array.isArray(body.todos)).toBeTruthy()
  })

  test('POST /todos — создание новой задачи', async ({ api }) => {
    const response = await api.createTodo(TODO)

    expect(response.status()).toBe(201)
    const body = await response.json()
    expect(body.title).toBe(TODO.title)
    expect(body.doneStatus).toBe(TODO.doneStatus)
  })

  test('PUT /todos/:id — обновление задачи', async ({ api }) => {
    const createResponse = await api.createTodo(TODO)
    const created = await createResponse.json()

    const updatedPayload = {
      title: 'Обновлённая задача',
      doneStatus: true,
      description: created.description || ''
    }

    const updateResponse = await api.updateTodo(created.id, updatedPayload)

    expect(updateResponse.status()).toBe(200)
    const updated = await updateResponse.json()
    expect(updated.title).toBe(updatedPayload.title)
    expect(updated.doneStatus).toBe(true)
  })

  test('DELETE /todos/:id — удаление задачи', async ({ api }) => {
    const createResponse = await api.createTodo(TODO)
    const created = await createResponse.json()

    const deleteResponse = await api.deleteTodo(created.id)

    expect(deleteResponse.status()).toBe(200)

    const getResponse = await api.getTodoById(created.id)
    expect(getResponse.status()).toBe(404)
  })

  test('GET /challenges — получение списка челленджей', async ({ api }) => {
    const response = await api.getChallenges()

    expect(response.status()).toBe(200)
    const body = await response.json()
    expect(body).toHaveProperty('challenges')
    expect(body.challenges.length).toBeGreaterThan(0)
  })
})
