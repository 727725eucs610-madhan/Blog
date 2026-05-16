import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import api from './api'
import { useAuth } from './AuthContext'

export default function Home() {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const { user } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    api.get('/posts').then(r => { setPosts(r.data); setLoading(false) })
  }, [])

  const deletePost = async (id) => {
    if (!window.confirm('Delete this post?')) return
    await api.delete(`/posts/${id}`)
    setPosts(posts.filter(p => p._id !== id))
  }

  return (
    <>
      <div className="hero">
        <h1>Ideas Worth Sharing</h1>
        <p>Discover stories, thinking, and expertise from writers on any topic.</p>
        {user && <Link to="/create" className="new-post-btn">✏️ Write a Story</Link>}
      </div>

      <div className="container">
        <div className="section-header">
          <h1>Latest Posts</h1>
          <span className="badge">{posts.length} articles</span>
        </div>

        {loading && <div className="loading">Loading posts...</div>}

        {!loading && posts.length === 0 && (
          <div className="empty-state">
            <div className="icon">📝</div>
            <h3>No posts yet</h3>
            <p>Be the first to share your story!</p>
          </div>
        )}

        {posts.map(post => (
          <div className="card" key={post._id}>
            <h2><Link to={`/post/${post._id}`}>{post.title}</Link></h2>
            <p>{post.content.substring(0, 160)}{post.content.length > 160 ? '...' : ''}</p>
            <div className="meta">
              <span className="author">✦ {post.user?.username}</span>
              <span className="date">{new Date(post.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}</span>
            </div>
            {user?.id === post.user?._id && (
              <div className="actions">
                <button className="btn-edit" onClick={() => navigate(`/edit/${post._id}`)}>✏️ Edit</button>
                <button className="btn-danger" onClick={() => deletePost(post._id)}>🗑️ Delete</button>
              </div>
            )}
          </div>
        ))}
      </div>
    </>
  )
}
