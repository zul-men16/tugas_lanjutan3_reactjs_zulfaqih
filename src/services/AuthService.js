import apiClient from '../api/client';
import { extractApiError } from '../api/services';

/**
 * Menerjemahkan pesan error validasi umum dari backend Laravel ke Bahasa Indonesia.
 */
function translateBackendFieldError(field, message) {
  if (!message || typeof message !== 'string') return message;
  const lower = message.toLowerCase();

  if (field === 'email' && (lower.includes('already been taken') || lower.includes('sudah digunakan'))) {
    return 'Email ini sudah terdaftar. Silakan gunakan email lain atau masuk ke akun Anda.';
  }
  if (field === 'username' && (lower.includes('already been taken') || lower.includes('sudah digunakan'))) {
    return 'Username ini sudah digunakan. Silakan pilih username lain.';
  }
  if (field === 'password' && lower.includes('at least')) {
    return 'Password minimal harus 8 karakter.';
  }

  return message;
}

/**
 * Mengurai error autentikasi dari backend dan memetakan field backend ke field form frontend.
 */
export function parseAuthError(error, fallbackMessage = 'Terjadi kesalahan pada proses autentikasi.') {
  const parsed = extractApiError(error, fallbackMessage);
  const mappedFieldErrors = {};

  Object.entries(parsed.fieldErrors || {}).forEach(([field, msg]) => {
    const translated = translateBackendFieldError(field, msg);
    if (field === 'name') {
      mappedFieldErrors.fullName = translated;
    } else {
      mappedFieldErrors[field] = translated;
    }
  });

  let friendlyMessage = parsed.message;
  if (parsed.status === 422 && Object.keys(mappedFieldErrors).length > 0) {
    friendlyMessage = Object.values(mappedFieldErrors)[0];
  }

  return {
    ...parsed,
    message: friendlyMessage,
    fieldErrors: mappedFieldErrors,
  };
}

/**
 * Mengirim permintaan registrasi pengguna baru ke endpoint REST API Laravel (POST /api/register).
 * Backend Tugas 7 Framework Laravel menerima field: name, email, password (dan mengabaikan/menerima username).
 */
export async function registerUser({ fullName, email, username, password }) {
  const payload = {
    name: fullName.trim(),
    email: email.trim().toLowerCase(),
    username: username.trim(),
    password,
  };

  const response = await apiClient.post('/register', payload);
  return response.data;
}

export async function loginUser(credentials) {
  const response = await apiClient.post('/login', credentials);
  return response.data;
}

export async function logoutUser() {
  const response = await apiClient.post('/logout');
  return response.data;
}

export async function getUserProfile() {
  const response = await apiClient.get('/profile');
  return response.data;
}

const AuthService = {
  registerUser,
  loginUser,
  logoutUser,
  getUserProfile,
  parseAuthError,
};

export default AuthService;
