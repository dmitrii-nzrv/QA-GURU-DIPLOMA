export class ApiChallengesService {
  constructor(request) {
    this.request = request
    this.challengerToken = null
  }

  async createChallenger() {
    const response = await this.request.post('/challenger')
    this.challengerToken = response.headers()['x-challenger']
    return this.challengerToken
  }

  _headers() {
    return { 'X-CHALLENGER': this.challengerToken }
  }

  async getTodos() {
    return this.request.get('/todos', {
      headers: this._headers()
    })
  }

  async getTodoById(id) {
    return this.request.get(`/todos/${id}`, {
      headers: this._headers()
    })
  }

  async createTodo(payload) {
    return this.request.post('/todos', {
      headers: this._headers(),
      data: payload
    })
  }

  async updateTodo(id, payload) {
    return this.request.put(`/todos/${id}`, {
      headers: this._headers(),
      data: payload
    })
  }

  async deleteTodo(id) {
    return this.request.delete(`/todos/${id}`, {
      headers: this._headers()
    })
  }

  async getChallenges() {
    return this.request.get('/challenges', {
      headers: this._headers()
    })
  }
}
