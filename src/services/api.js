import axios from 'axios'

const apiClient = axios.create({
  baseURL: 'http://localhost:5213/api',
  withCredentials: 'true',
  headers: {
    'Content-Type': 'application/json',
  },
});

export default {
  login(credentials) {
    return apiClient.post('/User/login', credentials);
  },
  register(credentials) {
    return apiClient.post('/User/register', credentials);
  },
  logout() {
    return apiClient.post('/User/logout', credentials);
  },
  uploadPdf(file) {
    const formData = new FormData();
    formData.append('file', file);

    return apiClient.post('/Quiz/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  },
};
