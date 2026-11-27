import api from './api';
import { mockUsers } from '../data/mockUsers';
import { ROLES } from '../utils/constants';
import { generateId } from '../utils/helpers';

const authService = {
  async login(credentials) {
    // Replace with `api.post('/auth/login', credentials)` when backend is connected
    const matched =
      mockUsers.find((user) => user.email.toLowerCase() === credentials.email?.toLowerCase()) ||
      mockUsers[0];
    return {
      user: matched,
      token: `mock-jwt-${matched.id}`,
    };
  },

  async register(payload) {
    // Replace with `api.post('/auth/register', payload)` when backend is connected
    const newUser = {
      id: generateId('usr'),
      name: payload.name,
      email: payload.email,
      role: payload.role || ROLES.CITIZEN,
      ward: payload.ward || 'Ward 01',
      phone: payload.phone || '',
      avatar: '',
      status: 'active',
      createdAt: new Date().toISOString(),
    };
    return {
      user: newUser,
      token: `mock-jwt-${newUser.id}`,
    };
  },

  async getCurrentUser() {
    return api.get('/auth/me');
  },
};

export default authService;
