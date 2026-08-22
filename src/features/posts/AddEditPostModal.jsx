import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  addPost,
  updatePost,
  clearSelection,
  selectSelectedPost,
} from './postsSlice';
import { selectAllPlatforms } from '../platforms/platformsSlice';

const EMPTY_FORM = {
  title: '',
  content: '',
  platformId: 'linkedin',
  author: 'Chaman Kumar',
  status: 'published',
  tags: '',
};

/**
 * AddEditPostModal — modal form for creating and editing posts.
 * Uses useSelector to read selected post from store (no prop needed).
 * Dispatches addPost or updatePost thunks on submit.
 */
export default function AddEditPostModal({ isOpen, onClose }) {
  const dispatch = useDispatch();
  const selectedPost = useSelector(selectSelectedPost);
  const platforms = useSelector(selectAllPlatforms);
  const [form, setForm] = useState(EMPTY_FORM);
  const [submitting, setSubmitting] = useState(false);

  // Populate form when editing an existing post
  useEffect(() => {
    if (selectedPost) {
      setForm({
        title: selectedPost.title,
        content: selectedPost.content,
        platformId: selectedPost.platformId,
        author: selectedPost.author,
        status: selectedPost.status,
        tags: selectedPost.tags.join(', '),
      });
    } else {
      setForm(EMPTY_FORM);
    }
  }, [selectedPost]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.content.trim()) return;

    setSubmitting(true);
    const payload = {
      ...form,
      tags: form.tags.split(',').map((t) => t.trim()).filter(Boolean),
      likes: selectedPost?.likes ?? 0,
    };

    if (selectedPost) {
      await dispatch(updatePost({ ...selectedPost, ...payload }));
    } else {
      await dispatch(addPost(payload));
    }

    setSubmitting(false);
    dispatch(clearSelection());
    onClose();
  };

  const handleClose = () => {
    dispatch(clearSelection());
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={handleClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{selectedPost ? '✏️ Edit Post' : '✨ New Post'}</h2>
          <button className="modal-close" onClick={handleClose}>✕</button>
        </div>

        <form onSubmit={handleSubmit} className="modal-form">
          {/* Title */}
          <div className="form-group">
            <label>Title *</label>
            <input
              type="text"
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="Enter post title..."
              required
            />
          </div>

          {/* Content */}
          <div className="form-group">
            <label>Content *</label>
            <textarea
              name="content"
              value={form.content}
              onChange={handleChange}
              placeholder="Write your post content..."
              rows={4}
              required
            />
          </div>

          {/* Platform & Status Row */}
          <div className="form-row">
            <div className="form-group">
              <label>Platform</label>
              <select name="platformId" value={form.platformId} onChange={handleChange}>
                {platforms.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.icon} {p.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label>Status</label>
              <select name="status" value={form.status} onChange={handleChange}>
                <option value="published">Published</option>
                <option value="draft">Draft</option>
              </select>
            </div>
          </div>

          {/* Author */}
          <div className="form-group">
            <label>Author</label>
            <input
              type="text"
              name="author"
              value={form.author}
              onChange={handleChange}
              placeholder="Author name"
            />
          </div>

          {/* Tags */}
          <div className="form-group">
            <label>Tags <span style={{ opacity: 0.5 }}>(comma-separated)</span></label>
            <input
              type="text"
              name="tags"
              value={form.tags}
              onChange={handleChange}
              placeholder="React, Redux, Frontend"
            />
          </div>

          {/* Actions */}
          <div className="modal-actions">
            <button type="button" className="btn btn-ghost" onClick={handleClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={submitting}>
              {submitting
                ? '⏳ Saving...'
                : selectedPost
                ? '💾 Update Post'
                : '🚀 Publish Post'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
