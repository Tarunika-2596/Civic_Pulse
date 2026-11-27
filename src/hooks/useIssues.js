import { useCallback } from 'react';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import {
  selectAllIssues,
  selectFilteredIssues,
  selectIssueFilters,
  selectIssuesLoading,
} from '../features/issues/issueSelectors';
import {
  addIssue,
  resetIssueFilters,
  setIssueFilters,
  updateIssueStatus,
  upvoteIssue,
} from '../features/issues/issuesSlice';

export const useIssues = () => {
  const dispatch = useAppDispatch();
  const issues = useAppSelector(selectAllIssues);
  const filteredIssues = useAppSelector(selectFilteredIssues);
  const filters = useAppSelector(selectIssueFilters);
  const loading = useAppSelector(selectIssuesLoading);

  const createIssue = useCallback((payload) => dispatch(addIssue(payload)), [dispatch]);
  const changeStatus = useCallback((payload) => dispatch(updateIssueStatus(payload)), [dispatch]);
  const supportIssue = useCallback((id) => dispatch(upvoteIssue(id)), [dispatch]);
  const updateFilters = useCallback((payload) => dispatch(setIssueFilters(payload)), [dispatch]);
  const clearFilters = useCallback(() => dispatch(resetIssueFilters()), [dispatch]);

  return {
    issues,
    filteredIssues,
    filters,
    loading,
    createIssue,
    changeStatus,
    supportIssue,
    updateFilters,
    clearFilters,
  };
};

export default useIssues;
