/* eslint-disable @typescript-eslint/no-explicit-any */
import { axiosInstance } from "@/plugins/axios";
import { defineStore } from "pinia";


interface User {
  id: number;
  name: string;
  email: string;
  role: string;
}

interface LoginCredentials {
  email: string;
  password: string;
}

interface RegisterCredentials {
  name: string;
  email: string;
  password: string;
}

export const useAuthStore = defineStore("auth", {
  state: () => ({
    user: null as User | null,
    loading: false,
    error: null as string | null,
    success: null as string | null,
    initialized: false
  }),

  getters: {
    isAuthenticated: (state) => !!state.user,
  },

  actions: {
    async register(payload: RegisterCredentials) {
      this.loading = true;
      this.error = null;

      try {
        const response = await axiosInstance.post("/auth/register", payload, {
          withCredentials: true,
        });

        // Ambil user jika backend tidak otomatis return user
        this.user = response.data.user

        return this.user

      } catch (err: any) {
        // Ambil pesan error dari backend
        this.error = err.response?.data?.message || err.message
        return this.error;
      } finally {
        this.loading = false;
      }
    },

    async login(credentials: LoginCredentials) {
      this.loading = true;
      this.error = null;

      try {
        await axiosInstance.post("/auth/login", credentials, {
          withCredentials: true
        });
        await this.fetchUser(true)

      } catch (err: any) {
        this.error = err.response?.data?.message || err.message || "Login gagal";
      } finally {
        this.loading = false;
      }
    },

    async fetchUser(force = false) {
      if (this.initialized && !force) return

      try {
        const res = await axiosInstance.get("/auth/profile", {
          withCredentials: true
        });

        this.user = res.data.user;
      } catch {
        this.user = null;
      } finally {
        this.initialized = true
      }
    },

    async logout() {
      await axiosInstance.post('/auth/logout', {}, { withCredentials: true });
      this.user = null;
      this.initialized = false;
    },
  },
});
