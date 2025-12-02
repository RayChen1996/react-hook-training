import { Component, Suspense, useMemo, useState } from 'react'
import { PostsList } from './components/posts/List'
import type { Post } from './components/posts/types'
import './App.css'

type PostsErrorBoundaryProps = {
  children: React.ReactNode
  onRetry: () => void
}

type PostsErrorBoundaryState = {
  error: Error | null
}

async function fetchPosts() {
  const response = await fetch('https://json-server-vercel-w33n.vercel.app/posts')

  if (!response.ok) {
    throw new Error('Unable to fetch posts from the API')
  }

  const posts: Post[] = await response.json()
  return posts
}

class PostsErrorBoundary extends Component<
  PostsErrorBoundaryProps,
  PostsErrorBoundaryState
> {
  state: PostsErrorBoundaryState = {
    error: null
  }

  static getDerivedStateFromError(error: Error): PostsErrorBoundaryState {
    return { error }
  }

  componentDidCatch(error: Error) {
    console.error('Failed to load posts', error)
  }

  handleRetry = () => {
    this.setState({ error: null })
    this.props.onRetry()
  }

  render() {
    if (this.state.error) {
      return (
        <div className="status-card status-card--error">
          <div>
            <p className="eyebrow">Request failed</p>
            <p className="muted">{this.state.error.message}</p>
          </div>
          <button type="button" onClick={this.handleRetry}>
            Retry
          </button>
        </div>
      )
    }

    return this.props.children
  }
}

function PostsSection() {
  const [requestVersion, setRequestVersion] = useState(0)
  const postsPromise = useMemo(() => fetchPosts(), [requestVersion])

  return (
    <PostsErrorBoundary onRetry={() => setRequestVersion((version) => version + 1)}>
      <Suspense
        fallback={
          <div className="status-card">
            <p className="eyebrow">Loading posts…</p>
            <p className="muted">Waiting for the API response to resolve.</p>
          </div>
        }
      >
        <PostsList postsPromise={postsPromise} />
      </Suspense>
    </PostsErrorBoundary>
  )
}

function App() {
  return (
    <main className="app-shell">
      <header className="hero">
        <p className="eyebrow">React 19 hooks</p>
        <h1>Practicing the new use() hook</h1>
        <p className="muted">
          The <code>use()</code> hook unwraps promises directly in a component. When the
          promise is pending, React will suspend rendering and show the nearest
          <code>Suspense</code> fallback. When it rejects, the closest error boundary handles
          the error.
        </p>
      </header>

      <PostsSection />
    </main>
  )
}

export default App
