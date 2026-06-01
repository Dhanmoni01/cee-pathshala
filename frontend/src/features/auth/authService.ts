// import { apiClient } from '../../network/apiClient';
// import { endpoints } from '../../network/endpoints';
// import { storageKeys } from '../../storage/storageKeys';
// import { storageService } from '../../storage/storageService';
// import { LoginRequest, LoginResponse } from './types';

// export const authService = {
//   async login(payload: LoginRequest): Promise<LoginResponse> {
//     const response = await apiClient.post<LoginResponse>(
//       endpoints.auth.login,
//       payload,
//     );

//     const loginData = response.data;

//     await storageService.setItem(storageKeys.AUTH_TOKEN, loginData.token);
//     await storageService.setItem(
//       storageKeys.AUTH_USER,
//       JSON.stringify(loginData.user),
//     );

//     return loginData;
//   },

//   async logout(): Promise<void> {
//     await storageService.removeItem(storageKeys.AUTH_TOKEN);
//     await storageService.removeItem(storageKeys.AUTH_USER);
//   },

//   async getStoredUser() {
//     const user = await storageService.getItem(storageKeys.AUTH_USER);
//     return user ? JSON.parse(user) : null;
//   },
// };



import { apiClient } from '../../network/apiClient';
import { endpoints } from '../../network/endpoints';
import { LoginRequest, LoginResponse } from './types';

export const authService = {
  async login(payload: LoginRequest): Promise<LoginResponse> {
    const response = await apiClient.post<LoginResponse>(
      endpoints.auth.login,
      payload,
    );

    return response.data;
  },
};