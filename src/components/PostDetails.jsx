import React from 'react'

export default function PostDetails({ post, onBack }) {
  return (
    <div className="post-details">
      <button className="btn back" onClick={onBack}>
        ← Back
      </button>

      <article className="detail-card">
        <h2 className="detail-title">{post.title}</h2>
        <div className="detail-meta">By {post.author} • {post.date}</div>
        <div className="detail-content">{post.content}</div>
      </article>
    </div>
  )
}
