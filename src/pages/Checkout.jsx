import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import * as FiIcons from 'react-icons/fi';
import SafeIcon from '../common/SafeIcon';

const { 
  FiCreditCard, FiLock, FiCheck, FiArrowLeft, FiShield, 
  FiClock, FiUser, FiMail, FiPhone, FiMapPin, FiCalendar,
  FiHome, FiHeart, FiInfo, FiAlertCircle, FiGift
} = FiIcons;

const Checkout = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [currentStep, setCurrentStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [orderData, setOrderData] = useState(null);
  const [promoCode, setPromoCode] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('card');

  const [formData, setFormData] = useState({
    billingInfo: {
      name: '',
      email: '',
      phone: '',
      address: '',
      city: '',
      state: '',
      pincode: '',
      country: 'India'
    },
    paymentInfo: {
      cardNumber: '',
      expiryMonth: '',
      expiryYear: '',
      cvv: '',
      nameOnCard: ''
    },
    servicePreferences: {
      startDate: '',
      preferredTime: '',
      specialInstructions: '',
      emergencyContact: ''
    }
  });

  useEffect(() => {
    // Get order data from location state or URL params
    const orderFromState = location.state?.orderData;
    const serviceType = new URLSearchParams(location.search).get('service');
    const plan = new URLSearchParams(location.search).get('plan');

    if (orderFromState) {
      setOrderData(orderFromState);
    } else if (serviceType && plan) {
      // Mock order data based on URL params
      setOrderData(getMockOrderData(serviceType, plan));
    } /*else {
      navigate('/services');
    }*/
  }, [navigate, location]);

  const getMockOrderData = (serviceType, plan) => {
    const services = {
      'property-care': {
        name: 'Property Care',
        icon: FiHome,
        plans: {
          basic: { name: 'Basic Care', price: 2999, duration: 'month' },
          standard: { name: 'Standard Care', price: 4999, duration: 'month' },
          premium: { name: 'Premium Care', price: 7999, duration: 'month' }
        }
      },
      'parental-care': {
        name: 'Parental Care',
        icon: FiHeart,
        plans: {
          essential: { name: 'Essential Care', price: 4999, duration: 'month' },
          comprehensive: { name: 'Comprehensive Care', price: 8999, duration: 'month' },
          premium: { name: 'Premium Care', price: 15999, duration: 'month' }
        }
      },
      'travel-services': {
        name: 'Travel Services',
        icon: FiMapPin,
        plans: {
          'quick-visit': { name: 'Quick Visit', price: 9999, duration: 'trip' },
          'family-reunion': { name: 'Family Reunion', price: 19999, duration: 'trip' },
          'extended-stay': { name: 'Extended Stay', price: 39999, duration: 'trip' }
        }
      }
    };

    const service = services[serviceType];
    const selectedPlan = service?.plans[plan];

    return {
      id: Date.now(),
      serviceType,
      serviceName: service?.name,
      serviceIcon: service?.icon,
      planName: selectedPlan?.name,
      basePrice: selectedPlan?.price,
      duration: selectedPlan?.duration,
      quantity: 1,
      addOns: [],
      taxes: Math.round(selectedPlan?.price * 0.18), // 18% GST
      total: selectedPlan?.price + Math.round(selectedPlan?.price * 0.18)
    };
  };

  const handleInputChange = (section, field, value) => {
    setFormData(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value
      }
    }));
  };

  const applyPromoCode = () => {
    // Mock promo code validation
    const validCodes = {
      'WELCOME10': { discount: 10, type: 'percentage' },
      'FIRST500': { discount: 500, type: 'fixed' },
      'NRI2024': { discount: 15, type: 'percentage' }
    };

    if (validCodes[promoCode.toUpperCase()]) {
      setPromoApplied(true);
      const discount = validCodes[promoCode.toUpperCase()];
      let discountAmount = 0;
      
      if (discount.type === 'percentage') {
        discountAmount = Math.round(orderData.basePrice * (discount.discount / 100));
      } else {
        discountAmount = discount.discount;
      }

      setOrderData(prev => ({
        ...prev,
        discount: discountAmount,
        total: prev.basePrice + prev.taxes - discountAmount
      }));
    }
  };

  const removePromoCode = () => {
    setPromoApplied(false);
    setPromoCode('');
    setOrderData(prev => ({
      ...prev,
      discount: 0,
      total: prev.basePrice + prev.taxes
    }));
  };

  const handlePayment = async () => {
    setLoading(true);
    
    try {
      // Simulate payment processing
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Create order confirmation data
      const orderConfirmation = {
        orderId: `NRI${Date.now()}`,
        ...orderData,
        customerInfo: formData.billingInfo,
        paymentMethod,
        status: 'confirmed',
        orderDate: new Date().toISOString()
      };

      // Navigate to confirmation page
      navigate('/order-confirmation', { 
        state: { orderConfirmation },
        replace: true 
      });
    } catch (error) {
      console.error('Payment error:', error);
    } finally {
      setLoading(false);
    }
  };

  const validateStep = (step) => {
    switch (step) {
      case 1:
        return formData.billingInfo.name && 
               formData.billingInfo.email && 
               formData.billingInfo.phone &&
               formData.billingInfo.address;
      case 2:
        return formData.servicePreferences.startDate;
      case 3:
        return paymentMethod === 'card' ? 
               formData.paymentInfo.cardNumber && 
               formData.paymentInfo.cvv &&
               formData.paymentInfo.nameOnCard : true;
      default:
        return false;
    }
  };

  const renderBillingInfo = () => (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-6"
    >
      <h3 className="text-xl font-bold text-gray-900 mb-4">Billing Information</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Full Name *
          </label>
          <input
            type="text"
            value={formData.billingInfo.name}
            onChange={(e) => handleInputChange('billingInfo', 'name', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Email Address *
          </label>
          <input
            type="email"
            value={formData.billingInfo.email}
            onChange={(e) => handleInputChange('billingInfo', 'email', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
            required
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Phone Number *
          </label>
          <input
            type="tel"
            value={formData.billingInfo.phone}
            onChange={(e) => handleInputChange('billingInfo', 'phone', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Country
          </label>
          <select
            value={formData.billingInfo.country}
            onChange={(e) => handleInputChange('billingInfo', 'country', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
          >
            <option value="India">India</option>
            <option value="USA">United States</option>
            <option value="UK">United Kingdom</option>
            <option value="Canada">Canada</option>
            <option value="Australia">Australia</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Address *
        </label>
        <textarea
          value={formData.billingInfo.address}
          onChange={(e) => handleInputChange('billingInfo', 'address', e.target.value)}
          rows={3}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
          required
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            City
          </label>
          <input
            type="text"
            value={formData.billingInfo.city}
            onChange={(e) => handleInputChange('billingInfo', 'city', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            State
          </label>
          <input
            type="text"
            value={formData.billingInfo.state}
            onChange={(e) => handleInputChange('billingInfo', 'state', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            PIN Code
          </label>
          <input
            type="text"
            value={formData.billingInfo.pincode}
            onChange={(e) => handleInputChange('billingInfo', 'pincode', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
          />
        </div>
      </div>
    </motion.div>
  );

  const renderServicePreferences = () => (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-6"
    >
      <h3 className="text-xl font-bold text-gray-900 mb-4">Service Preferences</h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Service Start Date *
          </label>
          <input
            type="date"
            value={formData.servicePreferences.startDate}
            onChange={(e) => handleInputChange('servicePreferences', 'startDate', e.target.value)}
            min={new Date().toISOString().split('T')[0]}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Preferred Time
          </label>
          <select
            value={formData.servicePreferences.preferredTime}
            onChange={(e) => handleInputChange('servicePreferences', 'preferredTime', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
          >
            <option value="">Select preferred time</option>
            <option value="morning">Morning (9 AM - 12 PM)</option>
            <option value="afternoon">Afternoon (12 PM - 4 PM)</option>
            <option value="evening">Evening (4 PM - 7 PM)</option>
            <option value="flexible">Flexible</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Emergency Contact
        </label>
        <input
          type="tel"
          value={formData.servicePreferences.emergencyContact}
          onChange={(e) => handleInputChange('servicePreferences', 'emergencyContact', e.target.value)}
          placeholder="Emergency contact number"
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Special Instructions
        </label>
        <textarea
          value={formData.servicePreferences.specialInstructions}
          onChange={(e) => handleInputChange('servicePreferences', 'specialInstructions', e.target.value)}
          rows={4}
          placeholder="Any special requirements or instructions for our service team..."
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
        />
      </div>
    </motion.div>
  );

  const renderPaymentInfo = () => (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-6"
    >
      <h3 className="text-xl font-bold text-gray-900 mb-4">Payment Information</h3>

      {/* Payment Method Selection */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-3">
          Payment Method
        </label>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { id: 'card', name: 'Credit/Debit Card', icon: FiCreditCard },
            { id: 'upi', name: 'UPI', icon: FiPhone },
            { id: 'netbanking', name: 'Net Banking', icon: FiShield }
          ].map((method) => (
            <button
              key={method.id}
              onClick={() => setPaymentMethod(method.id)}
              className={`p-4 border-2 rounded-lg transition-colors ${
                paymentMethod === method.id
                  ? 'border-primary-500 bg-primary-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <SafeIcon icon={method.icon} className="text-2xl mx-auto mb-2" />
              <span className="text-sm font-medium">{method.name}</span>
            </button>
          ))}
        </div>
      </div>

      {paymentMethod === 'card' && (
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Card Number *
            </label>
            <input
              type="text"
              value={formData.paymentInfo.cardNumber}
              onChange={(e) => handleInputChange('paymentInfo', 'cardNumber', e.target.value)}
              placeholder="1234 5678 9012 3456"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
              required
            />
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Month *
              </label>
              <select
                value={formData.paymentInfo.expiryMonth}
                onChange={(e) => handleInputChange('paymentInfo', 'expiryMonth', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                required
              >
                <option value="">MM</option>
                {Array.from({ length: 12 }, (_, i) => (
                  <option key={i + 1} value={String(i + 1).padStart(2, '0')}>
                    {String(i + 1).padStart(2, '0')}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Year *
              </label>
              <select
                value={formData.paymentInfo.expiryYear}
                onChange={(e) => handleInputChange('paymentInfo', 'expiryYear', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                required
              >
                <option value="">YYYY</option>
                {Array.from({ length: 10 }, (_, i) => (
                  <option key={i} value={new Date().getFullYear() + i}>
                    {new Date().getFullYear() + i}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                CVV *
              </label>
              <input
                type="password"
                value={formData.paymentInfo.cvv}
                onChange={(e) => handleInputChange('paymentInfo', 'cvv', e.target.value)}
                placeholder="123"
                maxLength={4}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Name on Card *
            </label>
            <input
              type="text"
              value={formData.paymentInfo.nameOnCard}
              onChange={(e) => handleInputChange('paymentInfo', 'nameOnCard', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
              required
            />
          </div>
        </div>
      )}

      {paymentMethod === 'upi' && (
        <div className="text-center py-8">
          <SafeIcon icon={FiPhone} className="text-4xl text-primary-600 mx-auto mb-4" />
          <p className="text-gray-600">You will be redirected to your UPI app to complete the payment</p>
        </div>
      )}

      {paymentMethod === 'netbanking' && (
        <div className="text-center py-8">
          <SafeIcon icon={FiShield} className="text-4xl text-primary-600 mx-auto mb-4" />
          <p className="text-gray-600">You will be redirected to your bank's website to complete the payment</p>
        </div>
      )}

      {/* Security Notice */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <div className="flex items-start space-x-3">
          <SafeIcon icon={FiLock} className="text-blue-500 text-lg mt-0.5" />
          <div>
            <h4 className="font-semibold text-blue-900 mb-1">Secure Payment</h4>
            <p className="text-sm text-blue-800">
              Your payment information is encrypted and secure. We use industry-standard SSL encryption to protect your data.
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );

  if (!orderData) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">No Order Found</h2>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 mb-4"
          >
            <SafeIcon icon={FiArrowLeft} className="text-lg" />
            <span>Back</span>
          </button>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Checkout</h1>
          <p className="text-gray-600">Complete your service booking</p>
        </div>

        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-between max-w-md mx-auto">
            {[1, 2, 3].map((step) => (
              <div key={step} className="flex items-center">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                    currentStep >= step
                      ? 'bg-primary-600 text-white'
                      : 'bg-gray-200 text-gray-600'
                  }`}
                >
                  {currentStep > step ? (
                    <SafeIcon icon={FiCheck} className="text-sm" />
                  ) : (
                    step
                  )}
                </div>
                {step < 3 && (
                  <div
                    className={`w-16 h-1 mx-2 ${
                      currentStep > step ? 'bg-primary-600' : 'bg-gray-200'
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
          <div className="flex justify-between mt-2 text-sm text-gray-600 max-w-md mx-auto">
            <span>Billing</span>
            <span>Preferences</span>
            <span>Payment</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
              {currentStep === 1 && renderBillingInfo()}
              {currentStep === 2 && renderServicePreferences()}
              {currentStep === 3 && renderPaymentInfo()}

              {/* Navigation Buttons */}
              <div className="flex justify-between mt-8 pt-6 border-t border-gray-200">
                <button
                  onClick={() => setCurrentStep(Math.max(1, currentStep - 1))}
                  disabled={currentStep === 1}
                  className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Previous
                </button>

                {currentStep < 3 ? (
                  <button
                    onClick={() => setCurrentStep(Math.min(3, currentStep + 1))}
                    disabled={!validateStep(currentStep)}
                    className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Next
                  </button>
                ) : (
                  <button
                    onClick={handlePayment}
                    disabled={!validateStep(currentStep) || loading}
                    className="px-8 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed font-semibold flex items-center space-x-2"
                  >
                    {loading ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                        <span>Processing...</span>
                      </>
                    ) : (
                      <>
                        <SafeIcon icon={FiLock} className="text-sm" />
                        <span>Complete Payment</span>
                      </>
                    )}
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="space-y-6">
            {/* Order Details */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Order Summary</h3>
              
              <div className="flex items-start space-x-3 mb-4">
                <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
                  <SafeIcon icon={orderData.serviceIcon} className="text-xl text-primary-600" />
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-gray-900">{orderData.serviceName}</h4>
                  <p className="text-sm text-gray-600">{orderData.planName}</p>
                  <p className="text-xs text-gray-500">Quantity: {orderData.quantity}</p>
                </div>
              </div>

              <div className="border-t border-gray-200 pt-4 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Subtotal</span>
                  <span className="text-gray-900">₹{orderData.basePrice?.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">GST (18%)</span>
                  <span className="text-gray-900">₹{orderData.taxes?.toLocaleString()}</span>
                </div>
                {orderData.discount > 0 && (
                  <div className="flex justify-between text-sm text-green-600">
                    <span>Discount</span>
                    <span>-₹{orderData.discount?.toLocaleString()}</span>
                  </div>
                )}
                <div className="border-t border-gray-200 pt-2">
                  <div className="flex justify-between font-bold text-lg">
                    <span className="text-gray-900">Total</span>
                    <span className="text-primary-600">₹{orderData.total?.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Promo Code */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Promo Code</h3>
              
              {!promoApplied ? (
                <div className="flex space-x-2">
                  <input
                    type="text"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    placeholder="Enter promo code"
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  />
                  <button
                    onClick={applyPromoCode}
                    disabled={!promoCode}
                    className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Apply
                  </button>
                </div>
              ) : (
                <div className="flex items-center justify-between bg-green-50 border border-green-200 rounded-lg p-3">
                  <div className="flex items-center space-x-2">
                    <SafeIcon icon={FiGift} className="text-green-600" />
                    <span className="text-sm font-medium text-green-800">{promoCode} applied</span>
                  </div>
                  <button
                    onClick={removePromoCode}
                    className="text-sm text-red-600 hover:text-red-700"
                  >
                    Remove
                  </button>
                </div>
              )}

              <div className="mt-3 text-xs text-gray-500">
                <p>Available codes: WELCOME10, FIRST500, NRI2024</p>
              </div>
            </div>

            {/* Security Notice */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="flex items-start space-x-3">
                <SafeIcon icon={FiShield} className="text-blue-500 text-lg mt-0.5" />
                <div>
                  <h4 className="font-semibold text-blue-900 mb-1">Secure Checkout</h4>
                  <p className="text-sm text-blue-800">
                    Your information is protected with 256-bit SSL encryption
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;