import axios from 'axios';
import React from 'react'
const API_URL = "http://localhost:9600/api/auth";

export const API = axios.create({
  baseURL: API_URL,
  withCredentials: true
})

API.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config
    
    if (error.response?.status === 401 && !originalRequest._retry && !originalRequest.url.includes('/refreshtoken')) {
      originalRequest._retry = true;

      await axios.post(`${API_URL}/refreshtoken`,{},{withCredentials:true})
      return API(originalRequest);
    }                                                          
    return Promise.reject(error);
  }
)
