import axios from 'axios';

// In production the server serves the client, so use the same origin.
const baseURL = import.meta.env.VITE_API_URL ?? (import.meta.env.PROD ? '' : 'http://localhost:4000');

export const api = axios.create({ baseURL });
