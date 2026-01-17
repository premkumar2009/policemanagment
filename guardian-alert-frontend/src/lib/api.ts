import { LoginCredentials, MissingPerson, EmergencyAlert } from "./types";

const API_BASE = "/api";

// Helper to get auth header
const getAuthHeader = (): Record<string, string> => {
  const token = localStorage.getItem("auth_token");
  return token ? { Authorization: `Bearer ${token}` } : {};
};

// Auth API
export const authApi = {
  login: async (credentials: LoginCredentials): Promise<{ token: string }> => {
    // Mock implementation - replace with real API call
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (credentials.username === "officer" && credentials.password === "password123") {
          resolve({ token: "mock_jwt_token_123" });
        } else {
          reject(new Error("Invalid credentials"));
        }
      }, 800);
    });
  },
};

// Mock data for missing persons
let mockMissingPersons: MissingPerson[] = [
  {
    id: 1,
    name: "Sarah Johnson",
    age: 28,
    photoUrl: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400&h=400&fit=crop",
    status: "MISSING",
    policePhone: "+1-555-0123",
  },
  {
    id: 2,
    name: "Michael Chen",
    age: 45,
    photoUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
    status: "MISSING",
    policePhone: "+1-555-0124",
  },
  {
    id: 3,
    name: "Emily Davis",
    age: 16,
    photoUrl: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop",
    status: "SAFE",
    policePhone: "+1-555-0125",
  },
];

// Missing Person API
export const missingPersonApi = {
  // Get officer's missing persons (authenticated)
  getOfficerPersons: async (): Promise<MissingPerson[]> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve([...mockMissingPersons]);
      }, 500);
    });
  },

  // Get public missing persons (only MISSING status)
  getPublicPersons: async (): Promise<MissingPerson[]> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(mockMissingPersons.filter((p) => p.status === "MISSING"));
      }, 500);
    });
  },

  // Create missing person
  create: async (formData: FormData): Promise<MissingPerson> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const newPerson: MissingPerson = {
          id: Date.now(),
          name: formData.get("name") as string,
          age: parseInt(formData.get("age") as string),
          photoUrl: URL.createObjectURL(formData.get("photo") as File),
          status: "MISSING",
          policePhone: "+1-555-0100",
        };
        mockMissingPersons.push(newPerson);
        resolve(newPerson);
      }, 800);
    });
  },

  // Mark as safe
  markAsSafe: async (id: number): Promise<MissingPerson> => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const person = mockMissingPersons.find((p) => p.id === id);
        if (person) {
          person.status = "SAFE";
          resolve(person);
        } else {
          reject(new Error("Person not found"));
        }
      }, 500);
    });
  },
};

// Emergency API
export const emergencyApi = {
  sendAlert: async (alert: EmergencyAlert): Promise<{ success: boolean }> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        console.log("Emergency alert sent:", alert);
        resolve({ success: true });
      }, 1000);
    });
  },
};
