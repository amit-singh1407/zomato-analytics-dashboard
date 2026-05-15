import axios from 'axios';
import { 
    MOCK_STATS, 
    MOCK_RESTAURANT_TYPES, 
    MOCK_RATINGS_ANALYSIS, 
    MOCK_VOTES_ANALYSIS, 
    MOCK_ONLINE_ORDERS, 
    MOCK_COST_ANALYSIS, 
    MOCK_INSIGHTS, 
    MOCK_RESTAURANTS 
} from './mockData';

// API URL from env or default
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
    baseURL: API_URL,
    timeout: 10000,
});

export const getStats = async () => {
    try {
        const response = await api.get('/stats');
        return response.data;
    } catch (error) {
        console.warn('API Error, using mock stats:', error.message);
        return MOCK_STATS;
    }
};

export const getRestaurantTypes = async () => {
    try {
        const response = await api.get('/restaurant-types');
        return response.data;
    } catch (error) {
        console.warn('API Error, using mock types:', error.message);
        return MOCK_RESTAURANT_TYPES;
    }
};

export const getRatingsAnalysis = async () => {
    try {
        const response = await api.get('/ratings-analysis');
        return response.data;
    } catch (error) {
        console.warn('API Error, using mock ratings:', error.message);
        return MOCK_RATINGS_ANALYSIS;
    }
};

export const getVotesAnalysis = async () => {
    try {
        const response = await api.get('/votes-analysis');
        return response.data;
    } catch (error) {
        console.warn('API Error, using mock votes:', error.message);
        return MOCK_VOTES_ANALYSIS;
    }
};

export const getOnlineOrders = async () => {
    try {
        const response = await api.get('/online-orders');
        return response.data;
    } catch (error) {
        console.warn('API Error, using mock online orders:', error.message);
        return MOCK_ONLINE_ORDERS;
    }
};

export const getCostAnalysis = async () => {
    try {
        const response = await api.get('/cost-analysis');
        return response.data;
    } catch (error) {
        console.warn('API Error, using mock cost analysis:', error.message);
        return MOCK_COST_ANALYSIS;
    }
};

export const getInsights = async () => {
    try {
        const response = await api.get('/insights');
        return response.data;
    } catch (error) {
        console.warn('API Error, using mock insights:', error.message);
        return MOCK_INSIGHTS;
    }
};

export const getRestaurants = async (params) => {
    try {
        const response = await api.get('/restaurants', { params });
        return response.data;
    } catch (error) {
        console.warn('API Error, using mock restaurants:', error.message);
        return MOCK_RESTAURANTS;
    }
};

export default api;
