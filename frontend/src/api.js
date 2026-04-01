import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:8000/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

export const fetchTasks = () => API.get('/tasks/');
export const createTask = (data) => API.post('/tasks/', data);
export const updateTask = (id, data) => API.patch(`/tasks/${id}/`, data);
export const deleteTask = (id) => API.delete(`/tasks/${id}/`);
