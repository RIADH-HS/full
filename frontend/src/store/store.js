import { create } from "zustand";
//import axios from "axios";
import { API } from "./Api";

/* const API_URL = "http://localhost:9600/api/auth";
axios.defaults.withCredentials = true */

export const Auth = create((set) => ({
  isLoading: false,
  isAuthenticated: false,
  user: null,
  isCheckingAuth: true,
  error: null,

  signup: async ({ name, email, password }) => {
    set({ isLoading: true, error: null });

    try {
      const response = await API.post(`/signup`, {
        name,
        email,
        password,
      });
      set({
        isLoading: false,
        isAuthenticated: true,
        user: response.data.user,
      });
      return response.data;
    } catch (error) {
      set({
        isLoading: false,
        error: error?.response?.data?.error || "error in signup",
      });
      throw error;
    }
  },
  login: async ({ email, password }) => {
    set({ isLoading: true, error: null });
    try {
      const response = await API.post(`/login`, {
        email,
        password,
      });
      console.log(response);
      set({
        isLoading: false,
        user: response.data.user,
        isAuthenticated: true,
      });
    } catch (error) {
      set({
        isLoading: false,
        error: error?.response?.data?.error || "error logining",
      });
    }
  },

  logout: async () => {
    set({ isLoading: true, error: null });
    try {
      await API.post(`/logout`);
      set({ isLoading: false, user: null, isAuthenticated: false });
    } catch (error) {
      set({
        isLoading: false,
        error: error?.response?.data?.error || "error logout",
      });
    }
  },
  checkAuth: async () => {
    set({ isCheckingAuth: true });
    try {
      const response = await API.get(`/me`);
      console.log(response)
      set({
        user: response.data.user,
        isAuthenticated: true,
        isCheckingAuth: false,
      });
    } catch {
      set({ user: null, isAuthenticated: false, isCheckingAuth: false ,error:null});
    }
  },
  verifyemail: async (otp) => {
    set({ isLoading: true, error: null });
    try {
      const response = await API.post(`/verifyemail`, { otp });
      
      set({
        isLoading: false,
        user: response.data.user,
        isAuthenticated: true,
      });
    } catch (error) {
      set({
        error: error?.response?.data?.error || "error in verification code",
        isLoading: false,
      });
    }
  },
}));
