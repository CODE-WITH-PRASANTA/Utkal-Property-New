export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';

export const API_ENDPOINTS = {
  BLOGS: `${API_BASE_URL}/api/blogs`,
  CATEGORIES: `${API_BASE_URL}/api/categories`,
  PROPERTIES: `${API_BASE_URL}/api/properties`,
  PROFILES: `${API_BASE_URL}/api/profiles`,
  GALLERIES: `${API_BASE_URL}/api/galleries`,
  TEAM: `${API_BASE_URL}/api/team`,
  ENQUIRY: `${API_BASE_URL}/api/enquiry`,
  LEADS: `${API_BASE_URL}/api/leads`,
  SELL_RENT: `${API_BASE_URL}/api/sell-rent`,
  RENT_PROPERTIES: `${API_BASE_URL}/api/rent-properties`,
  PROPERTY_REVIEWS: `${API_BASE_URL}/api/property-reviews`,
  BLOG_REVIEWS: `${API_BASE_URL}/api/blog-reviews`,
  TESTIMONIALS: `${API_BASE_URL}/api/testimonials`,
  BRANDS: `${API_BASE_URL}/api/brands`,
  LOCATIONS: `${API_BASE_URL}/api/locations`,
  NEWSLETTER: `${API_BASE_URL}/api/newsletter`,
  AUTH: `${API_BASE_URL}/api/auth`,
};

export const getMediaUrl = (path, fallback = '') => {
  if (!path) return fallback;
  if (path.startsWith('http://') || path.startsWith('https://') || path.startsWith('blob:')) {
    return path;
  }
  return `${API_BASE_URL}${path.startsWith('/') ? '' : '/'}${path}`;
};

export default API_BASE_URL;
