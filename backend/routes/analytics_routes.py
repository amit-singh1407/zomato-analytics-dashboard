from flask import Blueprint, jsonify, request
import pandas as pd
import numpy as np
from services.data_service import get_data_service
from utils.helpers import paginate, nan_to_none

analytics_bp = Blueprint('analytics', __name__)
ds = get_data_service()

@analytics_bp.route('/stats', methods=['GET'])
def get_stats():
    df = ds.get_df()
    
    total_restaurants = int(len(df))
    avg_rating = round(df['rate'].mean(), 2)
    avg_cost = round(df['cost'].mean(), 2)
    popular_type = df['type'].mode()[0] if not df['type'].empty else "N/A"
    online_perc = round((df['online_order'] == 'Yes').sum() / total_restaurants * 100, 2)
    total_votes = int(df['votes'].sum())
    highest_rated = df.loc[df['rate'].idxmax()]['name'] if not df['rate'].empty else "N/A"
    common_location = df['location'].mode()[0] if not df['location'].empty else "N/A"

    stats = {
        'total_restaurants': total_restaurants,
        'avg_rating': avg_rating,
        'avg_cost': avg_cost,
        'popular_type': popular_type,
        'online_order_percentage': online_perc,
        'total_votes': total_votes,
        'highest_rated_restaurant': highest_rated,
        'most_common_location': common_location
    }
    
    return jsonify(nan_to_none(stats))

@analytics_bp.route('/restaurant-types', methods=['GET'])
def get_restaurant_types():
    df = ds.get_df()
    type_votes = df.groupby('type')['votes'].sum().reset_index()
    type_votes = type_votes.sort_values('votes', ascending=False).head(10)
    data = type_votes.to_dict(orient='records')
    return jsonify(nan_to_none(data))

@analytics_bp.route('/ratings-analysis', methods=['GET'])
def get_ratings_analysis():
    df = ds.get_df()
    rating_counts = df['rate'].value_counts().sort_index().reset_index()
    rating_counts.columns = ['rating', 'count']
    data = rating_counts.to_dict(orient='records')
    return jsonify(nan_to_none(data))

@analytics_bp.route('/votes-analysis', methods=['GET'])
def get_votes_analysis():
    df = ds.get_df()
    # Sample data for scatter chart to keep response size reasonable
    scatter_data = df[['name', 'votes', 'rate']].dropna().head(50).to_dict(orient='records')
    return jsonify(nan_to_none(scatter_data))

@analytics_bp.route('/online-orders', methods=['GET'])
def get_online_orders():
    df = ds.get_df()
    counts = df['online_order'].value_counts().to_dict()
    data = [{'name': k, 'value': int(v)} for k, v in counts.items()]
    return jsonify(nan_to_none(data))

@analytics_bp.route('/cost-analysis', methods=['GET'])
def get_cost_analysis():
    df = ds.get_df()
    # Group costs into bins for area chart
    df['cost_bin'] = pd.cut(df['cost'], bins=[0, 200, 500, 800, 1200, 2000, 5000], 
                            labels=['0-200', '201-500', '501-800', '801-1200', '1201-2000', '2000+'])
    cost_dist = df['cost_bin'].value_counts().sort_index().reset_index()
    cost_dist.columns = ['range', 'count']
    data = cost_dist.to_dict(orient='records')
    return jsonify(nan_to_none(data))

@analytics_bp.route('/insights', methods=['GET'])
def get_insights():
    df = ds.get_df()
    
    insights = [
        {
            'title': 'High Engagement Category',
            'content': f"The '{df.groupby('type')['votes'].sum().idxmax()}' category received the highest total customer engagement with {int(df.groupby('type')['votes'].sum().max())} votes.",
            'type': 'success'
        },
        {
            'title': 'Online Ordering Impact',
            'content': f"Restaurants offering online ordering have an average rating of {round(df[df['online_order']=='Yes']['rate'].mean(), 2)}, compared to {round(df[df['online_order']=='No']['rate'].mean(), 2)} for those who don't.",
            'type': 'info'
        },
        {
            'title': 'Pricing Sweet Spot',
            'content': f"The most common pricing tier is around ₹{int(df['cost'].mode()[0])} for two, suggesting a high demand for value-oriented dining.",
            'type': 'warning'
        },
        {
            'title': 'Top Performer',
            'content': f"{df.loc[df['rate'].idxmax()]['name']} in {df.loc[df['rate'].idxmax()]['location']} is currently the highest-rated establishment in the dataset.",
            'type': 'success'
        }
    ]
    
    return jsonify(nan_to_none(insights))

@analytics_bp.route('/restaurants', methods=['GET'])
def get_restaurants():
    df = ds.get_df()
    
    # Filtering
    search = request.args.get('search', '').lower()
    res_type = request.args.get('type', '')
    online = request.args.get('online', '')
    
    if search:
        df = df[df['name'].str.lower().contains(search) | df['location'].str.lower().contains(search)]
    if res_type:
        df = df[df['type'] == res_type]
    if online:
        df = df[df['online_order'] == online]
        
    # Sorting
    sort_by = request.args.get('sort_by', 'name')
    order = request.args.get('order', 'asc')
    if sort_by in df.columns:
        df = df.sort_values(by=sort_by, ascending=(order == 'asc'))
        
    # Pagination
    page = int(request.args.get('page', 1))
    per_page = int(request.args.get('per_page', 10))
    
    restaurants = df.to_dict(orient='records')
    result = paginate(restaurants, page, per_page)
    
    return jsonify(nan_to_none(result))
