import React from 'react'

function excerpt(text, length = 140) {
  if (!text) return ''
  return text.length > length ? text.slice(0, length).trim() + '…' : text
}

export default function PostItem({ post, onSelect }) {
  return (
    <article className="card" onClick={() => onSelect(post)}>
      <div className="card-body">
        <h2 className="card-title">{post.title}</h2>
        <p className="card-desc">{excerpt(post.content, 160)}</p>
        <div className="card-actions">
          <button
            className="btn"
            onClick={(e) => {
              e.stopPropagation()
              onSelect(post)
            }}
          >
            Read More
          </button>
        </div>
      </div>
    </article>
  )
}
