import api from './api';
import { mockUsers } from '../data/mockUsers';

const userService = {
  async fetchUsers() {
    // Replace with `api.get('/users')` when backend is connected
    return [...mockUsers];
  },

  async updateUser(id, payload) {
    return api.patch(`/users/${id}`, payload);
  },

  async deleteUser(id) {
    return api.delete(`/users/${id}`);
  },
};

export default userService;
