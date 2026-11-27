import { createSlice } from '@reduxjs/toolkit';
import { mockUsers } from '../../data/mockUsers';
import { generateId } from '../../utils/helpers';

const initialState = {
  items: mockUsers,
  loading: false,
  error: null,
};

const usersSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {
    setUsers(state, action) {
      state.items = action.payload;
    },
    addUser(state, action) {
      state.items.push({
        id: generateId('usr'),
        status: 'active',
        createdAt: new Date().toISOString(),
        ...action.payload,
      });
    },
    updateUser(state, action) {
      const index = state.items.findIndex((user) => user.id === action.payload.id);
      if (index !== -1) {
        state.items[index] = { ...state.items[index], ...action.payload };
      }
    },
    removeUser(state, action) {
      state.items = state.items.filter((user) => user.id !== action.payload);
    },
    setUsersLoading(state, action) {
      state.loading = action.payload;
    },
  },
});

export const { setUsers, addUser, updateUser, removeUser, setUsersLoading } = usersSlice.actions;

export default usersSlice.reducer;
