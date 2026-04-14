import React, { useState } from 'react';
import { User, Mail, Building2, Shield, Save, LogOut, Truck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { useData } from '../context/DataContext';

export default function Profile() {
  const { user, logout } = useAuth();
  const { loads, orders } = useData();
  const navigate = useNavigate();
  const [saved, setSaved] = useState(false);

  const userLoads = loads.length;
  const userOrders = orders.length;
  const completedLoads = loads.filter((l) => l.status === 'Delivered').length;

  const handleSave = async (e) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="p-4 lg:p-6 max-w-2xl mx-auto space-y-5">
      <h1 className="text-2xl font-bold text-gray-900">Profile & Settings</h1>

      {/* Profile card */}
      <div className="card flex items-center gap-5">
        <div className="w-20 h-20 bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl flex items-center justify-center text-white text-3xl font-bold flex-shrink-0 shadow-lg">
          {user?.avatar}
        </div>
        <div>
          <h2 className="text-xl font-bold text-gray-900">{user?.name}</h2>
          <p className="text-gray-500 text-sm">{user?.email}</p>
          <div className="flex items-center gap-2 mt-2">
            <span className="badge-blue">{user?.role}</span>
            <span className="text-xs text-gray-400">{user?.company}</span>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        <div className="card text-center py-4">
          <p className="text-2xl font-bold text-blue-600">{userLoads}</p>
          <p className="text-xs text-gray-500 mt-1">Total Loads</p>
        </div>
        <div className="card text-center py-4">
          <p className="text-2xl font-bold text-green-600">{completedLoads}</p>
          <p className="text-xs text-gray-500 mt-1">Delivered</p>
        </div>
        <div className="card text-center py-4">
          <p className="text-2xl font-bold text-purple-600">{userOrders}</p>
          <p className="text-xs text-gray-500 mt-1">Orders</p>
        </div>
      </div>

      {/* Edit form */}
      <form onSubmit={handleSave} className="card space-y-4">
        <div className="flex items-center gap-2 mb-1">
          <User className="w-5 h-5 text-blue-600" />
          <h3 className="font-semibold text-gray-900">Personal Information</h3>
        </div>

        {saved && (
          <div className="p-3 bg-green-50 border border-green-200 text-green-700 rounded-xl text-sm">
            ✓ Settings saved successfully
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Full Name</label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input defaultValue={user?.name} className="input-field pl-9" placeholder="Full name" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Email</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input defaultValue={user?.email} type="email" className="input-field pl-9" placeholder="Email" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Company</label>
            <div className="relative">
              <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input defaultValue={user?.company} className="input-field pl-9" placeholder="Company name" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Role</label>
            <div className="relative">
              <Shield className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input defaultValue={user?.role} readOnly className="input-field pl-9 bg-gray-50 cursor-not-allowed" />
            </div>
          </div>
        </div>

        <div className="flex justify-end">
          <button type="submit" className="btn-primary flex items-center gap-2">
            <Save className="w-4 h-4" /> Save Changes
          </button>
        </div>
      </form>

      {/* Password */}
      <div className="card space-y-4">
        <div className="flex items-center gap-2 mb-1">
          <Shield className="w-5 h-5 text-blue-600" />
          <h3 className="font-semibold text-gray-900">Change Password</h3>
        </div>
        <div className="space-y-3">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Current Password</label>
            <input type="password" className="input-field" placeholder="••••••••" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">New Password</label>
            <input type="password" className="input-field" placeholder="••••••••" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Confirm New Password</label>
            <input type="password" className="input-field" placeholder="••••••••" />
          </div>
        </div>
        <div className="flex justify-end">
          <button className="btn-primary flex items-center gap-2">
            <Save className="w-4 h-4" /> Update Password
          </button>
        </div>
      </div>

      {/* Danger zone */}
      <div className="card border-red-200">
        <h3 className="font-semibold text-red-600 mb-3">Danger Zone</h3>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-800">Sign out of your account</p>
            <p className="text-xs text-gray-500">You will be redirected to the login page.</p>
          </div>
          <button onClick={handleLogout} className="btn-danger flex items-center gap-2 text-sm">
            <LogOut className="w-4 h-4" /> Sign Out
          </button>
        </div>
      </div>
    </div>
  );
}
