import React from 'react'
import PostItem from './PostItem'

export default function PostList({ posts, onSelect }) {
  return (
    <div className="post-list">
      {posts.length === 0 && <div className="status">No posts found.</div>}
      {posts.map((post) => (
        <PostItem key={post.id} post={post} onSelect={onSelect} />
      ))}
    </div>
  )
}
