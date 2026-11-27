export const selectAllDepartments = (state) => state.departments.items;
export const selectDepartmentsLoading = (state) => state.departments.loading;
export const selectDepartmentById = (deptId) => (state) =>
  state.departments.items.find((dept) => dept.id === deptId) || null;
