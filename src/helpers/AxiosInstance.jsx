import axios from "axios";
import { AuthContext } from "../context/AuthContext.jsx";

const api_url = import.meta.env.VITE_API_URL;

const axiosInstance = axios.create({
    baseURL: api_url || `http://127.0.0.1:3000`,
});

// Stocker temporairement le hook useNavigate
let navigateFunction = null;
let logoutFunction = null;

// Fonction à appeler dans AppWrapper pour injecter navigate
export const setNavigate = (navigate) => {
    navigateFunction = navigate;
};

export const setLogout = (logout) => {
    logoutFunction = logout;
};

// Interceptor pour ajouter le token
axiosInstance.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');

    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
}, error => {
    return Promise.reject(error);
});

// Interceptor pour gérer les erreurs 403
axiosInstance.interceptors.response.use(
    response => response,
    error => {
        if (error.response?.status === 403) {
            console.log('erreur 403 gnagnagna');

            if (logoutFunction) logoutFunction();
            if (navigateFunction) navigateFunction('/disconnected');
        }
        return Promise.reject(error);
    }
);


export default axiosInstance;
