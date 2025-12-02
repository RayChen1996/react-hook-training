import { memo } from 'react'
import type { Post } from './types'

type PostItemProps = {
  post: Post
}

function PostItemComponent({ post }: PostItemProps) {
  return (
    <li className="post-card">
      <div className="post-card__meta">Post #{post.id}</div>
      <h3>{post.title}</h3>
      <p className="muted">{post.body}</p>
    </li>
  )
}

export const PostItem = memo(PostItemComponent)
