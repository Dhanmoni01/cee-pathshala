import axios from 'axios';

import { API_CONFIG } from '../config/apiConfig';
import { store } from '../store/store';
import { storageKeys } from '../storage/storageKeys';
import { storageService } from '../storage/storageService';

export const apiClient = axios.create({
  baseURL: API_CONFIG.BASE_URL,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
});

apiClient.interceptors.request.use(
  async config => {
    let token = store.getState().auth.token;

    if (!token) {
      token = await storageService.getItem(storageKeys.AUTH_TOKEN);
    }

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  error => Promise.reject(error),
);

apiClient.interceptors.response.use(
  response => response,
  error => Promise.reject(error),
);