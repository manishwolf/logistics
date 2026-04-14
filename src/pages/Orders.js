import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Plus, Search, Eye, Edit, Trash2, ClipboardList, Phone, Mail } from 'lucide-react';
import { useData } from '../context/DataContext';

const STATUS_COLORS = {
  'Active': 'badge-blue',
  'Completed': 'badge-green',
  'Pending': 'badge-yellow',
  'Cancelled': 'badge-red',
};

const STATUSES = ['All', 'Pending', 'Active', 'Completed', 'Cancelled'];

export default function Orders() {
  const { orders, deleteOrder } = useData();
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [confirmDelete, setConfirmDelete] = useState(null);

  const filtered = orders.filter((o) => {
    const matchSearch =
      o.id.toLowerCase().includes(search.toLowerCase()) ||
      o.customer.toLowerCase().includes(search.toLowerCase()) ||
      o.vehicle.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === 'All' || o.status === statusFilter;
    return matchSearch && matchStatus;
  });

  return (
    <div className="p-4 lg:p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Orders</h1>
          <p className="text-gray-500 text-sm mt-0.5">Manage customer transport orders</p>
        </div>
        <Link to="/orders/new" className="btn-primary flex items-center gap-2 text-sm w-fit">
          <Plus className="w-4 h-4" /> Create Order
        </Link>
      </div>

      <div className="card p-4">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search orders..." className="input-field pl-9" />
          </div>
          <div className="flex gap-2 flex-wrap">
            {STATUSES.map((s) => (
              <button
                key={s}
                onClick={() => setStatusFilter(s)}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors border ${
                  statusFilter === s ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-gray-600 border-gray-200 hover:border-blue-400'
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
        <p className="text-sm text-gray-500 mt-3">{filtered.length} orders found</p>
      </div>

      {/* Table */}
      <div className="card p-0 overflow-hidden hidden md:block">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              {['Order ID', 'Customer', 'Vehicle', 'Route', 'Delivery Date', 'Total', 'Payment', 'Status', ''].map((h) => (
                <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filtered.map((order) => (
              <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-4 py-3">
                  <span className="font-semibold text-purple-600 text-sm">{order.id}</span>
                  <p className="text-xs text-gray-400">{order.createdAt}</p>
                </td>
                <td className="px-4 py-3">
                  <p className="text-sm font-medium text-gray-900">{order.customer}</p>
                  <div className="flex items-center gap-1 text-xs text-gray-400 mt-0.5">
                    <Mail className="w-3 h-3" />{order.email}
                  </div>
                </td>
                <td className="px-4 py-3 text-sm text-gray-600">{order.vehicle}</td>
                <td className="px-4 py-3 text-sm text-gray-500">
                  <p className="truncate max-w-[140px]">{order.origin}</p>
                  <p className="truncate max-w-[140px] text-gray-400">→ {order.destination}</p>
                </td>
                <td className="px-4 py-3 text-sm text-gray-600">{order.estimatedDelivery}</td>
                <td className="px-4 py-3 text-sm font-semibold text-gray-900">{order.total}</td>
                <td className="px-4 py-3">
                  <span className={order.paymentStatus === 'Paid' ? 'badge-green' : 'badge-yellow'}>
                    {order.paymentStatus}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <span className={STATUS_COLORS[order.status] || 'badge-gray'}>{order.status}</span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <button onClick={() => navigate(`/orders/${order.id}`)} className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                      <Eye className="w-4 h-4" />
                    </button>
                    <button onClick={() => navigate(`/orders/${order.id}/edit`)} className="p-1.5 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors">
                      <Edit className="w-4 h-4" />
                    </button>
                    <button onClick={() => setConfirmDelete(order.id)} className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors">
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
            <ClipboardList className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500">No orders found</p>
            <Link to="/orders/new" className="text-blue-600 text-sm mt-1 inline-block">Create your first order</Link>
          </div>
        )}
      </div>

      {/* Mobile cards */}
      <div className="grid gap-3 md:hidden">
        {filtered.map((order) => (
          <div key={order.id} className="card">
            <div className="flex items-start justify-between mb-2">
              <div>
                <span className="font-bold text-purple-600 text-sm">{order.id}</span>
                <p className="font-semibold text-gray-900 text-sm mt-0.5">{order.customer}</p>
              </div>
              <span className={STATUS_COLORS[order.status] || 'badge-gray'}>{order.status}</span>
            </div>
            <p className="text-xs text-gray-500">{order.vehicle}</p>
            <div className="flex items-center justify-between mt-3">
              <div>
                <p className="font-bold text-gray-900">{order.total}</p>
                <span className={order.paymentStatus === 'Paid' ? 'badge-green text-xs' : 'badge-yellow text-xs'}>{order.paymentStatus}</span>
              </div>
              <div className="flex gap-2">
                <button onClick={() => navigate(`/orders/${order.id}`)} className="p-1.5 text-gray-400 hover:text-blue-600 rounded-lg"><Eye className="w-4 h-4" /></button>
                <button onClick={() => navigate(`/orders/${order.id}/edit`)} className="p-1.5 text-gray-400 hover:text-green-600 rounded-lg"><Edit className="w-4 h-4" /></button>
                <button onClick={() => setConfirmDelete(order.id)} className="p-1.5 text-gray-400 hover:text-red-600 rounded-lg"><Trash2 className="w-4 h-4" /></button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {confirmDelete && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-xl p-6 max-w-sm w-full">
            <h3 className="font-bold text-gray-900 text-lg mb-2">Delete Order?</h3>
            <p className="text-gray-500 text-sm mb-5">Order <strong>{confirmDelete}</strong> will be permanently deleted.</p>
            <div className="flex gap-3">
              <button onClick={() => setConfirmDelete(null)} className="btn-secondary flex-1">Cancel</button>
              <button onClick={() => { deleteOrder(confirmDelete); setConfirmDelete(null); }} className="btn-danger flex-1">Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
