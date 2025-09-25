import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import Layout from './components/Layout';
import Home from './pages/Home';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Services from './pages/Services';
import PropertyCare from './pages/PropertyCare';
import ParentalCare from './pages/ParentalCare';
import TravelServices from './pages/TravelServices';
import RequestService from './pages/RequestService';
import Profile from './pages/Profile';
import Scheduling from './pages/Scheduling';
import Checkout from './pages/Checkout';
import OrderConfirmation from './pages/OrderConfirmation';
import {useAuth } from './contexts/AuthContext';

function App() {
  return (
    <AuthProvider>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/services" element={<Services />} />
          <Route path="/property-care" element={<PropertyCare />} />
          <Route path="/parental-care" element={<ProtectedRoute allowedRoles={['admin','parental_team']}><ParentalCare /></ProtectedRoute>} />
          <Route path="/travel-services" element={<ProtectedRoute allowedRoles={['admin','travelling']}><TravelServices /></ProtectedRoute>} />
          <Route path="/request-service" element={<RequestService />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/scheduling" element={<Scheduling />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/order-confirmation" element={<OrderConfirmation />} />
        </Routes>
      </Layout>
    </AuthProvider>
  );
}
const ProtectedRoute = ({ allowedRoles, children }) => {
  const { user, role } = useAuth();

  if (!user) return <Navigate to="/login" />;

  if (!allowedRoles.includes(role)) return <Navigate to="/unauthorized" />;

  return children;
};


export default App;
