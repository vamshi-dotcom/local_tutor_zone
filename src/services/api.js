const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3007/api/v1';

let authToken = localStorage.getItem('token') || '';

export const setAuthToken = (token) => {
  authToken = token || '';

  if (token) {
    localStorage.setItem('token', token);
  } else {
    localStorage.removeItem('token');
  }
};

const buildUrl = (endpoint) => {
  if (endpoint.startsWith('http')) {
    return endpoint;
  }

  return `${API_BASE_URL}${endpoint}`;
};

const parseResponse = async (response) => {
  const contentType = response.headers.get('content-type') || '';
  const data = contentType.includes('application/json')
    ? await response.json()
    : await response.text();

  if (!response.ok) {
    const message =
      typeof data === 'object' && data !== null
        ? data.message || data.error || 'Request failed'
        : 'Request failed';
    const error = new Error(message);
    error.status = response.status;
    error.data = data;
    throw error;
  }

  return data;
};

const apiRequest = async (endpoint, method = 'GET', data = null, options = {}) => {
  const headers = {
    ...(options.headers || {})
  };

  if (data !== null) {
    headers['Content-Type'] = 'application/json';
  }

  if (authToken) {
    headers.Authorization = `Bearer ${authToken}`;
  }

  const response = await fetch(buildUrl(endpoint), {
    method,
    headers,
    body: data !== null ? JSON.stringify(data) : undefined
  });

  return parseResponse(response);
};

export const authAPI = {
  login: async (email, password) => {
    return apiRequest('/auth/login', 'POST', { email, password });
  },

  register: async (userData) => {
    return apiRequest('/auth/register', 'POST', userData);
  },

  logout: async () => {
    setAuthToken('');
    return { status: 'success' };
  },

  getCurrentUser: async () => {
    return apiRequest('/auth/me', 'GET');
  },

  updateProfile: async (userData) => {
    return apiRequest('/auth/profile', 'PUT', userData);
  },

  updatePassword: async (passwordData) => {
    return apiRequest('/auth/password', 'PUT', passwordData);
  }
};

export const tutorAPI = {
  getAllTutors: async (filters = {}) => {
    const queryParams = new URLSearchParams(filters).toString();
    return apiRequest(`/tutors${queryParams ? `?${queryParams}` : ''}`, 'GET');
  },

  getTutorById: async (id) => {
    return apiRequest(`/tutors/${id}`, 'GET');
  },

  createTutorProfile: async (profileData) => {
    return apiRequest('/tutors', 'POST', profileData);
  },

  updateTutorProfile: async (id, profileData) => {
    return apiRequest(`/tutors/${id}`, 'PUT', profileData);
  },

  updateAvailability: async (id, availability) => {
    return apiRequest(`/tutors/${id}/availability`, 'PUT', { availability });
  }
};

export const bookingAPI = {
  createBooking: async (bookingData) => {
    return apiRequest('/bookings', 'POST', bookingData);
  },

  getUserBookings: async () => {
    return apiRequest('/bookings', 'GET');
  },

  updateBookingStatus: async (id, status) => {
    return apiRequest(`/bookings/${id}`, 'PATCH', { status });
  },

  cancelBooking: async (id) => {
    return apiRequest(`/bookings/${id}/cancel`, 'POST');
  }
};

export const reviewAPI = {
  createReview: async (tutorId, reviewData) => {
    return apiRequest(`/tutors/${tutorId}/reviews`, 'POST', reviewData);
  },

  getTutorReviews: async (tutorId) => {
    return apiRequest(`/tutors/${tutorId}/reviews`, 'GET');
  },

  updateReview: async (reviewId, reviewData) => {
    return apiRequest(`/reviews/${reviewId}`, 'PUT', reviewData);
  }
};

export const paymentAPI = {
  createPaymentIntent: async (bookingId, amount) => {
    return apiRequest('/payments/create-intent', 'POST', { bookingId, amount });
  },

  confirmPayment: async (paymentIntentId) => {
    return apiRequest('/payments/confirm', 'POST', { paymentIntentId });
  }
};

export const searchAPI = {
  searchTutors: async (query, filters = {}) => {
    const searchParams = new URLSearchParams({ q: query, ...filters }).toString();
    return apiRequest(`/search${searchParams ? `?${searchParams}` : ''}`, 'GET');
  },

  getSubjects: async () => {
    return apiRequest('/subjects', 'GET');
  },

  getLocations: async () => {
    return apiRequest('/locations', 'GET');
  }
};

export const dashboardAPI = {
  getStats: async () => {
    return apiRequest('/dashboard/stats', 'GET');
  },

  getRecentActivity: async (limit = 10) => {
    return apiRequest(`/dashboard/activity?limit=${limit}`, 'GET');
  },

  getUpcomingBookings: async () => {
    return apiRequest('/dashboard/upcoming', 'GET');
  }
};

const api = {
  auth: authAPI,
  tutors: tutorAPI,
  bookings: bookingAPI,
  reviews: reviewAPI,
  payments: paymentAPI,
  search: searchAPI,
  dashboard: dashboardAPI
};

export default api;
