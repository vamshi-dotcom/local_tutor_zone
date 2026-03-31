// Mock API service for demonstration purposes

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Helper function to simulate API delay
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// Generic API request handler
const apiRequest = async (endpoint, method = 'GET', data = null) => {
  try {
    // Simulate network delay
    await delay(500);

    // For demo purposes, return mock data
    // In production, this would be a real API call
    const response = {
      status: 200,
      data: { success: true, message: 'Request successful' }
    };

    return response;
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
};

// Auth endpoints
export const authAPI = {
  login: async (email, password) => {
    return apiRequest('/auth/login', 'POST', { email, password });
  },
  
  register: async (userData) => {
    return apiRequest('/auth/register', 'POST', userData);
  },
  
  logout: async () => {
    return apiRequest('/auth/logout', 'POST');
  },
  
  getCurrentUser: async () => {
    return apiRequest('/auth/me', 'GET');
  },
};

// Tutor endpoints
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
  },
};

// Booking endpoints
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
  },
};

// Review endpoints
export const reviewAPI = {
  createReview: async (tutorId, reviewData) => {
    return apiRequest(`/tutors/${tutorId}/reviews`, 'POST', reviewData);
  },
  
  getTutorReviews: async (tutorId) => {
    return apiRequest(`/tutors/${tutorId}/reviews`, 'GET');
  },
  
  updateReview: async (reviewId, reviewData) => {
    return apiRequest(`/reviews/${reviewId}`, 'PUT', reviewData);
  },
};

// Payment endpoints
export const paymentAPI = {
  createPaymentIntent: async (bookingId, amount) => {
    return apiRequest('/payments/create-intent', 'POST', { bookingId, amount });
  },
  
  confirmPayment: async (paymentIntentId) => {
    return apiRequest('/payments/confirm', 'POST', { paymentIntentId });
  },
};

// Search endpoints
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
  },
};

export default {
  auth: authAPI,
  tutors: tutorAPI,
  bookings: bookingAPI,
  reviews: reviewAPI,
  payments: paymentAPI,
  search: searchAPI,
};
