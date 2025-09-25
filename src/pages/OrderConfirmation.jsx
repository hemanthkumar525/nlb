import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import * as FiIcons from 'react-icons/fi';
import SafeIcon from '../common/SafeIcon';

const { 
  FiCheckCircle, FiDownload, FiMail, FiCalendar, FiPhone, 
  FiHome, FiArrowRight, FiClock, FiUser, FiMapPin, FiCreditCard
} = FiIcons;

const OrderConfirmation = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [orderData, setOrderData] = useState(null);

  useEffect(() => {
    const orderConfirmation = location.state?.orderConfirmation;
    
    /*if (!orderConfirmation) {
      navigate('/services');
      return;
    }*/

    setOrderData(orderConfirmation);

    // Send confirmation email (simulation)
    setTimeout(() => {
      console.log('Confirmation email sent to:', orderConfirmation.customerInfo.email);
    }, 1000);
  }, [location, navigate]);

  const downloadInvoice = () => {
    // Simulate invoice download
    console.log('Downloading invoice for order:', orderData.orderId);
  };

  const getNextSteps = () => {
    switch (orderData?.serviceType) {
      case 'property-care':
        return [
          'Our property care team will contact you within 24 hours',
          'Initial property assessment will be scheduled',
          'Regular inspection reports will be sent monthly',
          'Emergency contact available 24/7'
        ];
      case 'parental-care':
        return [
          'Care coordinator will call you within 2 hours',
          'Initial assessment and care plan creation',
          'Daily check-ins will begin as scheduled',
          'Health reports shared weekly with family'
        ];
      case 'travel-services':
        return [
          'Travel coordinator assigned to your trip',
          'Detailed itinerary will be shared within 48 hours',
          'All bookings and confirmations sent via email',
          'Local support team contact details provided'
        ];
      default:
        return [
          'Service team will contact you shortly',
          'Service schedule will be confirmed',
          'Regular updates will be provided',
          'Support available 24/7'
        ];
    }
  };

  if (!orderData) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">No Backend is connected</h2>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Success Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <SafeIcon icon={FiCheckCircle} className="text-4xl text-green-600" />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Order Confirmed!
          </h1>
          <p className="text-xl text-gray-600 mb-2">
            Thank you for choosing NRI Local Buddy
          </p>
          <p className="text-lg text-gray-500">
            Order ID: <span className="font-mono font-bold text-primary-600">{orderData.orderId}</span>
          </p>
        </motion.div>

        {/* Order Details */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 mb-8"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Order Details</h2>
            <button
              onClick={downloadInvoice}
              className="flex items-center space-x-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
            >
              <SafeIcon icon={FiDownload} className="text-sm" />
              <span>Download Invoice</span>
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Service Information */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Service Information</h3>
              <div className="space-y-3">
                <div className="flex items-start space-x-3">
                  <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
                    <SafeIcon icon={orderData.serviceIcon} className="text-xl text-primary-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">{orderData.serviceName}</h4>
                    <p className="text-sm text-gray-600">{orderData.planName}</p>
                    <p className="text-xs text-gray-500">Duration: Per {orderData.duration}</p>
                  </div>
                </div>
                
                <div className="bg-gray-50 rounded-lg p-4 mt-4">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-gray-600">Order Date:</span>
                      <p className="font-medium text-gray-900">
                        {new Date(orderData.orderDate).toLocaleDateString()}
                      </p>
                    </div>
                    <div>
                      <span className="text-gray-600">Status:</span>
                      <p className="font-medium text-green-600 capitalize">{orderData.status}</p>
                    </div>
                    <div>
                      <span className="text-gray-600">Payment Method:</span>
                      <p className="font-medium text-gray-900 capitalize">{orderData.paymentMethod}</p>
                    </div>
                    <div>
                      <span className="text-gray-600">Total Amount:</span>
                      <p className="font-bold text-primary-600">₹{orderData.total?.toLocaleString()}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Customer Information */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Customer Information</h3>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <SafeIcon icon={FiUser} className="text-gray-400" />
                  <div>
                    <p className="font-medium text-gray-900">{orderData.customerInfo.name}</p>
                    <p className="text-sm text-gray-600">Customer</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <SafeIcon icon={FiMail} className="text-gray-400" />
                  <div>
                    <p className="font-medium text-gray-900">{orderData.customerInfo.email}</p>
                    <p className="text-sm text-gray-600">Email Address</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <SafeIcon icon={FiPhone} className="text-gray-400" />
                  <div>
                    <p className="font-medium text-gray-900">{orderData.customerInfo.phone}</p>
                    <p className="text-sm text-gray-600">Phone Number</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <SafeIcon icon={FiMapPin} className="text-gray-400 mt-1" />
                  <div>
                    <p className="font-medium text-gray-900">{orderData.customerInfo.address}</p>
                    <p className="text-sm text-gray-600">
                      {orderData.customerInfo.city}, {orderData.customerInfo.state} - {orderData.customerInfo.pincode}
                    </p>
                    <p className="text-sm text-gray-600">{orderData.customerInfo.country}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* What's Next */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 mb-8"
        >
          <h2 className="text-2xl font-bold text-gray-900 mb-6">What's Next?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Next Steps</h3>
              <ul className="space-y-3">
                {getNextSteps().map((step, index) => (
                  <li key={index} className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-xs font-bold text-primary-600">{index + 1}</span>
                    </div>
                    <span className="text-gray-700">{step}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Important Information</h3>
              <div className="space-y-4">
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <div className="flex items-start space-x-3">
                    <SafeIcon icon={FiMail} className="text-blue-500 text-lg mt-0.5" />
                    <div>
                      <h4 className="font-semibold text-blue-900 mb-1">Email Confirmation</h4>
                      <p className="text-sm text-blue-800">
                        A detailed confirmation email has been sent to {orderData.customerInfo.email}
                      </p>
                    </div>
                  </div>
                </div>
                
                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <div className="flex items-start space-x-3">
                    <SafeIcon icon={FiPhone} className="text-green-500 text-lg mt-0.5" />
                    <div>
                      <h4 className="font-semibold text-green-900 mb-1">24/7 Support</h4>
                      <p className="text-sm text-green-800">
                        Need help? Call us at +91 98765 43210 anytime
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Link
            to="/dashboard"
            className="bg-primary-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors flex items-center justify-center space-x-2"
          >
            <SafeIcon icon={FiHome} className="text-lg" />
            <span>Go to Dashboard</span>
          </Link>
          
          <Link
            to="/scheduling"
            className="border-2 border-primary-600 text-primary-600 px-8 py-3 rounded-lg font-semibold hover:bg-primary-50 transition-colors flex items-center justify-center space-x-2"
          >
            <SafeIcon icon={FiCalendar} className="text-lg" />
            <span>View Schedule</span>
          </Link>
          
          <Link
            to="/services"
            className="border-2 border-gray-300 text-gray-700 px-8 py-3 rounded-lg font-semibold hover:bg-gray-50 transition-colors flex items-center justify-center space-x-2"
          >
            <span>Browse More Services</span>
            <SafeIcon icon={FiArrowRight} className="text-lg" />
          </Link>
        </motion.div>

        {/* Footer Note */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-12 text-gray-500"
        >
          <p>Thank you for trusting NRI Local Buddy with your service needs!</p>
        </motion.div>
      </div>
    </div>
  );
};

export default OrderConfirmation;