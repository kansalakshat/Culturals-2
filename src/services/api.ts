import { auth } from './auth';

const API_BASE = '/api';

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = auth.getToken();
  const response = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(options.headers || {}),
    },
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.error || 'Request failed');
  }
  return data as T;
}

export const api = {
  health: () => request<{ ok: boolean; message: string }>('/health'),
  login: (rollNumber: string, password: string) => request<{ token: string; user: any }>('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ rollNumber, password }),
  }),
  sendOtp: (payload: any) => request<any>('/auth/send-otp', {
    method: 'POST',
    body: JSON.stringify(payload),
  }),
  verifyOtp: (payload: any) => request<{ token: string; user: any }>('/auth/verify-otp', {
    method: 'POST',
    body: JSON.stringify(payload),
  }),
  me: () => request<{ user: any }>('/auth/me'),
  changePassword: (payload: any) => request<any>('/auth/password', {
    method: 'PUT',
    body: JSON.stringify(payload),
  }),
  getEquipment: () => request<any[]>('/equipment'),
  createEquipment: (payload: any) => request<any>('/equipment', {
    method: 'POST',
    body: JSON.stringify(payload),
  }),
  getBookings: () => request<any[]>('/bookings'),
  createBooking: (payload: any) => request<any>('/bookings', {
    method: 'POST',
    body: JSON.stringify(payload),
  }),
  requestBooking: (id: number) => request<any>(`/bookings/${id}/request`, {
    method: 'POST',
  }),
  updateBooking: (id: number, payload: any) => request<any>(`/bookings/${id}`, {
    method: 'PUT',
    body: JSON.stringify(payload),
  }),
  getIssues: () => request<any[]>('/issues'),
  createIssue: (payload: any) => request<any>('/issues', {
    method: 'POST',
    body: JSON.stringify(payload),
  }),
  updateIssue: (id: number, payload: any) => request<any>(`/issues/${id}`, {
    method: 'PUT',
    body: JSON.stringify(payload),
  }),
};
