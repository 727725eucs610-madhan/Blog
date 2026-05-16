import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import api from './api'
import { useAuth } from './AuthContext'

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async e => {
    e.preventDefault()
    setLoading(true)
    try {
      const { data } = await api.post('/auth/login', form)
      login(data.user, data.token)
      navigate('/')
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed')
      setLoading(false)
    }
  }

  return (
    <div className="auth-box">
      <div className="auth-header">
        <h2>Welcome back</h2>
        <p>Sign in to your account to continue</p>
      </div>
      {error && <div className="error">⚠️ {error}</div>}
      <form onSubmit={handleSubmit}>
        <label>Email address</label>
        <input placeholder="you@example.com" type="email" required value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
        <label>Password</label>
        <input placeholder="••••••••" type="password" required value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} />
        <button className="btn-primary" disabled={loading}>{loading ? 'Signing in...' : 'Sign In'}</button>
      </form>
      <div className="auth-footer">
        Don't have an account? <Link to="/register">Create one</Link>
      </div>
    </div>
  )
}
