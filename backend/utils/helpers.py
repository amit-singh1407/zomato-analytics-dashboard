import numpy as np


def safe_float(val, default=0.0):
    """Safely convert a value to float."""
    try:
        if val is None or (isinstance(val, float) and np.isnan(val)):
            return default
        return float(val)
    except (ValueError, TypeError):
        return default


def safe_int(val, default=0):
    """Safely convert a value to int."""
    try:
        if val is None or (isinstance(val, float) and np.isnan(val)):
            return default
        return int(val)
    except (ValueError, TypeError):
        return default


def clean_rate(rate_str):
    """Clean rating strings like '4.1/5' or 'NEW' to float."""
    if not rate_str or rate_str in ('NEW', '-', 'nan'):
        return None
    try:
        cleaned = str(rate_str).replace('/5', '').strip()
        val = float(cleaned)
        return val if 0 <= val <= 5 else None
    except (ValueError, TypeError):
        return None


def clean_cost(cost_str):
    """Clean cost strings like '800' or '1,200' to int."""
    if not cost_str or str(cost_str).strip() in ('', 'nan'):
        return None
    try:
        cleaned = str(cost_str).replace(',', '').strip()
        return int(float(cleaned))
    except (ValueError, TypeError):
        return None


def paginate(data, page, per_page):
    """Paginate a list of dicts."""
    total = len(data)
    start = (page - 1) * per_page
    end = start + per_page
    return {
        'data': data[start:end],
        'total': total,
        'page': page,
        'per_page': per_page,
        'total_pages': max(1, (total + per_page - 1) // per_page),
    }


def nan_to_none(obj):
    """Recursively replace NaN/inf with None in nested structures."""
    if isinstance(obj, float) and (np.isnan(obj) or np.isinf(obj)):
        return None
    if isinstance(obj, dict):
        return {k: nan_to_none(v) for k, v in obj.items()}
    if isinstance(obj, list):
        return [nan_to_none(i) for i in obj]
    return obj
