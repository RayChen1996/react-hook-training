import { memo, use } from 'react'
import { PostItem } from './Item'
import type { Post } from './types'

type PostsListProps = {
  postsPromise: Promise<Post[]>
}

function PostsListComponent({ postsPromise }: PostsListProps) {
  const posts = use(postsPromise)

  return (
    <section className="panel">
      <header className="panel__header">
        <div>
          <p className="eyebrow">Suspense data demo</p>
          <h2>Posts from json-server</h2>
          <p className="muted">
            These posts are loaded with React 19&apos;s <code>use()</code> hook. The promise
            is created outside the render tree and read inside this component to suspend
            until the response resolves.
          </p>
        </div>
      </header>

      <ul className="post-list">
        {posts.map((post) => (
          <PostItem key={post.id} post={post} />
        ))}
      </ul>
    </section>
  )
}

export const PostsList = memo(PostsListComponent)
