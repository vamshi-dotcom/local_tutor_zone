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

  getMyTutorProfile: async () => {
    return apiRequest('/tutors/me/profile', 'GET');
  },

  updateTutorProfile: async (profileData) => {
    return apiRequest('/tutors/me/profile', 'PUT', profileData);
  },

  addSubject: async (subjectData) => {
    return apiRequest('/tutors/me/subjects', 'POST', subjectData);
  },

  removeSubject: async (subjectId) => {
    return apiRequest(`/tutors/me/subjects/${subjectId}`, 'DELETE');
  },

  getMyAvailability: async () => {
    return apiRequest('/tutors/me/availability', 'GET');
  },

  addAvailability: async (availabilityData) => {
    return apiRequest('/tutors/me/availability', 'POST', availabilityData);
  },

  deleteAvailability: async (availabilityId) => {
    return apiRequest(`/tutors/me/availability/${availabilityId}`, 'DELETE');
  },

  getTopTutors: async (limit = 6) => {
    return apiRequest(`/tutors/top?limit=${limit}`, 'GET');
  }
};

export const bookingAPI = {
  createBooking: async (bookingData) => {
    return apiRequest('/bookings', 'POST', bookingData);
  },

  getUserBookings: async (params = {}) => {
    const queryParams = new URLSearchParams(params).toString();
    return apiRequest(`/bookings/my-bookings${queryParams ? `?${queryParams}` : ''}`, 'GET');
  },

  getTutorBookings: async (params = {}) => {
    const queryParams = new URLSearchParams(params).toString();
    return apiRequest(`/bookings/tutor-bookings${queryParams ? `?${queryParams}` : ''}`, 'GET');
  },

  updateBookingStatus: async (id, status) => {
    return apiRequest(`/bookings/${id}`, 'PATCH', { status });
  },

  cancelBooking: async (id, reason = '') => {
    return apiRequest(`/bookings/${id}/cancel`, 'PUT', { reason });
  },

  confirmPayment: async (id, paymentData) => {
    return apiRequest(`/bookings/${id}/payment`, 'PUT', paymentData);
  },

  respondToBooking: async (id, responseData) => {
    return apiRequest(`/bookings/${id}/respond`, 'PUT', responseData);
  },

  completeBooking: async (id) => {
    return apiRequest(`/bookings/${id}/complete`, 'PUT');
  },

  checkAvailability: async (params) => {
    const queryParams = new URLSearchParams(params).toString();
    return apiRequest(`/bookings/check-availability?${queryParams}`, 'GET');
  }
};

export const reviewAPI = {
  createReview: async (reviewData) => {
    return apiRequest('/reviews', 'POST', reviewData);
  },

  getTutorReviews: async (tutorId) => {
    return apiRequest(`/reviews/tutor/${tutorId}`, 'GET');
  },

  updateReview: async (reviewId, reviewData) => {
    return apiRequest(`/reviews/${reviewId}`, 'PUT', reviewData);
  },

  getMyReviews: async (params = {}) => {
    const queryParams = new URLSearchParams(params).toString();
    return apiRequest(`/reviews/my-reviews${queryParams ? `?${queryParams}` : ''}`, 'GET');
  },

  deleteReview: async (reviewId) => {
    return apiRequest(`/reviews/${reviewId}`, 'DELETE');
  },

  markHelpful: async (reviewId) => {
    return apiRequest(`/reviews/${reviewId}/helpful`, 'PUT');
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
    return apiRequest('/search/subjects', 'GET');
  },
  
  getLocations: async () => {
    return apiRequest('/search/locations', 'GET');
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
