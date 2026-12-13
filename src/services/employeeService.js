import axios from 'axios';

const api = axios.create({ baseURL: 'https://dummyjson.com', timeout: 15000 });

api.interceptors.response.use(
  (res) => res.data,
  (err) => {
    if (axios.isCancel(err)) return Promise.reject(err);
    const message = err.response?.data?.message || err.message || 'Something went wrong';
    return Promise.reject(new Error(message));
  }
);

// limit=0 returns every record, the default is only 30
export const getEmployees = (signal) => api.get('/users', { params: { limit: 0 }, signal });
export const createEmployee = (employee) => api.post('/users/add', employee);
