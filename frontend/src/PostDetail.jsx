import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import api from './api'
import { useAuth } from './AuthContext'

export default function PostDetail() {
  const { id } = useParams()
  const [post, setPost] = useState(null)
  const [comments, setComments] = useState([])
  const [newComment, setNewComment] = useState('')
  const [loading, setLoading] = useState(false)
  const { user } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    api.get(`/posts/${id}`).then(r => setPost(r.data))
    api.get(`/comments/${id}`).then(r => setComments(r.data))
  }, [id])

  const submitComment = async e => {
    e.preventDefault()
    if (!newComment.trim()) return
    setLoading(true)
    const { data } = await api.post(`/comments/${id}`, { content: newComment })
    setComments([...comments, data])
    setNewComment('')
    setLoading(false)
  }

  const deleteComment = async (cid) => {
    await api.delete(`/comments/${cid}`)
    setComments(comments.filter(c => c._id !== cid))
  }

  const deletePost = async () => {
    if (!window.confirm('Delete this post?')) return
    await api.delete(`/posts/${id}`)
    navigate('/')
  }

  if (!post) return <div className="loading">Loading post...</div>

  return (
    <div className="container">
      <div className="post-full">
        <h1>{post.title}</h1>
        <div className="meta" style={{ marginBottom: '1.5rem' }}>
          <span className="author">✦ {post.user?.username}</span>
          <span className="date">{new Date(post.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
        </div>
        <div className="content">{post.content}</div>
        {user?.id === post.user?._id && (
          <div className="actions" style={{ marginTop: '2rem' }}>
            <button className="btn-edit" onClick={() => navigate(`/edit/${post._id}`)}>✏️ Edit Post</button>
            <button className="btn-danger" onClick={deletePost}>🗑️ Delete Post</button>
          </div>
        )}
      </div>

      <div className="comments-section">
        <h3>💬 {comments.length} Comment{comments.length !== 1 ? 's' : ''}</h3>

        {comments.length === 0 && (
          <div style={{ textAlign: 'center', padding: '2rem', color: '#475569' }}>
            No comments yet. Be the first to comment!
          </div>
        )}

        {comments.map(c => (
          <div className="comment" key={c._id}>
            <div className="comment-header">
              <span className="comment-author">✦ {c.user?.username}</span>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                <span className="comment-date">{new Date(c.createdAt).toLocaleDateString()}</span>
                {user?.id === c.user?._id && (
                  <button className="btn-danger" style={{ padding: '0.2rem 0.6rem', fontSize: '0.75rem' }} onClick={() => deleteComment(c._id)}>Delete</button>
                )}
              </div>
            </div>
            <p>{c.content}</p>
          </div>
        ))}

        {user ? (
          <div className="comment-form">
            <form onSubmit={submitComment}>
              <textarea
                placeholder="Share your thoughts..."
                value={newComment}
                onChange={e => setNewComment(e.target.value)}
              />
              <button className="btn-comment" disabled={loading}>{loading ? 'Posting...' : '💬 Post Comment'}</button>
            </form>
          </div>
        ) : (
          <div className="login-prompt">
            <a href="/login">Sign in</a> to join the conversation
          </div>
        )}
      </div>
    </div>
  )
}
