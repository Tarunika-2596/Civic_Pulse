export const selectAllUsers = (state) => state.users.items;
export const selectUsersLoading = (state) => state.users.loading;
export const selectUsersByRole = (role) => (state) =>
  state.users.items.filter((user) => user.role === role);
