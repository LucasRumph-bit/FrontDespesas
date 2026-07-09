const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000'

function getToken() {
  return localStorage.getItem('token')
}

async function request(path, { method = 'GET', body, auth = true } = {}) {
  const headers = { 'Content-Type': 'application/json' }
  if (auth) {
    const token = getToken()
    if (token) headers['Authorization'] = `Bearer ${token}`
  }

  const res = await fetch(`${BASE_URL}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  })

  if (res.status === 204) return null

  let data = null
  try {
    data = await res.json()
  } catch (_) {
    // resposta sem corpo JSON
  }

  if (!res.ok) {
    const message = data?.error || data?.erro || `Erro ${res.status}`
    throw new Error(message)
  }

  return data
}

export const api = {
  register: (email, password, name) =>
    request('/register', { method: 'POST', body: { email, password, name }, auth: false }),

  login: (email, password) =>
    request('/login', { method: 'POST', body: { email, password }, auth: false }),

  getExpenses: () => request('/expenses'),
  getExpenseById: (id) => request(`/expenses/${id}`),
  createExpense: ({ categoriaId, title, amount, date, description }) =>
    request('/expenses', { method: 'POST', body: { categoriaId, title, amount, date, description } }),
  updateExpense: (id, { title, amount, date, description }) =>
    request(`/expenses/${id}`, { method: 'PUT', body: { title, amount, date, description } }),
  deleteExpense: (id) => request(`/expenses/${id}`, { method: 'DELETE' }),
  getExpensesSummaryTotal: () => request('/expenses/summary/total'),


  getCategorias: () => request('/categoria'),
  getCategoriaById: (id) => request(`/categoria/${id}`),
  createCategoria: ({ title, description }) =>
    request('/categoria', { method: 'POST', body: { title, description } }),
  updateCategoria: (id, { title, description }) =>
    request(`/categoria/${id}`, { method: 'PUT', body: { title, description } }),
  deleteCategoria: (id) => request(`/categoria/${id}`, { method: 'DELETE' }),
}
