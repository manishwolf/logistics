import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { DataProvider } from './context/DataContext';
import Layout from './components/Layout';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Loads from './pages/Loads';
import LoadForm from './pages/LoadForm';
import LoadDetail from './pages/LoadDetail';
import Orders from './pages/Orders';
import OrderForm from './pages/OrderForm';
import Listings from './pages/Listings';
import ListingForm from './pages/ListingForm';
import Tracking from './pages/Tracking';
import Profile from './pages/Profile';

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="flex flex-col items-center gap-4">
          <svg className="animate-spin h-10 w-10 text-blue-600" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
          <p className="text-gray-500 text-sm">Loading LogiTrans...</p>
        </div>
      </div>
    );
  }
  return user ? children : <Navigate to="/login" replace />;
};

const AppRoutes = () => {
  const { user } = useAuth();
  return (
    <Routes>
      <Route path="/login" element={user ? <Navigate to="/dashboard" replace /> : <Login />} />
      <Route path="/register" element={user ? <Navigate to="/dashboard" replace /> : <Register />} />

      <Route path="/" element={<ProtectedRoute><Layout><Dashboard /></Layout></ProtectedRoute>} />
      <Route path="/dashboard" element={<ProtectedRoute><Layout><Dashboard /></Layout></ProtectedRoute>} />

      <Route path="/loads" element={<ProtectedRoute><Layout><Loads /></Layout></ProtectedRoute>} />
      <Route path="/loads/new" element={<ProtectedRoute><Layout><LoadForm /></Layout></ProtectedRoute>} />
      <Route path="/loads/:id" element={<ProtectedRoute><Layout><LoadDetail /></Layout></ProtectedRoute>} />
      <Route path="/loads/:id/edit" element={<ProtectedRoute><Layout><LoadForm /></Layout></ProtectedRoute>} />

      <Route path="/orders" element={<ProtectedRoute><Layout><Orders /></Layout></ProtectedRoute>} />
      <Route path="/orders/new" element={<ProtectedRoute><Layout><OrderForm /></Layout></ProtectedRoute>} />
      <Route path="/orders/:id" element={<ProtectedRoute><Layout><Orders /></Layout></ProtectedRoute>} />
      <Route path="/orders/:id/edit" element={<ProtectedRoute><Layout><OrderForm /></Layout></ProtectedRoute>} />

      <Route path="/listings" element={<ProtectedRoute><Layout><Listings /></Layout></ProtectedRoute>} />
      <Route path="/listings/new" element={<ProtectedRoute><Layout><ListingForm /></Layout></ProtectedRoute>} />
      <Route path="/listings/:id" element={<ProtectedRoute><Layout><Listings /></Layout></ProtectedRoute>} />
      <Route path="/listings/:id/edit" element={<ProtectedRoute><Layout><ListingForm /></Layout></ProtectedRoute>} />

      <Route path="/tracking" element={<ProtectedRoute><Layout><Tracking /></Layout></ProtectedRoute>} />
      <Route path="/profile" element={<ProtectedRoute><Layout><Profile /></Layout></ProtectedRoute>} />
      <Route path="/settings" element={<ProtectedRoute><Layout><Profile /></Layout></ProtectedRoute>} />

      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
};

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <DataProvider>
          <AppRoutes />
        </DataProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
