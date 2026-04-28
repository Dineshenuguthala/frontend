import axios from "axios";

// FIX: Use consistent env variable name matching .env file
const API_BASE = import.meta?.env?.VITE_API_BASE_URL ?? import.meta?.env?.VITE_API_BASE ?? "http://localhost:8000";

const api = axios.create({
  baseURL: API_BASE,
});

// Auth endpoints
export const register = (data) => api.post(`/v1/register`, data);   // FIX: was /register, backend route is /v1/register
export const login = (data) => api.post(`/login`, data);
export const me = (token) => api.get(`/me`, { headers: { Authorization: `Bearer ${token}` } });

// Chat endpoint
export const sendChat = (data, token) =>
  api.post(`/chat`, data, token ? { headers: { Authorization: `Bearer ${token}` } } : {});

// Cases endpoints
export const getCases = (customerId) => api.get(`/cases/customer/${customerId}`);
export const resolveCase = (caseId, summary) =>
  api.post(`/cases/${caseId}/resolve`, summary ? { summary } : {});
export const summarizeCase = (caseId) => api.post(`/cases/${caseId}/summarize`);

// Ticket endpoints
export const createTicket = (data) => api.post(`/tickets`, data);
export const listTickets = (customerId) => api.get(`/tickets/customer/${customerId}`);
export const updateTicket = (ticketId, status) =>
  api.put(`/tickets/${ticketId}/status`, { status });   // FIX: was PATCH, backend uses PUT; fixed path

// OAuth helpers
export const googleLoginUrl = () => `${API_BASE}/auth/google/login`;
export const githubLoginUrl = () => `${API_BASE}/auth/github/login`;
