import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:5000/api', // Node backend URL
});

export const loginUser = async (employeeCode, password) => {
  return API.post('/auth/login', { employeeCode, password });
};
