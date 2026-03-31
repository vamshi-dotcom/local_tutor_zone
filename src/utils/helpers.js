// Helper utility functions

/**
 * Format date to readable string
 * @param {string|Date} date - Date to format
 * @param {string} format - Format type (short, long, full)
 * @returns {string} Formatted date string
 */
export const formatDate = (date, format = 'short') => {
  const d = new Date(date);
  const options = {
    short: { month: 'numeric', day: 'numeric', year: 'numeric' },
    long: { month: 'long', day: 'numeric', year: 'numeric' },
    full: { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' },
  };
  return d.toLocaleDateString('en-GB', options[format]);
};

/**
 * Format time to readable string
 * @param {string} time - Time string (e.g., "14:00")
 * @returns {string} Formatted time string
 */
export const formatTime = (time) => {
  if (!time) return '';
  const [hours, minutes] = time.split(':');
  const hour = parseInt(hours);
  const ampm = hour >= 12 ? 'PM' : 'AM';
  const hour12 = hour % 12 || 12;
  return `${hour12}:${minutes} ${ampm}`;
};

/**
 * Calculate rating average from reviews
 * @param {Array} reviews - Array of review objects with rating property
 * @returns {number} Average rating (rounded to 1 decimal)
 */
export const calculateAverageRating = (reviews) => {
  if (!reviews || reviews.length === 0) return 0;
  const sum = reviews.reduce((acc, review) => acc + review.rating, 0);
  return Math.round((sum / reviews.length) * 10) / 10;
};

/**
 * Get price range label
 * @param {number} min - Minimum price
 * @param {number} max - Maximum price
 * @returns {string} Price range label
 */
export const getPriceRangeLabel = (min, max) => {
  if (min === 0 && max === Infinity) return 'Any Price';
  if (max === Infinity) return `£${min}+`;
  return `£${min} - £${max}`;
};

/**
 * Validate email format
 * @param {string} email - Email to validate
 * @returns {boolean} True if email is valid
 */
export const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@([^\s@]+\.)+[^\s@]+$/;
  return emailRegex.test(email);
};

/**
 * Validate phone number (UK format)
 * @param {string} phone - Phone number to validate
 * @returns {boolean} True if phone number is valid
 */
export const isValidPhone = (phone) => {
  const phoneRegex = /^(?:\+44\s?7\d{3}|\(?07\d{3}\)?)\s?\d{3}\s?\d{3}$/;
  return phoneRegex.test(phone);
};

/**
 * Truncate text to specified length
 * @param {string} text - Text to truncate
 * @param {number} length - Maximum length
 * @returns {string} Truncated text
 */
export const truncateText = (text, length = 100) => {
  if (!text || text.length <= length) return text;
  return text.substring(0, length) + '...';
};

/**
 * Group bookings by status
 * @param {Array} bookings - Array of booking objects
 * @returns {Object} Grouped bookings by status
 */
export const groupBookingsByStatus = (bookings) => {
  return bookings.reduce((acc, booking) => {
    const status = booking.status;
    if (!acc[status]) acc[status] = [];
    acc[status].push(booking);
    return acc;
  }, {});
};

/**
 * Calculate total amount from bookings
 * @param {Array} bookings - Array of booking objects with totalAmount property
 * @returns {number} Total amount
 */
export const calculateTotalSpent = (bookings) => {
  return bookings.reduce((sum, booking) => sum + (booking.totalAmount || 0), 0);
};

/**
 * Get days of week array
 * @returns {Array} Days of week
 */
export const getDaysOfWeek = () => {
  return ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
};

/**
 * Generate time slots for a given day
 * @param {number} intervalMinutes - Interval between slots (default 60)
 * @returns {Array} Time slots array
 */
export const generateTimeSlots = (intervalMinutes = 60) => {
  const slots = [];
  const start = 9; // 9 AM
  const end = 20; // 8 PM
  
  for (let hour = start; hour < end; hour++) {
    const startTime = `${hour.toString().padStart(2, '0')}:00`;
    const endTime = `${(hour + 1).toString().padStart(2, '0')}:00`;
    slots.push({
      start: startTime,
      end: endTime,
      label: `${formatTime(startTime)} - ${formatTime(endTime)}`,
    });
  }
  
  return slots;
};

/**
 * Get status badge color
 * @param {string} status - Status string
 * @returns {string} Chakra color scheme
 */
export const getStatusColor = (status) => {
  const colors = {
    confirmed: 'green',
    pending: 'yellow',
    completed: 'blue',
    cancelled: 'red',
    'in-progress': 'orange',
  };
  return colors[status] || 'gray';
};

/**
 * Debounce function for search inputs
 * @param {Function} func - Function to debounce
 * @param {number} delay - Delay in milliseconds
 * @returns {Function} Debounced function
 */
export const debounce = (func, delay = 300) => {
  let timeoutId;
  return (...args) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func(...args), delay);
  };
};

/**
 * Filter tutors based on search criteria
 * @param {Array} tutors - Array of tutor objects
 * @param {Object} filters - Filter criteria
 * @returns {Array} Filtered tutors
 */
export const filterTutors = (tutors, filters) => {
  return tutors.filter(tutor => {
    // Subject filter
    if (filters.subject && tutor.subject !== filters.subject) return false;
    
    // Location filter
    if (filters.location && tutor.location !== filters.location) return false;
    
    // Price filter
    if (filters.minPrice && tutor.price < filters.minPrice) return false;
    if (filters.maxPrice && tutor.price > filters.maxPrice) return false;
    
    // Rating filter
    if (filters.minRating && tutor.rating < filters.minRating) return false;
    
    // Search query filter
    if (filters.searchQuery) {
      const query = filters.searchQuery.toLowerCase();
      const matchesName = tutor.name.toLowerCase().includes(query);
      const matchesSubject = tutor.subject.toLowerCase().includes(query);
      if (!matchesName && !matchesSubject) return false;
    }
    
    return true;
  });
};

/**
 * Sort tutors by criteria
 * @param {Array} tutors - Array of tutor objects
 * @param {string} sortBy - Sort criteria (rating, price_low, price_high)
 * @returns {Array} Sorted tutors
 */
export const sortTutors = (tutors, sortBy = 'rating') => {
  const sorted = [...tutors];
  switch (sortBy) {
    case 'rating':
      return sorted.sort((a, b) => b.rating - a.rating);
    case 'price_low':
      return sorted.sort((a, b) => a.price - b.price);
    case 'price_high':
      return sorted.sort((a, b) => b.price - a.price);
    default:
      return sorted;
  }
};

/**
 * Get initials from name
 * @param {string} name - Full name
 * @returns {string} Initials (max 2 characters)
 */
export const getInitials = (name) => {
  if (!name) return '';
  const parts = name.trim().split(' ');
  if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
  return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
};

/**
 * Format currency amount
 * @param {number} amount - Amount in British pounds
 * @returns {string} Formatted currency string
 */
export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-GB', {
    style: 'currency',
    currency: 'GBP',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
};

export default {
  formatDate,
  formatTime,
  calculateAverageRating,
  getPriceRangeLabel,
  isValidEmail,
  isValidPhone,
  truncateText,
  groupBookingsByStatus,
  calculateTotalSpent,
  getDaysOfWeek,
  generateTimeSlots,
  getStatusColor,
  debounce,
  filterTutors,
  sortTutors,
  getInitials,
  formatCurrency,
};
