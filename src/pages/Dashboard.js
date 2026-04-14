import React from 'react';
import { Link } from 'react-router-dom';
import {
  Package, ClipboardList, ListChecks, TrendingUp, Truck, CheckCircle,
  Clock, XCircle, ArrowRight, MapPin, DollarSign, Users, Activity,
} from 'lucide-react';
import { useData } from '../context/DataContext';
import { useAuth } from '../context/AuthContext';

const StatCard = ({ icon: Icon, label, value, change, color }) => (
  <div className="card flex items-start gap-4">
    <div className={`w-12 h-12 ${color} rounded-xl flex items-center justify-center flex-shrink-0`}>
      <Icon className="w-6 h-6 text-white" />
    </div>
    <div className="flex-1 min-w-0">
      <p className="text-sm text-gray-500">{label}</p>
      <p className="text-2xl font-bold text-gray-900 mt-0.5">{value}</p>
      {change && <p className="text-xs text-green-600 mt-1 font-medium">{change}</p>}
    </div>
  </div>
);

const statusBadge = (status) => {
  const map = {
    'In Transit': 'badge-blue',
    'Delivered': 'badge-green',
    'Pending': 'badge-yellow',
    'Cancelled': 'badge-red',
    'Active': 'badge-blue',
    'Completed': 'badge-green',
  };
  return <span className={map[status] || 'badge-gray'}>{status}</span>;
};

