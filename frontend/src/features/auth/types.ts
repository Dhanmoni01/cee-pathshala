export type UserRole = 'STUDENT' | 'ADMIN';

export type LoginRequest = {
  phone: string;
  password: string;
};

export type LoggedInUser = {
  id: string;
  name: string;
  phone: string;
  email?: string | null;
  role: UserRole;
  batchId?: string | null;
  batchName?: string | null;
};

export type LoginResponse = {
  token: string;
  tokenType: string;
  expiresInSeconds: number;
  user: LoggedInUser;
};

export type AuthState = {
    token: string | null;
    user: LoggedInUser | null;
    isAuthenticated: boolean;
    isLoading: boolean;
    error: string | null;
}