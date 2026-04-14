import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Plus, Search, Filter, Truck, MapPin, Calendar, DollarSign,
  Eye, Edit, Trash2, ChevronRight, Package,
} from 'lucide-react';
import { useData } from '../context/DataContext';

const STATUS_COLORS = {
  'In Transit': 'badge-blue',
  'Delivered': 'badge-green',
  'Pending': 'badge-yellow',
  'Cancelled': 'badge-red',
};

const STATUSES = ['All', 'Pending', 'In Transit', 'Delivered', 'Cancelled'];

export default function Loads() {
  const { loads, deleteLoad } = useData();
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [confirmDelete, setConfirmDelete] = useState(null);

  const filtered = loads.filter((l) => {
    const matchSearch =
      l.id.toLowerCase().includes(search.toLowerCase()) ||
      l.vehicle.toLowerCase().includes(search.toLowerCase()) ||
      l.origin.toLowerCase().includes(search.toLowerCase()) ||
      l.destination.toLowerCase().includes(search.toLowerCase()) ||
      l.carrier.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === 'All' || l.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const handleDelete = (id) => {
    deleteLoad(id);
    setConfirmDelete(null);
  };

  return (
    <div className="p-4 lg:p-6 space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Loads</h1>
          <p className="text-gray-500 text-sm mt-0.5">Manage vehicle transport loads</p>
        </div>
        <Link to="/loads/new" className="btn-primary flex items-center gap-2 text-sm w-fit">
          <Plus className="w-4 h-4" /> Create Load
        </Link>
      </div>

      {/* Filters */}
      <div className="card p-4">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search loads by ID, vehicle, route..."
              className="input-field pl-9"
            />
          </div>
          <div className="flex gap-2 flex-wrap">
            {STATUSES.map((s) => (
              <button
                key={s}
                onClick={() => setStatusFilter(s)}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors border ${
                  statusFilter === s
                    ? 'bg-blue-600 text-white border-blue-600'
                    : 'bg-white text-gray-600 border-gray-200 hover:border-blue-400'
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
        <p className="text-sm text-gray-500 mt-3">{filtered.length} loads found</p>
      </div>

      {/* Table (desktop) */}
      <div className="card p-0 overflow-hidden hidden md:block">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              {['Load ID', 'Vehicle', 'Route', 'Carrier', 'Pickup Date', 'Rate', 'Status', ''].map((h) => (
                <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filtered.map((load) => (
              <tr key={load.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-4 py-3">
                  <span className="font-semibold text-blue-600 text-sm">{load.id}</span>
                </td>
                <td className="px-4 py-3">
                  <p className="text-sm font-medium text-gray-900">{load.vehicle}</p>
                  <p className="text-xs text-gray-400">VIN: {load.vin?.slice(-8)}</p>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-1 text-sm text-gray-600">
                    <MapPin className="w-3 h-3 text-gray-400 flex-shrink-0" />
                    <span className="truncate max-w-[160px]">{load.origin}</span>
                  </div>
                  <div className="flex items-center gap-1 text-sm text-gray-600 mt-0.5">
                    <ChevronRight className="w-3 h-3 text-gray-400 flex-shrink-0" />
                    <span className="truncate max-w-[160px]">{load.destination}</span>
                  </div>
                </td>
                <td className="px-4 py-3 text-sm text-gray-600">{load.carrier}</td>
                <td className="px-4 py-3 text-sm text-gray-600">{load.pickupDate}</td>
                <td className="px-4 py-3 text-sm font-semibold text-gray-900">{load.rate}</td>
                <td className="px-4 py-3">
                  <span className={STATUS_COLORS[load.status] || 'badge-gray'}>{load.status}</span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <button onClick={() => navigate(`/loads/${load.id}`)} className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors" title="View">
                      <Eye className="w-4 h-4" />
                    </button>
                    <button onClick={() => navigate(`/loads/${load.id}/edit`)} className="p-1.5 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors" title="Edit">
                      <Edit className="w-4 h-4" />
                    </button>
                    <button onClick={() => setConfirmDelete(load.id)} className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors" title="Delete">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <div className="text-center py-16">
            <Package className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500">No loads found</p>
            <Link to="/loads/new" className="text-blue-600 text-sm mt-1 inline-block">Create your first load</Link>
          </div>
        )}
      </div>

      {/* Cards (mobile) */}
      <div className="grid gap-3 md:hidden">
        {filtered.map((load) => (
          <div key={load.id} className="card">
            <div className="flex items-start justify-between mb-2">
              <div>
                <span className="font-bold text-blue-600 text-sm">{load.id}</span>
                <p className="font-semibold text-gray-900 text-sm mt-0.5">{load.vehicle}</p>
              </div>
              <span className={STATUS_COLORS[load.status] || 'badge-gray'}>{load.status}</span>
            </div>
            <div className="flex items-center gap-1 text-xs text-gray-500 mb-1">
              <MapPin className="w-3 h-3" />
              {load.origin} → {load.destination}
            </div>
            <div className="flex items-center justify-between mt-3">
              <p className="font-bold text-gray-900">{load.rate}</p>
              <div className="flex gap-2">
                <button onClick={() => navigate(`/loads/${load.id}`)} className="p-1.5 text-gray-400 hover:text-blue-600 rounded-lg">
                  <Eye className="w-4 h-4" />
                </button>
                <button onClick={() => navigate(`/loads/${load.id}/edit`)} className="p-1.5 text-gray-400 hover:text-green-600 rounded-lg">
                  <Edit className="w-4 h-4" />
                </button>
                <button onClick={() => setConfirmDelete(load.id)} className="p-1.5 text-gray-400 hover:text-red-600 rounded-lg">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Delete confirmation modal */}
      {confirmDelete && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-xl p-6 max-w-sm w-full">
            <h3 className="font-bold text-gray-900 text-lg mb-2">Delete Load?</h3>
            <p className="text-gray-500 text-sm mb-5">This action cannot be undone. Load <strong>{confirmDelete}</strong> will be permanently removed.</p>
            <div className="flex gap-3">
              <button onClick={() => setConfirmDelete(null)} className="btn-secondary flex-1">Cancel</button>
              <button onClick={() => handleDelete(confirmDelete)} className="btn-danger flex-1">Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
