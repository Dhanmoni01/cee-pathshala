import { RootState } from '../../../store/rootReducer';

export const selectAuth = (state: RootState) => state.auth;

export const selectAuthToken = (state: RootState) => state.auth.token;

export const selectLoggedInUser = (state: RootState) => state.auth.user;

export const selectIsAuthenticated = (state: RootState) =>
  state.auth.isAuthenticated;

export const selectAuthLoading = (state: RootState) => state.auth.isLoading;

export const selectAuthError = (state: RootState) => state.auth.error;