import { useEffect, useState } from 'react'
import { api } from '../services/api'

export default function Category() {
  const [categorias, setCategorias] = useState([])
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [submitting, setSubmitting] = useState(false)

  function loadCategorias() {
    setLoading(true)
    api.getCategorias()
      .then(setCategorias)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    loadCategorias()
  }, [])

  async function handleCreate(e) {
    e.preventDefault()
    if (!title.trim()) return
    setSubmitting(true)
    setError(null)
    try {
      await api.createCategoria({ title, description })
      setTitle('')
      setDescription('')
      loadCategorias()
    } catch (err) {
      setError(err.message)
    } finally {
      setSubmitting(false)
    }
  }

  async function handleDelete(id) {
    try {
      await api.deleteCategoria(id)
      loadCategorias()
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <div className="page">
      <header className="page-header">
        <span className="eyebrow">Categorias</span>
        <h1>Gerenciar categorias</h1>
        <p className="page-sub">CRUD ligado a GET/POST/PUT/DELETE /categoria no seu backend.</p>
      </header>

      <form className="inline-form" onSubmit={handleCreate}>
        <input
          type="text"
          placeholder="Título da categoria"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          type="text"
          placeholder="Descrição (opcional)"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <button type="submit" className="btn-primary" disabled={submitting}>
          {submitting ? 'Salvando...' : 'Adicionar'}
        </button>
      </form>

      {error && <div className="state-error">{error}</div>}
      {loading ? (
        <p className="state-msg">Carregando categorias...</p>
      ) : (
        <ul className="list">
          {categorias.length === 0 && <li className="list-empty">Nenhuma categoria cadastrada ainda.</li>}
          {categorias.map((cat) => (
            <li key={cat.id}>
              <div>
                <strong>{cat.title}</strong>
                {cat.description && <p className="list-desc">{cat.description}</p>}
              </div>
              <button className="btn-ghost" onClick={() => handleDelete(cat.id)}>Remover</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
