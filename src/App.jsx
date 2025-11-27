import React, { useState, useEffect } from 'react'
import PostList from './components/PostList'
import PostDetails from './components/PostDetails'

export default function App() {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [selectedPost, setSelectedPost] = useState(null)

  useEffect(() => {
    setLoading(true)
    fetch('/src/posts.json')
      .then((res) => {
        if (!res.ok) throw new Error('Network response was not ok')
        return res.json()
      })
      .then((data) => {
        setPosts(data)
        setError(null)
      })
      .catch((err) => {
        setError(err.message || 'Failed to fetch posts')
      })
      .finally(() => setLoading(false))
  }, [])

  return (
    <div className="container">
      <header className="header">
        <h1>Simple Blog</h1>
        <p className="subtitle">A tiny React blog front-end using hooks</p>
      </header>

      <main>
        {loading && <div className="status">Loading posts...</div>}
        {error && <div className="status error">Error: {error}</div>}

        {!loading && !error && !selectedPost && (
          <PostList posts={posts} onSelect={setSelectedPost} />
        )}

        {selectedPost && (
          <PostDetails post={selectedPost} onBack={() => setSelectedPost(null)} />
        )}
      </main>

      <footer className="footer">Made with ❤️ — Simple Blog Front-End</footer>
    </div>
  )
}
