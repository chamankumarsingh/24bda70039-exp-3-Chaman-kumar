// Mock API — simulates async data fetching with realistic delay

const PLATFORMS = [
  { id: 'twitter',   name: 'Twitter / X',   color: '#1DA1F2', icon: '𝕏' },
  { id: 'instagram', name: 'Instagram',      color: '#E1306C', icon: '📸' },
  { id: 'linkedin',  name: 'LinkedIn',       color: '#0077B5', icon: '💼' },
  { id: 'facebook',  name: 'Facebook',       color: '#1877F2', icon: '👥' },
  { id: 'youtube',   name: 'YouTube',        color: '#FF0000', icon: '▶' },
];

const INITIAL_POSTS = [
  {
    id: '1',
    title: 'Mastering Redux Toolkit',
    content: 'Redux Toolkit simplifies state management with createSlice, createAsyncThunk, and the configureStore API — reducing boilerplate significantly.',
    platformId: 'linkedin',
    author: 'Chaman Kumar',
    likes: 142,
    status: 'published',
    createdAt: new Date(Date.now() - 86400000 * 3).toISOString(),
    tags: ['Redux', 'React', 'Frontend'],
  },
  {
    id: '2',
    title: 'Why Normalized State Matters',
    content: 'Storing data in a normalized format avoids redundancy and makes updates O(1) instead of O(n). Think of it like a relational database in your frontend.',
    platformId: 'twitter',
    author: 'Chaman Kumar',
    likes: 89,
    status: 'published',
    createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
    tags: ['StateManagement', 'Performance'],
  },
  {
    id: '3',
    title: 'Async Thunks & API Integration',
    content: 'createAsyncThunk generates pending/fulfilled/rejected lifecycle actions automatically. Handle loading, success, and error states elegantly with extraReducers.',
    platformId: 'youtube',
    author: 'Chaman Kumar',
    likes: 214,
    status: 'published',
    createdAt: new Date(Date.now() - 86400000).toISOString(),
    tags: ['AsyncThunk', 'API'],
  },
  {
    id: '4',
    title: 'React-Redux Hooks Deep Dive',
    content: 'useSelector and useDispatch replace the older connect() HOC. They give functional components direct access to the Redux store with optimal re-rendering.',
    platformId: 'instagram',
    author: 'Chaman Kumar',
    likes: 67,
    status: 'draft',
    createdAt: new Date(Date.now() - 3600000 * 5).toISOString(),
    tags: ['React', 'Hooks'],
  },
  {
    id: '5',
    title: 'Component Decoupling via Redux',
    content: 'By moving shared state to a centralized store, sibling components can communicate without prop drilling — resulting in cleaner, more maintainable code.',
    platformId: 'facebook',
    author: 'Chaman Kumar',
    likes: 53,
    status: 'published',
    createdAt: new Date(Date.now() - 3600000 * 2).toISOString(),
    tags: ['Architecture', 'Redux'],
  },
];

/** Simulates a network round-trip with configurable latency */
const delay = (ms = 800) => new Promise(resolve => setTimeout(resolve, ms));

export const api = {
  async fetchPlatforms() {
    await delay(400);
    return PLATFORMS;
  },

  async fetchPosts() {
    await delay(900);
    return INITIAL_POSTS;
  },

  async createPost(post) {
    await delay(500);
    return {
      ...post,
      id: String(Date.now()),
      likes: 0,
      createdAt: new Date().toISOString(),
    };
  },

  async updatePost(post) {
    await delay(400);
    return post;
  },

  async deletePost(id) {
    await delay(300);
    return id;
  },
};
