// API Configuration for different environments
const config = {
  // In production, use environment variable or same domain
  // In development, proxy handles it (see package.json)
  apiUrl: process.env.REACT_APP_API_URL || '',
};

export default config;