export default function Dashboard() {
  const { loads, orders, listings } = useData();
  const { user } = useAuth();

  const stats = {
    totalLoads: loads.length,
    inTransit: loads.filter((l) => l.status === 'In Transit').length,
    delivered: loads.filter((l) => l.status === 'Delivered').length,
    pending: loads.filter((l) => l.status === 'Pending').length,
    totalOrders: orders.length,
    activeOrders: orders.filter((o) => o.status === 'Active').length,
    revenue: orders
      .filter((o) => o.paymentStatus === 'Paid')
      .reduce((acc, o) => acc + parseInt(o.total.replace(/[^0-9]/g, '')), 0),
    listings: listings.filter((l) => l.status === 'Active').length,
  };

  const recentLoads = loads.slice(0, 5);
  const recentOrders = orders.slice(0, 4);

  return (
    <div className="p-4 lg:p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Welcome back, {user?.name?.split(' ')[0]}!</h1>
          <p className="text-gray-500 text-sm mt-1">Here's what's happening with your fleet today.</p>
        </div>
        <div className="hidden sm:flex gap-2">
          <Link to="/loads/new" className="btn-primary flex items-center gap-2 text-sm">
            <Package className="w-4 h-4" /> New Load
          </Link>
          <Link to="/orders/new" className="btn-secondary flex items-center gap-2 text-sm">
            <ClipboardList className="w-4 h-4" /> New Order
          </Link>
        </div>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={Package} label="Total Loads" value={stats.totalLoads} change="↑ 12% this month" color="bg-blue-600" />
        <StatCard icon={Truck} label="In Transit" value={stats.inTransit} color="bg-orange-500" />
        <StatCard icon={CheckCircle} label="Delivered" value={stats.delivered} change="↑ 8% this week" color="bg-green-600" />
        <StatCard icon={DollarSign} label="Revenue" value={`$${stats.revenue.toLocaleString()}`} change="Paid orders" color="bg-purple-600" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <StatCard icon={ClipboardList} label="Total Orders" value={stats.totalOrders} color="bg-indigo-600" />
        <StatCard icon={Activity} label="Active Orders" value={stats.activeOrders} color="bg-cyan-600" />
        <StatCard icon={ListChecks} label="Active Listings" value={stats.listings} color="bg-teal-600" />
      </div>

      {/* Status breakdown */}
      <div className="card">
        <h3 className="font-semibold text-gray-900 mb-4">Load Status Overview</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { label: 'In Transit', count: stats.inTransit, icon: Truck, color: 'text-blue-600 bg-blue-50' },
            { label: 'Delivered', count: stats.delivered, icon: CheckCircle, color: 'text-green-600 bg-green-50' },
            { label: 'Pending', count: stats.pending, icon: Clock, color: 'text-yellow-600 bg-yellow-50' },
            { label: 'Cancelled', count: loads.filter((l) => l.status === 'Cancelled').length, icon: XCircle, color: 'text-red-600 bg-red-50' },
          ].map(({ label, count, icon: Icon, color }) => (
            <div key={label} className="flex items-center gap-3 p-3 rounded-xl border border-gray-100">
              <div className={`w-10 h-10 rounded-xl ${color} flex items-center justify-center`}>
                <Icon className="w-5 h-5" />
              </div>
              <div>
                <p className="text-lg font-bold text-gray-900">{count}</p>
                <p className="text-xs text-gray-500">{label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent loads & orders */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Recent Loads */}
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-900">Recent Loads</h3>
            <Link to="/loads" className="text-sm text-blue-600 hover:text-blue-700 flex items-center gap-1">
              View all <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
          <div className="space-y-3">
            {recentLoads.map((load) => (
              <div key={load.id} className="flex items-start gap-3 p-3 rounded-xl hover:bg-gray-50 transition-colors">
                <div className="w-9 h-9 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Truck className="w-4 h-4 text-blue-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-semibold text-gray-800 truncate">{load.id}</p>
                    {statusBadge(load.status)}
                  </div>
                  <p className="text-xs text-gray-500 mt-0.5 truncate">{load.vehicle}</p>
                  <div className="flex items-center gap-1 mt-1 text-xs text-gray-400">
                    <MapPin className="w-3 h-3" />
                    <span className="truncate">{load.origin} → {load.destination}</span>
                  </div>
                </div>
                <p className="text-sm font-semibold text-gray-900 flex-shrink-0">{load.rate}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Orders */}
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-900">Recent Orders</h3>
            <Link to="/orders" className="text-sm text-blue-600 hover:text-blue-700 flex items-center gap-1">
              View all <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
          <div className="space-y-3">
            {recentOrders.map((order) => (
              <div key={order.id} className="flex items-start gap-3 p-3 rounded-xl hover:bg-gray-50 transition-colors">
                <div className="w-9 h-9 bg-purple-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <ClipboardList className="w-4 h-4 text-purple-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-semibold text-gray-800 truncate">{order.id}</p>
                    {statusBadge(order.status)}
                  </div>
                  <p className="text-xs text-gray-500 mt-0.5 truncate">{order.customer}</p>
                  <p className="text-xs text-gray-400 mt-0.5 truncate">{order.vehicle}</p>
                </div>
                <div className="text-right flex-shrink-0">
                  <p className="text-sm font-semibold text-gray-900">{order.total}</p>
                  <span className={order.paymentStatus === 'Paid' ? 'badge-green text-xs' : 'badge-yellow text-xs'}>
                    {order.paymentStatus}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick actions */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Link to="/loads/new" className="card hover:shadow-md transition-shadow group cursor-pointer border-2 border-dashed border-blue-200 hover:border-blue-400 flex flex-col items-center gap-3 py-8 text-center">
          <div className="w-12 h-12 bg-blue-100 group-hover:bg-blue-600 rounded-xl flex items-center justify-center transition-colors">
            <Package className="w-6 h-6 text-blue-600 group-hover:text-white transition-colors" />
          </div>
          <div>
            <p className="font-semibold text-gray-800">Create Load</p>
            <p className="text-xs text-gray-500 mt-1">Add a new vehicle transport load</p>
          </div>
        </Link>
        <Link to="/orders/new" className="card hover:shadow-md transition-shadow group cursor-pointer border-2 border-dashed border-purple-200 hover:border-purple-400 flex flex-col items-center gap-3 py-8 text-center">
          <div className="w-12 h-12 bg-purple-100 group-hover:bg-purple-600 rounded-xl flex items-center justify-center transition-colors">
            <ClipboardList className="w-6 h-6 text-purple-600 group-hover:text-white transition-colors" />
          </div>
          <div>
            <p className="font-semibold text-gray-800">Create Order</p>
            <p className="text-xs text-gray-500 mt-1">Place a new customer order</p>
          </div>
        </Link>
        <Link to="/listings/new" className="card hover:shadow-md transition-shadow group cursor-pointer border-2 border-dashed border-teal-200 hover:border-teal-400 flex flex-col items-center gap-3 py-8 text-center">
          <div className="w-12 h-12 bg-teal-100 group-hover:bg-teal-600 rounded-xl flex items-center justify-center transition-colors">
            <ListChecks className="w-6 h-6 text-teal-600 group-hover:text-white transition-colors" />
          </div>
          <div>
            <p className="font-semibold text-gray-800">Post Listing</p>
            <p className="text-xs text-gray-500 mt-1">Post a vehicle transport listing</p>
          </div>
        </Link>
      </div>
    </div>
  );
}
