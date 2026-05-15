import { useState, useEffect } from 'react';
import * as api from '../services/api';

export const useDashboardData = () => {
    const [data, setData] = useState({
        stats: null,
        restaurantTypes: [],
        ratingsAnalysis: [],
        votesAnalysis: [],
        onlineOrders: [],
        costAnalysis: [],
        insights: [],
    });
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchAllData = async () => {
            setLoading(true);
            try {
                const [
                    stats, 
                    restaurantTypes, 
                    ratingsAnalysis, 
                    votesAnalysis, 
                    onlineOrders, 
                    costAnalysis, 
                    insights
                ] = await Promise.all([
                    api.getStats(),
                    api.getRestaurantTypes(),
                    api.getRatingsAnalysis(),
                    api.getVotesAnalysis(),
                    api.getOnlineOrders(),
                    api.getCostAnalysis(),
                    api.getInsights()
                ]);

                setData({
                    stats,
                    restaurantTypes,
                    ratingsAnalysis,
                    votesAnalysis,
                    onlineOrders,
                    costAnalysis,
                    insights
                });
                setError(null);
            } catch (err) {
                console.error('Error fetching dashboard data:', err);
                setError('Failed to load dashboard data. Please try again later.');
            } finally {
                setLoading(false);
            }
        };

        fetchAllData();
    }, []);

    return { data, loading, error };
};
