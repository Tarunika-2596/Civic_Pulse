import api from './api';
import { mockIssues } from '../data/mockIssues';

const issueService = {
  async fetchIssues() {
    // Replace with `api.get('/issues')` when backend is connected
    return [...mockIssues];
  },

  async fetchIssueById(id) {
    const found = mockIssues.find((issue) => issue.id === id);
    if (!found) {
      throw new Error(`Issue ${id} not found`);
    }
    return found;
  },

  async createIssue(payload) {
    return api.post('/issues', payload);
  },

  async updateIssueStatus(id, status) {
    return api.patch(`/issues/${id}/status`, { status });
  },
};

export default issueService;
