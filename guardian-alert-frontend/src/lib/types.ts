export interface MissingPerson {
  id: number;
  name: string;
  age: number;
  photoUrl: string;
  status: "MISSING" | "SAFE";
  policePhone: string;
}

export interface LoginCredentials {
  username: string;
  password: string;
}

export interface EmergencyAlert {
  latitude: number;
  longitude: number;
}

export interface AuthState {
  isAuthenticated: boolean;
  token: string | null;
}
