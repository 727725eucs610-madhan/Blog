const Post = require('../models/Post')

exports.getAllPosts = async (req, res) => {
  try {
    const posts = await Post.find().populate('user', 'username').sort({ createdAt: -1 })
    res.json(posts)
  } catch {
    res.status(500).json({ message: 'Server error' })
  }
}

exports.getPost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id).populate('user', 'username')
    if (!post) return res.status(404).json({ message: 'Post not found' })
    res.json(post)
  } catch {
    res.status(500).json({ message: 'Server error' })
  }
}

exports.createPost = async (req, res) => {
  try {
    const post = await Post.create({ title: req.body.title, content: req.body.content, user: req.user.id })
    await post.populate('user', 'username')
    res.status(201).json(post)
  } catch {
    res.status(500).json({ message: 'Server error' })
  }
}

exports.updatePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id)
    if (!post) return res.status(404).json({ message: 'Post not found' })
    if (post.user.toString() !== req.user.id) return res.status(403).json({ message: 'Unauthorized' })

    post.title = req.body.title
    post.content = req.body.content
    await post.save()
    res.json(post)
  } catch {
    res.status(500).json({ message: 'Server error' })
  }
}

exports.deletePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id)
    if (!post) return res.status(404).json({ message: 'Post not found' })
    if (post.user.toString() !== req.user.id) return res.status(403).json({ message: 'Unauthorized' })

    await post.deleteOne()
    res.json({ message: 'Post deleted' })
  } catch {
    res.status(500).json({ message: 'Server error' })
  }
}
