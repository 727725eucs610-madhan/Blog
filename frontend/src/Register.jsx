import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import api from './api'

export default function Register() {
  const [form, setForm] = useState({ username: '', email: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleSubmit = async e => {
    e.preventDefault()
    setLoading(true)
    try {
      await api.post('/auth/register', form)
      navigate('/login')
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed')
      setLoading(false)
    }
  }

  return (
    <div className="auth-box">
      <div className="auth-header">
        <h2>Create account</h2>
        <p>Join BlogSpace and start writing today</p>
      </div>
      {error && <div className="error">⚠️ {error}</div>}
      <form onSubmit={handleSubmit}>
        <label>Username</label>
        <input placeholder="johndoe" required value={form.username} onChange={e => setForm({ ...form, username: e.target.value })} />
        <label>Email address</label>
        <input placeholder="you@example.com" type="email" required value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
        <label>Password</label>
        <input placeholder="••••••••" type="password" required value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} />
        <button className="btn-primary" disabled={loading}>{loading ? 'Creating account...' : 'Create Account'}</button>
      </form>
      <div className="auth-footer">
        Already have an account? <Link to="/login">Sign in</Link>
      </div>
    </div>
  )
}
