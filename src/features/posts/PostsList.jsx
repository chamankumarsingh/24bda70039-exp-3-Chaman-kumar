import { useSelector } from 'react-redux';
import { selectFilteredPosts } from './postsSlice';
import PostCard from './PostCard';

/**
 * PostsList — reads filtered posts from Redux store and renders them.
 * Automatically re-renders when the store changes.
 */
export default function PostsList({ status }) {
  const posts = useSelector(selectFilteredPosts);

  if (status === 'loading') {
    return (
      <div className="loading-state">
        <div className="spinner" />
        <p>Loading posts from API...</p>
        <p className="loading-sub">Fetching data via async thunk...</p>
      </div>
    );
  }

  if (status === 'failed') {
    return (
      <div className="error-state">
        <div style={{ fontSize: '3rem' }}>⚠️</div>
        <p>Failed to load posts</p>
      </div>
    );
  }

  if (posts.length === 0) {
    return (
      <div className="empty-state">
        <div style={{ fontSize: '3rem' }}>📭</div>
        <p>No posts found</p>
        <p className="loading-sub">Try adjusting your filter or create a new post.</p>
      </div>
    );
  }

  return (
    <div className="posts-grid">
      {posts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </div>
  );
}
