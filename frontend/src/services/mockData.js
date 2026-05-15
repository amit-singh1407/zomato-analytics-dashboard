export const MOCK_STATS = {
    total_restaurants: 150,
    avg_rating: 4.1,
    avg_cost: 650,
    popular_type: 'Casual Dining',
    online_order_percentage: 72.5,
    total_votes: 125430,
    highest_rated_restaurant: 'Karavalli',
    most_common_location: 'Indiranagar'
};

export const MOCK_RESTAURANT_TYPES = [
    { type: 'Casual Dining', votes: 45000 },
    { type: 'Quick Bites', votes: 32000 },
    { type: 'Cafe', votes: 15000 },
    { type: 'Buffet', votes: 12000 },
    { type: 'Pub', votes: 8000 },
    { type: 'Fine Dining', votes: 6000 },
    { type: 'Bakery', votes: 4000 },
    { type: 'Bar', votes: 3000 }
];

export const MOCK_RATINGS_ANALYSIS = [
    { rating: 3.5, count: 10 },
    { rating: 3.6, count: 15 },
    { rating: 3.7, count: 20 },
    { rating: 3.8, count: 35 },
    { rating: 3.9, count: 45 },
    { rating: 4.0, count: 60 },
    { rating: 4.1, count: 80 },
    { rating: 4.2, count: 75 },
    { rating: 4.3, count: 50 },
    { rating: 4.4, count: 30 },
    { rating: 4.5, count: 15 }
];

export const MOCK_VOTES_ANALYSIS = Array.from({ length: 50 }, (_, i) => ({
    name: `Restaurant ${i}`,
    votes: Math.floor(Math.random() * 5000),
    rate: (3 + Math.random() * 2).toFixed(1)
}));

export const MOCK_ONLINE_ORDERS = [
    { name: 'Yes', value: 108 },
    { name: 'No', value: 42 }
];

export const MOCK_COST_ANALYSIS = [
    { range: '0-200', count: 20 },
    { range: '201-500', count: 45 },
    { range: '501-800', count: 35 },
    { range: '801-1200', count: 25 },
    { range: '1201-2000', count: 15 },
    { range: '2000+', count: 10 }
];

export const MOCK_INSIGHTS = [
    {
        title: 'High Engagement Category',
        content: "The 'Casual Dining' category received the highest total customer engagement with 45,000 votes.",
        type: 'success'
    },
    {
        title: 'Online Ordering Impact',
        content: "Restaurants offering online ordering have an average rating of 4.2, compared to 3.8 for those who don't.",
        type: 'info'
    },
    {
        title: 'Pricing Sweet Spot',
        content: "The most common pricing tier is around ₹400 for two, suggesting a high demand for value-oriented dining.",
        type: 'warning'
    },
    {
        title: 'Top Performer',
        content: "Karavalli in Taj West End is currently the highest-rated establishment in the dataset.",
        type: 'success'
    }
];

export const MOCK_RESTAURANTS = {
    data: [
        { name: 'Jalsa', online_order: 'Yes', book_table: 'Yes', rate: 4.1, votes: 775, cost: 800, type: 'Buffet', location: 'Banashankari' },
        { name: 'Spice Elephant', online_order: 'Yes', book_table: 'No', rate: 4.1, votes: 787, cost: 800, type: 'Casual Dining', location: 'Banashankari' },
        { name: 'San Churro Cafe', online_order: 'Yes', book_table: 'No', rate: 3.8, votes: 970, cost: 800, type: 'Cafe', location: 'Banashankari' },
        { name: 'Toit', online_order: 'Yes', book_table: 'Yes', rate: 4.3, votes: 1876, cost: 800, type: 'Pub', location: 'Indiranagar' },
        { name: 'Truffles', online_order: 'Yes', book_table: 'No', rate: 4.4, votes: 2516, cost: 500, type: 'Casual Dining', location: 'Koramangala' }
    ],
    total: 150,
    page: 1,
    per_page: 5,
    total_pages: 30
};
