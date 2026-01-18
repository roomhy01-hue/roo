// API Configuration for RoomHy
// Use localhost for local development, deployed URL for production
const API_URL = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'
    ? 'http://localhost:5000'
    : 'https://roomhy-backend.onrender.com';

// Export for use in other scripts
window.API_URL = API_URL;
