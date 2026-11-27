import { createSlice } from '@reduxjs/toolkit';
import { mockIssues } from '../../data/mockIssues';
import { ISSUE_STATUSES } from '../../utils/constants';
import { generateId } from '../../utils/helpers';

const initialState = {
  items: mockIssues,
  selectedIssue: null,
  filters: {
    search: '',
    status: 'all',
    severity: 'all',
    category: 'all',
  },
  loading: false,
  error: null,
};

const issuesSlice = createSlice({
  name: 'issues',
  initialState,
  reducers: {
    setIssues(state, action) {
      state.items = action.payload;
    },
    setSelectedIssue(state, action) {
      state.selectedIssue = action.payload;
    },
    addIssue(state, action) {
      const now = new Date().toISOString();
      const newIssue = {
        id: generateId('CP').toUpperCase(),
        status: ISSUE_STATUSES.PENDING,
        upvotes: 1,
        comments: [],
        images: [],
        timeline: [
          {
            status: ISSUE_STATUSES.PENDING,
            note: 'Issue submitted by citizen.',
            timestamp: now,
          },
        ],
        createdAt: now,
        updatedAt: now,
        ...action.payload,
      };
      state.items.unshift(newIssue);
    },
    updateIssueStatus(state, action) {
      const { id, status, note } = action.payload;
      const issue = state.items.find((item) => item.id === id);
      if (issue) {
        const now = new Date().toISOString();
        issue.status = status;
        issue.updatedAt = now;
        issue.timeline.push({
          status,
          note: note || `Status updated to ${status}`,
          timestamp: now,
        });
      }
    },
    upvoteIssue(state, action) {
      const issue = state.items.find((item) => item.id === action.payload);
      if (issue) {
        issue.upvotes += 1;
      }
    },
    addIssueComment(state, action) {
      const { issueId, comment } = action.payload;
      const issue = state.items.find((item) => item.id === issueId);
      if (issue) {
        issue.comments.push({
          id: generateId('cmt'),
          createdAt: new Date().toISOString(),
          ...comment,
        });
      }
    },
    setIssueFilters(state, action) {
      state.filters = { ...state.filters, ...action.payload };
    },
    resetIssueFilters(state) {
      state.filters = initialState.filters;
    },
    setIssuesLoading(state, action) {
      state.loading = action.payload;
    },
    setIssuesError(state, action) {
      state.error = action.payload;
    },
  },
});

export const {
  setIssues,
  setSelectedIssue,
  addIssue,
  updateIssueStatus,
  upvoteIssue,
  addIssueComment,
  setIssueFilters,
  resetIssueFilters,
  setIssuesLoading,
  setIssuesError,
} = issuesSlice.actions;

export default issuesSlice.reducer;
