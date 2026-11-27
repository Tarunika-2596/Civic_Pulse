import api from './api';
import { mockDepartments } from '../data/mockDepartments';

const departmentService = {
  async fetchDepartments() {
    // Replace with `api.get('/departments')` when backend is connected
    return [...mockDepartments];
  },

  async createDepartment(payload) {
    return api.post('/departments', payload);
  },

  async updateDepartment(id, payload) {
    return api.patch(`/departments/${id}`, payload);
  },
};

export default departmentService;
