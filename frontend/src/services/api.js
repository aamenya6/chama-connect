import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

export const register = (data) => axios.post(`${API_URL}/users/register`, data);
export const login = (data) => axios.post(`${API_URL}/users/login`, data);
export const createChama = (data, token) => axios.post(`${API_URL}/chamas`, data, { headers: { Authorization: `Bearer ${token}` }});
export const getChamas = (token) => axios.get(`${API_URL}/chamas`, { headers: { Authorization: `Bearer ${token}` }});
