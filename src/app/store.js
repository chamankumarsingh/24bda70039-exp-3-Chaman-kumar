import { configureStore } from '@reduxjs/toolkit';
import postsReducer from '../features/posts/postsSlice';
import platformsReducer from '../features/platforms/platformsSlice';

/**
 * Central Redux Store
 * ─────────────────────────────────────────────────────────────────────────────
 * configureStore automatically:
 *  - Sets up Redux DevTools Extension support
 *  - Adds redux-thunk middleware for async actions
 *  - Enables Immer for immutable state updates in reducers
 * ─────────────────────────────────────────────────────────────────────────────
 */
const store = configureStore({
  reducer: {
    posts: postsReducer,
    platforms: platformsReducer,
  },
  devTools: import.meta.env.DEV, // only enable DevTools in development
});

export default store;
