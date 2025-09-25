import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../contexts/AuthContext';
import * as FiIcons from 'react-icons/fi';
import SafeIcon from '../common/SafeIcon';

const { 
  FiHome, FiHeart, FiMapPin, FiPlus, FiClock, FiCheckCircle, FiAlertCircle, 
  FiTrendingUp, FiCalendar, FiPhone 
} = FiIcons;

const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [activeRequests, setActiveRequests] = useState([]);
  const [recentActivity, setRecentActivity] = useState([]);
  const [upcomingAppointments, setUpcomingAppointments] = useState([]);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    // Mock data for active requests
    setActiveRequests([
      {
        id: 1,
        type: 'Property Care',
        title: 'Monthly Property Inspection',
        status: 'In Progress',
        assignedTo: 'Ravi Kumar',
        dueDate: '2024-01-15',
        icon: FiHome
      },
      {
        id: 2,
        type: 'Parental Care',
        title: 'Medical Checkup Assistance',
        status: 'Scheduled',
        assignedTo: 'Dr. Priya Sharma',
        dueDate: '2024-01-18',
        icon: FiHeart
      },
      {
        id: 3,
        type: 'Travel Services',
        title: 'Airport Pickup Arrangement',
        status: 'Confirmed',
        assignedTo: 'Mumbai Travel Team',
        dueDate: '2024-01-20',
        icon: FiMapPin
      }
    ]);

    // Mock data for recent activity
    setRecentActivity([
      {
        id: 1,
        action: 'Property inspection completed',
        date: '2024-01-10',
        type: 'success'
      },
      {
        id: 2,
        action: 'Parent health report shared',
        date: '2024-01-08',
        type: 'info'
      },
      {
        id: 3,
        action: 'Travel booking confirmed',
        date: '2024-01-05',
        type: 'success'
      },
      {
        id: 4,
        action: 'Maintenance issue reported',
        date: '2024-01-03',
        type: 'warning'
      }
    ]);

    // Mock data for upcoming appointments
    setUpcomingAppointments([
      {
        id: 1,
        title: 'Property Inspection',
        date: new Date(2024, 0, 15, 10, 0),
        type: 'property-care'
      },
      {
        id: 2,
        title: 'Parent Health Checkup',
        date: new Date(2024, 0, 18, 14, 30),
        type: 'parental-care'
      },
      {
        id: 3,
        title: 'Airport Pickup',
        date: new Date(2024, 0, 20, 8, 0),
        type: 'travel-services'
      }
    ]);
  }, [user, navigate]);

  if (!user) {
    return null;
  }

  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case 'completed':
        return 'text-green-600 bg-green-100';
      case 'in progress':
        return 'text-blue-600 bg-blue-100';
      case 'scheduled':
        return 'text-yellow-600 bg-yellow-100';
      case 'confirmed':
        return 'text-green-600 bg-green-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  const getActivityIcon = (type) => {
    switch (type) {
      case 'success': return FiCheckCircle;
      case 'warning': return FiAlertCircle;
      default: return FiClock;
    }
  };

  const getActivityColor = (type) => {
    switch (type) {
      case 'success': return 'text-green-500';
      case 'warning': return 'text-yellow-500';
      default: return 'text-blue-500';
    }
  };

  const formatTime = (date) => {
    return date.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit',
      hour12: true 
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Welcome back, {user.name}!
          </h1>
          <p className="text-gray-600">
            Here's what's happening with your services in India
          </p>
        </motion.div>

        {/* Quick Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8"
        >
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <SafeIcon icon={FiTrendingUp} className="text-2xl text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Active Requests</p>
                <p className="text-2xl font-bold text-gray-900">3</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <SafeIcon icon={FiCheckCircle} className="text-2xl text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Completed</p>
                <p className="text-2xl font-bold text-gray-900">12</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                <SafeIcon icon={FiCalendar} className="text-2xl text-yellow-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">This Month</p>
                <p className="text-2xl font-bold text-gray-900">5</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <SafeIcon icon={FiPhone} className="text-2xl text-purple-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Support Calls</p>
                <p className="text-2xl font-bold text-gray-900">2</p>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Active Requests */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-2"
          >
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900">Active Requests</h2>
                <Link
                  to="/request-service"
                  className="bg-primary-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-primary-700 transition-colors flex items-center space-x-2"
                >
                  <SafeIcon icon={FiPlus} className="text-sm" />
                  <span>New Request</span>
                </Link>
              </div>

              <div className="space-y-4">
                {activeRequests.map((request) => (
                  <div
                    key={request.id}
                    className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-start space-x-4">
                      <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <SafeIcon icon={request.icon} className="text-lg text-primary-600" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="text-lg font-semibold text-gray-900 truncate">
                            {request.title}
                          </h3>
                          <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(request.status)}`}>
                            {request.status}
                          </span>
                        </div>
                        <p className="text-sm text-gray-600 mb-1">{request.type}</p>
                        <p className="text-sm text-gray-500">Assigned to: {request.assignedTo}</p>
                        <p className="text-sm text-gray-500">Due: {new Date(request.dueDate).toLocaleDateString()}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Sidebar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="space-y-6"
          >
            {/* Quick Actions */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Quick Actions</h2>
              <div className="space-y-3">
                <Link
                  to="/property-care"
                  className="flex items-center space-x-3 p-3 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors"
                >
                  <SafeIcon icon={FiHome} className="text-lg text-primary-600" />
                  <span className="font-medium text-gray-900">Property Care</span>
                </Link>
                <Link
                  to="/parental-care"
                  className="flex items-center space-x-3 p-3 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors"
                >
                  <SafeIcon icon={FiHeart} className="text-lg text-red-500" />
                  <span className="font-medium text-gray-900">Parental Care</span>
                </Link>
                <Link
                  to="/travel-services"
                  className="flex items-center space-x-3 p-3 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors"
                >
                  <SafeIcon icon={FiMapPin} className="text-lg text-green-500" />
                  <span className="font-medium text-gray-900">Travel Services</span>
                </Link>
                <Link
                  to="/scheduling"
                  className="flex items-center space-x-3 p-3 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors"
                >
                  <SafeIcon icon={FiCalendar} className="text-lg text-purple-500" />
                  <span className="font-medium text-gray-900">View Schedule</span>
                </Link>
              </div>
            </div>

            {/* Upcoming Appointments */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-gray-900">Upcoming</h2>
                <Link
                  to="/scheduling"
                  className="text-sm text-primary-600 hover:text-primary-700"
                >
                  View All
                </Link>
              </div>
              <div className="space-y-3">
                {upcomingAppointments.slice(0, 3).map((appointment) => (
                  <div key={appointment.id} className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-primary-500 rounded-full"></div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 truncate">
                        {appointment.title}
                      </p>
                      <p className="text-xs text-gray-500">
                        {appointment.date.toLocaleDateString()} at {formatTime(appointment.date)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Recent Activity</h2>
              <div className="space-y-3">
                {recentActivity.map((activity) => (
                  <div key={activity.id} className="flex items-center space-x-3">
                    <SafeIcon
                      icon={getActivityIcon(activity.type)}
                      className={`text-lg ${getActivityColor(activity.type)}`}
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 truncate">
                        {activity.action}
                      </p>
                      <p className="text-xs text-gray-500">
                        {new Date(activity.date).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;