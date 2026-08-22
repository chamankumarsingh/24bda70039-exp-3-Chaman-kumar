import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { api } from '../../mock/api';

// ─── Async Thunk ───────────────────────────────────────────────────────────────
export const fetchPlatforms = createAsyncThunk('platforms/fetchAll', async () => {
  return await api.fetchPlatforms();
});

// ─── Initial State ─────────────────────────────────────────────────────────────
const initialState = {
  // Normalized structure: { ids, entities }
  ids: [],
  entities: {},
  status: 'idle',
  error: null,
};

// ─── Slice ─────────────────────────────────────────────────────────────────────
const platformsSlice = createSlice({
  name: 'platforms',
  initialState,
  reducers: {
    /** Add a custom platform */
    addPlatform(state, action) {
      const p = action.payload;
      if (!state.ids.includes(p.id)) {
        state.ids.push(p.id);
        state.entities[p.id] = p;
      }
    },
    /** Remove a custom platform */
    removePlatform(state, action) {
      const id = action.payload;
      delete state.entities[id];
      state.ids = state.ids.filter((i) => i !== id);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPlatforms.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchPlatforms.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.ids = action.payload.map((p) => p.id);
        state.entities = action.payload.reduce((acc, p) => {
          acc[p.id] = p;
          return acc;
        }, {});
      })
      .addCase(fetchPlatforms.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      });
  },
});

// ─── Actions ───────────────────────────────────────────────────────────────────
export const { addPlatform, removePlatform } = platformsSlice.actions;

// ─── Selectors ─────────────────────────────────────────────────────────────────
export const selectAllPlatforms = (state) =>
  state.platforms.ids.map((id) => state.platforms.entities[id]);

export const selectPlatformById = (id) => (state) =>
  state.platforms.entities[id];

export const selectPlatformStatus = (state) => state.platforms.status;

export default platformsSlice.reducer;
