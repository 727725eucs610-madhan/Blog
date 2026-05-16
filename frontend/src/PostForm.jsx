import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import api from './api'

export default function PostForm() {
  const { id } = useParams()
  const [form, setForm] = useState({ title: '', content: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()
  const isEdit = Boolean(id)

  useEffect(() => {
    if (isEdit) api.get(`/posts/${id}`).then(r => setForm({ title: r.data.title, content: r.data.content }))
  }, [id, isEdit])

  const handleSubmit = async e => {
    e.preventDefault()
    setLoading(true)
    try {
      if (isEdit) await api.put(`/posts/${id}`, form)
      else await api.post('/posts', form)
      navigate('/')
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save post')
      setLoading(false)
    }
  }

  return (
    <div className="container" style={{ maxWidth: '700px' }}>
      <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '20px', padding: '2.5rem' }}>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 800, color: '#f1f5f9', marginBottom: '0.4rem' }}>
          {isEdit ? '✏️ Edit Post' : '✏️ Write a Story'}
        </h1>
        <p style={{ color: '#64748b', marginBottom: '2rem', fontSize: '0.9rem' }}>
          {isEdit ? 'Update your post below' : 'Share your ideas with the world'}
        </p>

        {error && <div className="error">⚠️ {error}</div>}

        <form onSubmit={handleSubmit}>
          <label style={{ display: 'block', color: '#94a3b8', fontSize: '0.85rem', fontWeight: 500, marginBottom: '0.4rem' }}>Post Title</label>
          <input
            placeholder="Give your story a great title..."
            required
            value={form.title}
            onChange={e => setForm({ ...form, title: e.target.value })}
            style={{ fontSize: '1.1rem' }}
          />
          <label style={{ display: 'block', color: '#94a3b8', fontSize: '0.85rem', fontWeight: 500, marginBottom: '0.4rem' }}>Content</label>
          <textarea
            placeholder="Tell your story..."
            required
            value={form.content}
            onChange={e => setForm({ ...form, content: e.target.value })}
            style={{ minHeight: '280px', fontSize: '0.95rem', lineHeight: '1.7' }}
          />
          <div style={{ display: 'flex', gap: '1rem' }}>
            <button className="btn-primary" disabled={loading} style={{ flex: 1 }}>
              {loading ? 'Saving...' : isEdit ? '✅ Update Post' : '🚀 Publish Post'}
            </button>
            <button type="button" onClick={() => navigate('/')}
              style={{ padding: '0.8rem 1.5rem', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '10px', color: '#94a3b8', cursor: 'pointer', fontWeight: 600 }}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
