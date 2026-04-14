import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Plus, Search, Eye, Edit, Trash2, ListChecks, MapPin, Car, Tag } from 'lucide-react';
import { useData } from '../context/DataContext';

const STATUS_COLORS = {
  'Active': 'badge-green',
  'Pending': 'badge-yellow',
  'Cancelled': 'badge-red',
};

const TYPES = ['All', 'Sedan', 'SUV', 'Pickup Truck', 'Luxury', 'Electric', 'Motorcycle'];

export default function Listings() {
  const { listings, deleteListing } = useData();
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('All');
  const [confirmDelete, setConfirmDelete] = useState(null);

  const filtered = listings.filter((l) => {
    const matchSearch =
      l.id.toLowerCase().includes(search.toLowerCase()) ||
      l.title.toLowerCase().includes(search.toLowerCase()) ||
      l.vehicle.toLowerCase().includes(search.toLowerCase()) ||
      l.origin.toLowerCase().includes(search.toLowerCase()) ||
      l.destination.toLowerCase().includes(search.toLowerCase());
    const matchType = typeFilter === 'All' || l.type === typeFilter;
    return matchSearch && matchType;
  });

  return (
    <div className="p-4 lg:p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Listings</h1>
          <p className="text-gray-500 text-sm mt-0.5">Vehicle transport listings marketplace</p>
        </div>
        <Link to="/listings/new" className="btn-primary flex items-center gap-2 text-sm w-fit">
          <Plus className="w-4 h-4" /> Post Listing
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        {['Active', 'Pending', 'Cancelled'].map((s) => (
          <div key={s} className="card text-center py-4">
            <p className="text-2xl font-bold text-gray-900">{listings.filter((l) => l.status === s).length}</p>
            <p className="text-sm text-gray-500 mt-1">{s}</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="card p-4">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search listings..." className="input-field pl-9" />
          </div>
          <div className="flex gap-2 flex-wrap">
            {TYPES.map((t) => (
              <button
                key={t}
                onClick={() => setTypeFilter(t)}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors border ${
                  typeFilter === t ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-gray-600 border-gray-200 hover:border-blue-400'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>
        <p className="text-sm text-gray-500 mt-3">{filtered.length} listings found</p>
      </div>

      {/* Listings grid */}
      {filtered.length === 0 ? (
        <div className="card text-center py-16">
          <ListChecks className="w-12 h-12 text-gray-300 mx-auto mb-3" />
          <p className="text-gray-500">No listings found</p>
          <Link to="/listings/new" className="text-blue-600 text-sm mt-1 inline-block">Post your first listing</Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map((listing) => (
            <div key={listing.id} className="card hover:shadow-md transition-shadow group">
              {/* Image placeholder */}
              <div className="h-36 bg-gradient-to-br from-blue-50 to-slate-100 rounded-xl mb-4 flex items-center justify-center relative overflow-hidden">
                <Car className="w-16 h-16 text-blue-200" />
                <div className="absolute top-2 right-2">
                  <span className={STATUS_COLORS[listing.status] || 'badge-gray'}>{listing.status}</span>
                </div>
                <div className="absolute bottom-2 left-2">
                  <span className="badge-gray text-xs">{listing.type}</span>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-semibold text-gray-900 text-sm leading-tight">{listing.title}</h3>
                  <span className="text-xs text-gray-400 flex-shrink-0">{listing.id}</span>
                </div>
                <div className="flex items-center gap-1 text-xs text-gray-500">
                  <MapPin className="w-3 h-3" />
                  {listing.origin} → {listing.destination}
                </div>
                <div className="flex items-center gap-1 text-xs text-gray-500">
                  <Tag className="w-3 h-3" />
                  {listing.year} {listing.vehicle}
                </div>
                {listing.description && (
                  <p className="text-xs text-gray-400 line-clamp-2">{listing.description}</p>
                )}
                <div className="flex items-center justify-between pt-2 border-t border-gray-100">
                  <span className="text-lg font-bold text-blue-600">{listing.price}</span>
                  <div className="flex items-center gap-1">
                    <button onClick={() => navigate(`/listings/${listing.id}`)} className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                      <Eye className="w-4 h-4" />
                    </button>
                    <button onClick={() => navigate(`/listings/${listing.id}/edit`)} className="p-1.5 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors">
                      <Edit className="w-4 h-4" />
                    </button>
                    <button onClick={() => setConfirmDelete(listing.id)} className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <p className="text-xs text-gray-400">Posted by {listing.postedBy} · {listing.postedAt}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {confirmDelete && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-xl p-6 max-w-sm w-full">
            <h3 className="font-bold text-gray-900 text-lg mb-2">Delete Listing?</h3>
            <p className="text-gray-500 text-sm mb-5">Listing <strong>{confirmDelete}</strong> will be permanently removed.</p>
            <div className="flex gap-3">
              <button onClick={() => setConfirmDelete(null)} className="btn-secondary flex-1">Cancel</button>
              <button onClick={() => { deleteListing(confirmDelete); setConfirmDelete(null); }} className="btn-danger flex-1">Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
