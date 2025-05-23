import axios from "axios";

 
const API = axios.create({
  baseURL: "http://127.0.0.1:8000/api",  
  withCredentials: true ,
  headers: {
    "Content-Type": "application/json",  
  },
});

// hazi gha zedtha dyal admin auth
API.interceptors.request.use(
  (config) => {
    const userToken = localStorage.getItem("token");
    const adminToken = localStorage.getItem("adminToken");
    const token = adminToken || userToken;
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default API;