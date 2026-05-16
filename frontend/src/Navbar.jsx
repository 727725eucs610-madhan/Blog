import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from './AuthContext'

export default function Navbar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  return (
    <nav>
      <Link to="/" className="brand">✦ BlogSpace</Link>
      <div className="nav-links">
        {user ? (
          <>
            <Link to="/create" className="new-post-btn" style={{ padding: '0.45rem 1rem', fontSize: '0.85rem' }}>+ New Post</Link>
            <span className="nav-user">👤 {user.username}</span>
            <button className="btn-logout" onClick={() => { logout(); navigate('/login') }}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register" style={{ background: 'linear-gradient(135deg,#6366f1,#a855f7)', color: '#fff', padding: '0.5rem 1.2rem', borderRadius: '8px', fontWeight: 600 }}>Get Started</Link>
          </>
        )}
      </div>
    </nav>
  )
}
