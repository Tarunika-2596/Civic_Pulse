import { createSlice } from '@reduxjs/toolkit';
import { mockDepartments } from '../../data/mockDepartments';
import { generateId } from '../../utils/helpers';

const initialState = {
  items: mockDepartments,
  loading: false,
  error: null,
};

const departmentsSlice = createSlice({
  name: 'departments',
  initialState,
  reducers: {
    setDepartments(state, action) {
      state.items = action.payload;
    },
    addDepartment(state, action) {
      state.items.push({
        id: generateId('dept'),
        activeIssues: 0,
        resolvedIssues: 0,
        status: 'active',
        ...action.payload,
      });
    },
    updateDepartment(state, action) {
      const index = state.items.findIndex((dept) => dept.id === action.payload.id);
      if (index !== -1) {
        state.items[index] = { ...state.items[index], ...action.payload };
      }
    },
    removeDepartment(state, action) {
      state.items = state.items.filter((dept) => dept.id !== action.payload);
    },
  },
});

export const { setDepartments, addDepartment, updateDepartment, removeDepartment } =
  departmentsSlice.actions;

export default departmentsSlice.reducer;
