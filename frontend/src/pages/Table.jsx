import React, { useState, useEffect } from 'react';
import { 
  Search, 
  Filter, 
  ChevronLeft, 
  ChevronRight, 
  Download,
  ArrowUpDown,
  Star,
  MapPin,
  Clock
} from 'lucide-react';
import { getRestaurants } from '../services/api';
import { TableSkeleton } from '../components/LoadingSkeleton';
import EmptyState from '../components/EmptyState';
import { formatCurrency } from '../utils/formatters';

const Table = () => {
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [params, setParams] = useState({
    page: 1,
    per_page: 10,
    search: '',
    type: '',
    online: '',
    sort_by: 'votes',
    order: 'desc'
  });
  const [meta, setMeta] = useState({ total: 0, total_pages: 1 });

  useEffect(() => {
    fetchData();
  }, [params]);

  const fetchData = async () => {
    setLoading(true);
    const result = await getRestaurants(params);
    setRestaurants(result.data);
    setMeta({ total: result.total, total_pages: result.total_pages });
    setLoading(false);
  };

  const handleSearch = (e) => {
    setParams(prev => ({ ...prev, search: e.target.value, page: 1 }));
  };

  const handleFilterChange = (name, value) => {
    setParams(prev => ({ ...prev, [name]: value, page: 1 }));
  };

  const handleSort = (column) => {
    setParams(prev => ({
      ...prev,
      sort_by: column,
      order: prev.sort_by === column && prev.order === 'asc' ? 'desc' : 'asc',
      page: 1
    }));
  };

  const exportCSV = () => {
    const headers = ['Name', 'Location', 'Type', 'Rating', 'Votes', 'Cost', 'Online Order'];
    const rows = restaurants.map(r => [
      r.name, 
      r.location, 
      r.type, 
      r.rate, 
      r.votes, 
      r.cost, 
      r.online_order
    ]);
    
    let csvContent = "data:text/csv;charset=utf-8," 
      + headers.join(",") + "\n"
      + rows.map(e => e.join(",")).join("\n");
      
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "zomato_dataset_export.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="animate-fade-in space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-white mb-2">Dataset Explorer</h1>
          <p className="text-slate-400">Search, filter, and analyze the raw restaurant records.</p>
        </div>
        <button 
          onClick={exportCSV}
          className="flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-slate-800 text-slate-200 border border-slate-700 hover:bg-slate-700 transition-colors"
        >
          <Download size={18} />
          Export CSV
        </button>
      </div>

      {/* Filters Bar */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
          <input 
            type="text"
            placeholder="Search restaurants or locations..."
            className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-800/50 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-brand-orange/50 transition-all"
            value={params.search}
            onChange={handleSearch}
          />
        </div>
        
        <select 
          className="px-4 py-3 rounded-xl bg-slate-800/50 border border-slate-700 text-slate-300 focus:outline-none focus:ring-2 focus:ring-brand-orange/50 transition-all"
          onChange={(e) => handleFilterChange('type', e.target.value)}
          value={params.type}
        >
          <option value="">All Categories</option>
          <option value="Casual Dining">Casual Dining</option>
          <option value="Quick Bites">Quick Bites</option>
          <option value="Cafe">Cafe</option>
          <option value="Buffet">Buffet</option>
          <option value="Fine Dining">Fine Dining</option>
        </select>

        <select 
          className="px-4 py-3 rounded-xl bg-slate-800/50 border border-slate-700 text-slate-300 focus:outline-none focus:ring-2 focus:ring-brand-orange/50 transition-all"
          onChange={(e) => handleFilterChange('online', e.target.value)}
          value={params.online}
        >
          <option value="">Delivery Status</option>
          <option value="Yes">Accepts Online Orders</option>
          <option value="No">No Online Orders</option>
        </select>
      </div>

      {/* Table Container */}
      <div className="glass-card rounded-2xl overflow-hidden border border-slate-800">
        <div className="overflow-x-auto">
          <table className="w-full custom-table">
            <thead>
              <tr>
                <th className="cursor-pointer hover:text-white" onClick={() => handleSort('name')}>
                  <div className="flex items-center gap-2">Name <ArrowUpDown size={14} /></div>
                </th>
                <th>Location</th>
                <th>Category</th>
                <th className="cursor-pointer hover:text-white" onClick={() => handleSort('rate')}>
                  <div className="flex items-center gap-2">Rating <ArrowUpDown size={14} /></div>
                </th>
                <th className="cursor-pointer hover:text-white" onClick={() => handleSort('votes')}>
                  <div className="flex items-center gap-2">Votes <ArrowUpDown size={14} /></div>
                </th>
                <th>Cost (for 2)</th>
                <th>Online</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="7" className="p-0">
                    <div className="p-12"><TableSkeleton /></div>
                  </td>
                </tr>
              ) : restaurants.length === 0 ? (
                <tr>
                  <td colSpan="7" className="p-0">
                    <div className="p-12"><EmptyState /></div>
                  </td>
                </tr>
              ) : (
                restaurants.map((res, idx) => (
                  <tr key={idx} className="hover:bg-slate-800/30 transition-colors">
                    <td className="font-bold text-white">{res.name}</td>
                    <td className="text-slate-400">
                      <div className="flex items-center gap-1.5">
                        <MapPin size={14} className="text-slate-500" />
                        {res.location}
                      </div>
                    </td>
                    <td>
                      <span className="px-2 py-1 rounded-md bg-slate-800 text-slate-300 text-[10px] font-bold uppercase tracking-wider">
                        {res.type}
                      </span>
                    </td>
                    <td>
                      <div className="flex items-center gap-1 text-amber-400 font-bold">
                        <Star size={14} fill="currentColor" />
                        {res.rate || 'N/A'}
                      </div>
                    </td>
                    <td className="text-slate-300">{res.votes.toLocaleString()}</td>
                    <td className="text-slate-300 font-medium">{formatCurrency(res.cost)}</td>
                    <td>
                      <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        res.online_order === 'Yes' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-slate-800 text-slate-500'
                      }`}>
                        {res.online_order === 'Yes' ? 'Available' : 'Dine-in Only'}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="p-4 border-t border-slate-800 flex items-center justify-between bg-slate-900/50">
          <div className="text-sm text-slate-500">
            Showing <span className="text-slate-300">{(params.page - 1) * params.per_page + 1}</span> to <span className="text-slate-300">{Math.min(params.page * params.per_page, meta.total)}</span> of <span className="text-slate-300">{meta.total}</span> restaurants
          </div>
          <div className="flex gap-2">
            <button 
              disabled={params.page === 1}
              onClick={() => setParams(p => ({ ...p, page: p.page - 1 }))}
              className="p-2 rounded-lg bg-slate-800 text-slate-400 disabled:opacity-30 hover:bg-slate-700 transition-colors"
            >
              <ChevronLeft size={20} />
            </button>
            <div className="flex items-center px-4 rounded-lg bg-slate-800 text-white text-sm font-bold">
              {params.page} / {meta.total_pages}
            </div>
            <button 
              disabled={params.page === meta.total_pages}
              onClick={() => setParams(p => ({ ...p, page: p.page + 1 }))}
              className="p-2 rounded-lg bg-slate-800 text-slate-400 disabled:opacity-30 hover:bg-slate-700 transition-colors"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Table;
