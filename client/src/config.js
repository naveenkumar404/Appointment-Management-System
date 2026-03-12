// API Configuration for different environments
const config = {
  // In production, use environment variable or Render backend URL
  // In development, proxy handles it (see package.json)
  apiUrl: process.env.REACT_APP_API_URL || 'https://appointment-management-system-7cly.onrender.com',
};

export default config;
