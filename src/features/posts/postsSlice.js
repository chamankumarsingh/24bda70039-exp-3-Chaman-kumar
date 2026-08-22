import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { api } from '../../mock/api';

// ─── Async Thunks ──────────────────────────────────────────────────────────────

/** Fetch all posts from mock API (simulated network call) */
export const fetchPosts = createAsyncThunk('posts/fetchAll', async () => {
  return await api.fetchPosts();
});

/** Create a new post via mock API */
export const addPost = createAsyncThunk('posts/add', async (postData) => {
  return await api.createPost(postData);
});

/** Update an existing post via mock API */
export const updatePost = createAsyncThunk('posts/update', async (postData) => {
  return await api.updatePost(postData);
});

/** Delete a post by id via mock API */
export const deletePost = createAsyncThunk('posts/delete', async (id) => {
  return await api.deletePost(id);
});

// ─── Normalized State Structure ────────────────────────────────────────────────
// Storing posts as { ids: string[], entities: Record<id, Post> }
// This is the "normalized" pattern — O(1) lookups by id, no data duplication

const initialState = {
  ids: [],                // ordered array of post IDs
  entities: {},           // dictionary: id -> post object
  status: 'idle',         // 'idle' | 'loading' | 'succeeded' | 'failed'
  error: null,
  selectedId: null,       // currently selected/editing post
  filter: 'all',          // platform filter: 'all' | platformId
  searchQuery: '',        // free-text search
};

// ─── Slice ─────────────────────────────────────────────────────────────────────

const postsSlice = createSlice({
  name: 'posts',
  initialState,
  reducers: {
    /** Set which post is being edited */
    setSelectedPost(state, action) {
      state.selectedId = action.payload;
    },
    /** Clear selection */
    clearSelection(state) {
      state.selectedId = null;
    },
    /** Set platform filter */
    setFilter(state, action) {
      state.filter = action.payload;
    },
    /** Set search query */
    setSearchQuery(state, action) {
      state.searchQuery = action.payload;
    },
    /** Toggle like on a post (optimistic update — no API call needed) */
    toggleLike(state, action) {
      const post = state.entities[action.payload];
      if (post) {
        post.liked = !post.liked;
        post.likes += post.liked ? 1 : -1;
      }
    },
  },
  extraReducers: (builder) => {
    // ── fetchPosts lifecycle ──────────────────────────────────────────────
    builder
      .addCase(fetchPosts.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchPosts.fulfilled, (state, action) => {
        state.status = 'succeeded';
        // Normalize the array into { ids, entities }
        state.ids = action.payload.map((p) => p.id);
        state.entities = action.payload.reduce((acc, post) => {
          acc[post.id] = { ...post, liked: false };
          return acc;
        }, {});
      })
      .addCase(fetchPosts.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      })

      // ── addPost lifecycle ─────────────────────────────────────────────────
      .addCase(addPost.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(addPost.fulfilled, (state, action) => {
        state.status = 'succeeded';
        const post = { ...action.payload, liked: false };
        state.ids.unshift(post.id);         // add to front of list
        state.entities[post.id] = post;
      })
      .addCase(addPost.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      })

      // ── updatePost lifecycle ──────────────────────────────────────────────
      .addCase(updatePost.fulfilled, (state, action) => {
        state.status = 'succeeded';
        const updated = action.payload;
        state.entities[updated.id] = { ...state.entities[updated.id], ...updated };
      })

      // ── deletePost lifecycle ──────────────────────────────────────────────
      .addCase(deletePost.fulfilled, (state, action) => {
        const id = action.payload;
        delete state.entities[id];
        state.ids = state.ids.filter((i) => i !== id);
        if (state.selectedId === id) state.selectedId = null;
      });
  },
});

// ─── Actions ───────────────────────────────────────────────────────────────────
export const { setSelectedPost, clearSelection, setFilter, setSearchQuery, toggleLike } =
  postsSlice.actions;

// ─── Selectors ─────────────────────────────────────────────────────────────────
/** Select all posts as an ordered array */
export const selectAllPosts = (state) =>
  state.posts.ids.map((id) => state.posts.entities[id]);

/** Select posts filtered by platform and search query */
export const selectFilteredPosts = (state) => {
  const { ids, entities, filter, searchQuery } = state.posts;
  return ids
    .map((id) => entities[id])
    .filter((post) => {
      const matchesPlatform = filter === 'all' || post.platformId === filter;
      const matchesSearch =
        !searchQuery ||
        post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchesPlatform && matchesSearch;
    });
};

/** Select the currently editing post */
export const selectSelectedPost = (state) =>
  state.posts.selectedId ? state.posts.entities[state.posts.selectedId] : null;

/** Select posts count */
export const selectPostsStats = (state) => ({
  total: state.posts.ids.length,
  published: Object.values(state.posts.entities).filter((p) => p.status === 'published').length,
  draft: Object.values(state.posts.entities).filter((p) => p.status === 'draft').length,
  totalLikes: Object.values(state.posts.entities).reduce((s, p) => s + p.likes, 0),
});

export default postsSlice.reducer;
