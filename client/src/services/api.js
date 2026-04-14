import axios from 'axios';

const api = axios.create({
    baseURL: '/api', // Vite proxy handles localhost:5000
    headers: {
        'Content-Type': 'application/json',
    },
});

export default api;
