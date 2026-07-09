import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Navbar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate('/login')
  }

  return (
    <aside className="sidebar">
      <div className="sidebar-brand">Painel</div>
      <nav className="sidebar-nav">
        <NavLink to="/" end className={({ isActive }) => isActive ? 'active' : ''}>Início</NavLink>
        <NavLink to="/dashboard" className={({ isActive }) => isActive ? 'active' : ''}>Dashboard</NavLink>
        <NavLink to="/categorias" className={({ isActive }) => isActive ? 'active' : ''}>Categorias</NavLink>
      </nav>
      <div className="sidebar-footer">
        {user && <span className="sidebar-user">{user.email}</span>}
        <button className="btn-ghost" onClick={handleLogout}>Sair</button>
      </div>
    </aside>
  )
}
