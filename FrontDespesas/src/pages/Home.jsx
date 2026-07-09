import { useAuth } from '../context/AuthContext'

export default function Home() {
  const { user } = useAuth()

  return (
    <div className="page">
      <header className="page-header">
        <span className="eyebrow">Início</span>
        <h1>Bem-vindo{user ? `, ${user.email}` : ''}</h1>
        <p className="page-sub">Use o menu ao lado para acessar o dashboard e as categorias.</p>
      </header>

      <div className="card-grid">
        <div className="card">
          <h3>Dashboard</h3>
          <p>Acompanhe os indicadores principais vindos do seu backend.</p>
        </div>
        <div className="card">
          <h3>Categorias</h3>
          <p>Crie, edite e organize as categorias do seu sistema.</p>
        </div>
        <div className="card">
          <h3>Integração</h3>
          <p>Configure a URL do backend no arquivo .env (VITE_API_URL).</p>
        </div>
      </div>
    </div>
  )
}
