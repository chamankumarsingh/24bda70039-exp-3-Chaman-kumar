import { useDispatch } from 'react-redux';
import { toggleLike, setSelectedPost, deletePost } from './postsSlice';
import PlatformBadge from '../platforms/PlatformBadge';

function timeAgo(iso) {
  const secs = Math.floor((Date.now() - new Date(iso)) / 1000);
  if (secs < 60) return 'just now';
  if (secs < 3600) return `${Math.floor(secs / 60)}m ago`;
  if (secs < 86400) return `${Math.floor(secs / 3600)}h ago`;
  return `${Math.floor(secs / 86400)}d ago`;
}

/**
 * PostCard — displays a single post.
 * Dispatches actions directly without needing to pass callbacks as props.
 */
export default function PostCard({ post }) {
  const dispatch = useDispatch();

  const handleDelete = () => {
    if (window.confirm(`Delete "${post.title}"?`)) {
      dispatch(deletePost(post.id));
    }
  };

  return (
    <div className={`post-card ${post.status === 'draft' ? 'draft' : ''}`}>
      {/* Header */}
      <div className="post-card-header">
        <div className="post-card-meta">
          <PlatformBadge platformId={post.platformId} size="sm" />
          {post.status === 'draft' && (
            <span className="draft-badge">Draft</span>
          )}
        </div>
        <span className="post-card-time">{timeAgo(post.createdAt)}</span>
      </div>

      {/* Title */}
      <h3 className="post-card-title">{post.title}</h3>

      {/* Content */}
      <p className="post-card-content">{post.content}</p>

      {/* Tags */}
      <div className="post-card-tags">
        {post.tags.map((tag) => (
          <span key={tag} className="tag">#{tag}</span>
        ))}
      </div>

      {/* Footer */}
      <div className="post-card-footer">
        <button
          className={`like-btn ${post.liked ? 'liked' : ''}`}
          onClick={() => dispatch(toggleLike(post.id))}
          title="Toggle like"
        >
          <span className="like-icon">♥</span>
          <span>{post.likes}</span>
        </button>

        <div className="post-card-actions">
          <button
            className="btn btn-ghost btn-sm"
            onClick={() => dispatch(setSelectedPost(post.id))}
            title="Edit post"
          >
            ✏️ Edit
          </button>
          <button
            className="btn btn-danger btn-sm"
            onClick={handleDelete}
            title="Delete post"
          >
            🗑 Delete
          </button>
        </div>
      </div>
    </div>
  );
}
