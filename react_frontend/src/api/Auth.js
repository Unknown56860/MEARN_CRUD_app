import axios from "axios";

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;

const BASE_URL = `${BACKEND_URL}/auth`;


export const headers = () => {
    return ({ headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } });
}

export const login = async (credentials) => axios.post(`${BASE_URL}/login`, credentials, headers());

export const register = async (info) => axios.post(`${BASE_URL}/register`, info, headers());
