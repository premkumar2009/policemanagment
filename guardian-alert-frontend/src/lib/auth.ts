import { AuthState } from "./types";

const TOKEN_KEY = "auth_token";

export const getAuthState = (): AuthState => {
  const token = localStorage.getItem(TOKEN_KEY);
  return {
    isAuthenticated: !!token,
    token,
  };
};

export const setAuthToken = (token: string): void => {
  localStorage.setItem(TOKEN_KEY, token);
};

export const clearAuthToken = (): void => {
  localStorage.removeItem(TOKEN_KEY);
};

export const isAuthenticated = (): boolean => {
  return !!localStorage.getItem(TOKEN_KEY);
};
