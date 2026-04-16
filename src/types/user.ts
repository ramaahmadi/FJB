export interface User {
  id: string;
  name: string;
  phone: string;
  password: string;
  role: "user" | "admin";
  createdAt: Date;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  login: (phone: string, password: string) => boolean;
  register: (name: string, phone: string, password: string) => boolean;
  logout: () => void;
}
