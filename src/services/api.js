import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  timeout: 30000,
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('accessToken');
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && error.response?.data?.code === 'TOKEN_EXPIRED' && !originalRequest._retry) {
      originalRequest._retry = true;
      try {
        const refreshToken = localStorage.getItem('refreshToken');
        const { data } = await axios.post(`${api.defaults.baseURL}/auth/refresh-token`, { refreshToken });
        localStorage.setItem('accessToken', data.accessToken);
        api.defaults.headers.common['Authorization'] = `Bearer ${data.accessToken}`;
        originalRequest.headers['Authorization'] = `Bearer ${data.accessToken}`;
        return api(originalRequest);
      } catch {
        localStorage.removeItem('accessToken');
        localStorage.removeItem('refreshToken');
        window.location.href = '/login';
        return Promise.reject(error);
      }
    }
    return Promise.reject(error);
  }
);

export const childrenApi = {
  getAll: (params) => api.get('/children', { params }),
  getById: (id) => api.get(`/children/${id}`),
  create: (data) => api.post('/children', data),
  update: (id, data) => api.put(`/children/${id}`, data),
  delete: (id) => api.delete(`/children/${id}`),
  getQR: (id) => api.get(`/children/${id}/qr`),
  getDevelopment: (id) => api.get(`/children/${id}/development`),
  updateDevelopment: (id, data) => api.put(`/children/${id}/development`, data),
};

export const attendanceApi = {
  mark: (data) => api.post('/attendance/mark', data),
  get: (params) => api.get('/attendance', { params }),
  getDaily: (date) => api.get(`/attendance/daily/${date}`),
  getForChild: (childId, params) => api.get(`/attendance/child/${childId}`, { params }),
};

export const feesApi = {
  getInvoices: (params) => api.get('/fees/invoices', { params }),
  createInvoice: (data) => api.post('/fees/invoices', data),
  recordPayment: (id, data) => api.post(`/fees/invoices/${id}/payment`, data),
  getStructure: (params) => api.get('/fees/structure', { params }),
  getStats: (params) => api.get('/fees/stats', { params }),
};

export const reportApi = {
  getAll: (params) => api.get('/reports', { params }),
  getById: (id) => api.get(`/reports/${id}`),
  generateWeekly: (data) => api.post('/reports/generate/weekly', data),
  update: (id, data) => api.put(`/reports/${id}`, data),
  publish: (id) => api.post(`/reports/${id}/publish`),
  acknowledge: (id, data) => api.post(`/reports/${id}/acknowledge`, data),
};

export const dashboardApi = {
  getAdminStats: (params) => api.get('/dashboard/admin-stats', { params }),
  getAttendanceTrend: (params) => api.get('/dashboard/attendance-trend', { params }),
  getEnrollmentByGrade: (params) => api.get('/dashboard/enrollment-by-grade', { params }),
  getRevenueTrend: (params) => api.get('/dashboard/revenue-trend', { params }),
  getBranchStats: () => api.get('/dashboard/branch-stats'),
  getParentDashboard: () => api.get('/dashboard/parent'),
};

export const activitiesApi = {
  getAll: (params) => api.get('/activities', { params }),
  create: (data) => api.post('/activities', data),
  update: (id, data) => api.put(`/activities/${id}`, data),
};

export default api;
