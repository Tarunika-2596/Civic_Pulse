export const selectAllIssues = (state) => state.issues.items;
export const selectIssueFilters = (state) => state.issues.filters;
export const selectSelectedIssue = (state) => state.issues.selectedIssue;
export const selectIssuesLoading = (state) => state.issues.loading;
export const selectIssuesError = (state) => state.issues.error;

export const selectIssueById = (issueId) => (state) =>
  state.issues.items.find((issue) => issue.id === issueId) || null;

export const selectFilteredIssues = (state) => {
  const { items, filters } = state.issues;
  return items.filter((issue) => {
    const matchesSearch =
      !filters.search ||
      issue.title.toLowerCase().includes(filters.search.toLowerCase()) ||
      issue.description.toLowerCase().includes(filters.search.toLowerCase()) ||
      issue.location?.address?.toLowerCase().includes(filters.search.toLowerCase());
    const matchesStatus = filters.status === 'all' || issue.status === filters.status;
    const matchesSeverity = filters.severity === 'all' || issue.severity === filters.severity;
    const matchesCategory = filters.category === 'all' || issue.category === filters.category;
    return matchesSearch && matchesStatus && matchesSeverity && matchesCategory;
  });
};
