import axios from "axios";

import { headers } from "./Auth.js";

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;

const BASE_URL = `${BACKEND_URL}/contact`;

export const getAllContact = () => axios.get(`${BASE_URL}`, headers());
export const getContact = (id) => axios.get(`${BASE_URL}/${id}`, headers());
export const saveContact = (data) => axios.post(`${BASE_URL}`, data, headers());
export const updateContact = (id, data) => axios.put(`${BASE_URL}/${id}`, data, headers());
export const deleteContact = (id) => axios.delete(`${BASE_URL}/${id}`, headers());
