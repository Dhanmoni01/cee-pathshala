import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';

import { storageKeys } from '../../../storage/storageKeys';
import { storageService } from '../../../storage/storageService';
import { AuthState, LoggedInUser, LoginRequest, LoginResponse } from '../types';
import { authService } from '../authService';

const initialState: AuthState = {
  token: null,
  user: null,
  isAuthenticated: false,
  isLoading: false,
  error: null,
};

export const loginUser = createAsyncThunk<
  LoginResponse,
  LoginRequest,
  { rejectValue: string }
>('auth/loginUser', async (payload, { rejectWithValue }) => {
  try {
    const response = await authService.login(payload);

    await storageService.setItem(storageKeys.AUTH_TOKEN, response.token);
    await storageService.setItem(
      storageKeys.AUTH_USER,
      JSON.stringify(response.user),
    );

    return response;
  } catch (error: any) {
    const errorMessage =
      error?.response?.data?.message || 'Unable to login. Please try again.';

    return rejectWithValue(errorMessage);
  }
});

export const restoreAuthSession = createAsyncThunk<
  {
    token: string;
    user: LoggedInUser;
  } | null,
  void,
  { rejectValue: string }
>('auth/restoreAuthSession', async (_, { rejectWithValue }) => {
  try {
    const token = await storageService.getItem(storageKeys.AUTH_TOKEN);
    const userString = await storageService.getItem(storageKeys.AUTH_USER);

    if (!token || !userString) {
      return null;
    }

    return {
      token,
      user: JSON.parse(userString),
    };
  } catch {
    return rejectWithValue('Failed to restore session');
  }
});

export const logoutUser = createAsyncThunk('auth/logoutUser', async () => {
  await storageService.removeItems([
    storageKeys.AUTH_TOKEN,
    storageKeys.AUTH_USER,
  ]);

  return true;
});

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    clearAuthError: state => {
      state.error = null;
    },

    setCredentials: (
      state,
      action: PayloadAction<{
        token: string;
        user: LoggedInUser;
      }>,
    ) => {
      state.token = action.payload.token;
      state.user = action.payload.user;
      state.isAuthenticated = true;
      state.error = null;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(loginUser.pending, state => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.token = action.payload.token;
        state.user = action.payload.user;
        state.isAuthenticated = true;
        state.error = null;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.isLoading = false;
        state.token = null;
        state.user = null;
        state.isAuthenticated = false;
        state.error = action.payload || 'Login failed';
      })
      .addCase(restoreAuthSession.pending, state => {
        state.isLoading = true;
      })
      .addCase(restoreAuthSession.fulfilled, (state, action) => {
        state.isLoading = false;

        if (action.payload) {
          state.token = action.payload.token;
          state.user = action.payload.user;
          state.isAuthenticated = true;
        }
      })
      .addCase(restoreAuthSession.rejected, state => {
        state.isLoading = false;
        state.token = null;
        state.user = null;
        state.isAuthenticated = false;
      })
      .addCase(logoutUser.fulfilled, state => {
        state.token = null;
        state.user = null;
        state.isAuthenticated = false;
        state.error = null;
        state.isLoading = false;
      });
  },
});

export const { clearAuthError, setCredentials } = authSlice.actions;

export default authSlice.reducer;