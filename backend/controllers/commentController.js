const Comment = require('../models/Comment')

exports.getComments = async (req, res) => {
  try {
    const comments = await Comment.find({ post: req.params.postId }).populate('user', 'username').sort({ createdAt: 1 })
    res.json(comments)
  } catch {
    res.status(500).json({ message: 'Server error' })
  }
}

exports.addComment = async (req, res) => {
  try {
    const comment = await Comment.create({ content: req.body.content, user: req.user.id, post: req.params.postId })
    await comment.populate('user', 'username')
    res.status(201).json(comment)
  } catch {
    res.status(500).json({ message: 'Server error' })
  }
}

exports.deleteComment = async (req, res) => {
  try {
    const comment = await Comment.findById(req.params.id)
    if (!comment) return res.status(404).json({ message: 'Comment not found' })
    if (comment.user.toString() !== req.user.id) return res.status(403).json({ message: 'Unauthorized' })

    await comment.deleteOne()
    res.json({ message: 'Comment deleted' })
  } catch {
    res.status(500).json({ message: 'Server error' })
  }
}
