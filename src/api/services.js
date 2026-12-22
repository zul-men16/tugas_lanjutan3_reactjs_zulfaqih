import apiClient from './client';

/**
 * Mengurai response error dari Laravel REST API atau kegagalan jaringan.
 */
export function extractApiError(error, fallbackMessage = 'Terjadi kesalahan saat menghubungi server.') {
  if (!error) {
    return { message: fallbackMessage, fieldErrors: {}, status: null, isNetworkError: false };
  }

  if (!error.response) {
    return {
      message:
        'Tidak dapat terhubung ke server REST API. Pastikan backend Laravel berjalan (mis. php artisan serve pada port 8000).',
      fieldErrors: {},
      status: null,
      isNetworkError: true,
    };
  }

  const { status, data } = error.response;
  const fieldErrors = {};

  // Format Laravel ValidationException dari bootstrap/app.php: { success: false, message, data: { field: [msg] } }
  const validationBag = data?.errors || data?.data;
  if (status === 422 && validationBag && typeof validationBag === 'object' && !Array.isArray(validationBag)) {
    Object.entries(validationBag).forEach(([field, messages]) => {
      if (Array.isArray(messages) && messages.length > 0) {
        fieldErrors[field] = messages[0];
      } else if (typeof messages === 'string') {
        fieldErrors[field] = messages;
      }
    });
  }

  let message = data?.message || fallbackMessage;
  if (status === 401) {
    message = data?.message || 'Sesi belum terautentikasi. Silakan login sebagai Admin terlebih dahulu.';
  } else if (status === 403) {
    message = data?.message || 'Akses ditolak. Hanya akun dengan role Admin yang dapat mengelola data.';
  } else if (status === 404) {
    message = data?.message || 'Data tidak ditemukan di server atau telah dihapus.';
  }

  return {
    message,
    fieldErrors,
    status,
    isNetworkError: false,
  };
}

export const authApi = {
  async register(payload) {
    const response = await apiClient.post('/register', payload);
    return response.data;
  },
  async login(credentials) {
    const response = await apiClient.post('/login', credentials);
    return response.data;
  },
  async logout() {
    const response = await apiClient.post('/logout');
    return response.data;
  },
  async getProfile() {
    const response = await apiClient.get('/profile');
    return response.data;
  },
};

export const genresApi = {
  async getAll() {
    const response = await apiClient.get('/genres');
    return response.data;
  },
  async create(payload) {
    const response = await apiClient.post('/genres', payload);
    return response.data;
  },
  async update(id, payload) {
    const response = await apiClient.put(`/genres/${id}`, payload);
    return response.data;
  },
  async remove(id) {
    const response = await apiClient.delete(`/genres/${id}`);
    return response.data;
  },
};

export const authorsApi = {
  async getAll() {
    const response = await apiClient.get('/authors');
    return response.data;
  },
  async create(payload) {
    const response = await apiClient.post('/authors', payload);
    return response.data;
  },
  async update(id, payload) {
    const response = await apiClient.put(`/authors/${id}`, payload);
    return response.data;
  },
  async remove(id) {
    const response = await apiClient.delete(`/authors/${id}`);
    return response.data;
  },
};

export const booksApi = {
  async getAll() {
    const response = await apiClient.get('/books');
    return response.data;
  },
};
