export interface LoginPayload {
  email: string;
  password?: string;
}

export interface AuthResponse {
  token: string;
  user: {
    id: number;
    email: string;
    name: string;
  };
}

export const authService = {
  login: async (payload: LoginPayload): Promise<AuthResponse> => {
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 1500));

    if (payload.password === 'wrongpassword') {
      throw new Error('Invalid credentials');
    }

    const token = `mock-jwt-token-${Math.random().toString(36).substring(7)}`;

    // Save token to localStorage simulating actual behavior
    localStorage.setItem('token', token);

    return {
      token,
      user: {
        id: 1,
        email: payload.email,
        name: 'Admin User',
      },
    };
  },

  logout: () => {
    localStorage.removeItem('token');
  },

  isAuthenticated: (): boolean => {
    return !!localStorage.getItem('token');
  },
};
