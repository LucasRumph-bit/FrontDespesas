import { useEffect, useState } from 'react'
import { api } from '../services/api'

function formatCurrency(value) {
  return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value || 0)
}

export default function Dashboard() {
  const [expenses, setExpenses] = useState([])
  const [categorias, setCategorias] = useState([])
  const [total, setTotal] = useState(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const [form, setForm] = useState({ title: '', amount: '', categoriaId: '', date: '', description: '' })
  const [submitting, setSubmitting] = useState(false)

  function loadData() {
    setLoading(true)
    setError(null)
    Promise.all([api.getExpenses(), api.getExpensesSummaryTotal(), api.getCategorias()])
      .then(([expensesRes, totalRes, categoriasRes]) => {
        setExpenses(expensesRes || [])
        setTotal(totalRes?.total || 0)
        setCategorias(categoriasRes || [])
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    loadData()
  }, [])

  async function handleCreate(e) {
    e.preventDefault()
    if (!form.title.trim() || !form.amount || !form.categoriaId) return
    setSubmitting(true)
    setError(null)
    try {
      await api.createExpense({
        categoriaId: Number(form.categoriaId),
        title: form.title,
        amount: Number(form.amount),
        date: form.date || undefined,
        description: form.description,
      })
      setForm({ title: '', amount: '', categoriaId: '', date: '', description: '' })
      loadData()
    } catch (err) {
      setError(err.message)
    } finally {
      setSubmitting(false)
    }
  }

  async function handleDelete(id) {
    try {
      await api.deleteExpense(id)
      loadData()
    } catch (err) {
      setError(err.message)
    }
  }

  function categoriaTitle(categoriaId) {
    return categorias.find((c) => c.id === categoriaId)?.title || `#${categoriaId}`
  }

  return (
    <div className="page">
      <header className="page-header">
        <span className="eyebrow">Dashboard</span>
        <h1>Visão geral das despesas</h1>
        <p className="page-sub">Dados vindos de GET /expenses e GET /expenses/summary/total.</p>
      </header>

      {error && <div className="state-error">{error}</div>}

      <div className="card-grid" style={{ marginBottom: 24 }}>
        <div className="card">
          <h3>Total gasto</h3>
          <p className="stat">{formatCurrency(total)}</p>
        </div>
        <div className="card">
          <h3>Despesas registradas</h3>
          <p className="stat">{expenses.length}</p>
        </div>
        <div className="card">
          <h3>Categorias</h3>
          <p className="stat">{categorias.length}</p>
        </div>
      </div>

      <form className="dashboard-form" onSubmit={handleCreate}>
        <h3>Nova despesa</h3>
        <div className="form-row">
          <input
            type="text"
            placeholder="Título"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
          />
          <input
            type="number"
            step="0.01"
            placeholder="Valor"
            value={form.amount}
            onChange={(e) => setForm({ ...form, amount: e.target.value })}
          />
          <select
            value={form.categoriaId}
            onChange={(e) => setForm({ ...form, categoriaId: e.target.value })}
          >
            <option value="">Categoria</option>
            {categorias.map((c) => (
              <option key={c.id} value={c.id}>{c.title}</option>
            ))}
          </select>
          <input
            type="date"
            value={form.date}
            onChange={(e) => setForm({ ...form, date: e.target.value })}
          />
        </div>
        <div className="form-row">
          <input
            type="text"
            placeholder="Descrição (opcional)"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />
          <button type="submit" className="btn-primary" disabled={submitting}>
            {submitting ? 'Salvando...' : 'Adicionar despesa'}
          </button>
        </div>
        {categorias.length === 0 && !loading && (
          <p className="state-msg">Cadastre uma categoria antes de lançar despesas.</p>
        )}
      </form>

      {loading ? (
        <p className="state-msg">Carregando despesas...</p>
      ) : (
        <ul className="list">
          {expenses.length === 0 && <li className="list-empty">Nenhuma despesa registrada ainda.</li>}
          {expenses.map((exp) => (
            <li key={exp.id}>
              <div>
                <strong>{exp.title}</strong>
                <p className="list-desc">
                  {categoriaTitle(exp.categoriaId)}
                  {exp.date && ` · ${new Date(exp.date).toLocaleDateString('pt-BR')}`}
                  {exp.description && ` · ${exp.description}`}
                </p>
              </div>
              <div className="list-actions">
                <span className="amount">{formatCurrency(exp.amount)}</span>
                <button className="btn-ghost" onClick={() => handleDelete(exp.id)}>Remover</button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
