import axios from 'axios'

export const axiosInstance = axios.create({
  baseURL: 'http://localhost:5000/api',
  withCredentials: true, // 🔥 inti dari cookie auth
  headers: {
    Accept: 'application/json'
  }
})
