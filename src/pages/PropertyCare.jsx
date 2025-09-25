import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import * as FiIcons from 'react-icons/fi';
import SafeIcon from '../common/SafeIcon';
import { useNavigate } from 'react-router-dom';

const { FiHome, FiShield, FiTool, FiEye, FiDollarSign, FiUsers, FiCheckCircle, FiArrowRight, FiCalendar, FiPhone, FiCamera } = FiIcons;



const PropertyCare = () => {
  const [selectedPlan, setSelectedPlan] = useState('standard');

  const navigate = useNavigate();

  const handleSelectPlan = (planId) => {
    setSelectedPlan(planId);
    navigate('/checkout');
  };

  const services = [
    {
      icon: FiEye,
      title: 'Regular Inspections',
      description: 'Monthly property inspections with detailed photo reports',
      features: ['Exterior & interior checks', 'Detailed photo documentation', 'Issue identification', 'Maintenance recommendations']
    },
    {
      icon: FiTool,
      title: 'Maintenance Coordination',
      description: 'Professional maintenance and repair services',
      features: ['Plumbing & electrical', 'Painting & cleaning', 'Garden maintenance', 'Appliance servicing']
    },
    {
      icon: FiShield,
      title: 'Security Monitoring',
      description: '24/7 security monitoring and emergency response',
      features: ['Security system monitoring', 'Emergency response', 'Neighbor coordination', 'Police liaison']
    },
    {
      icon: FiDollarSign,
      title: 'Utility Management',
      description: 'Complete utility bill management and payments',
      features: ['Electricity bill payments', 'Water bill management', 'Internet & cable bills', 'Property tax assistance']
    },
    {
      icon: FiUsers,
      title: 'Tenant Management',
      description: 'Complete tenant screening and management services',
      features: ['Tenant screening', 'Rent collection', 'Lease management', 'Dispute resolution']
    },
    {
      icon: FiPhone,
      title: 'Emergency Support',
      description: '24/7 emergency response and coordination',
      features: ['Natural disaster response', 'Break-in response', 'Utility emergencies', 'Medical emergencies']
    }
  ];

  const plans = [
    {
      id: 'basic',
      name: 'Basic Care',
      price: '₹2,999',
      period: 'per month',
      features: [
        'Monthly property inspection',
        'Basic maintenance coordination',
        'Utility bill reminders',
        'Emergency contact service',
        'Monthly photo reports'
      ],
      popular: false
    },
    {
      id: 'standard',
      name: 'Standard Care',
      price: '₹4,999',
      period: 'per month',
      features: [
        'Bi-weekly property inspections',
        'Complete maintenance coordination',
        'Utility bill management & payments',
        '24/7 emergency response',
        'Detailed photo & video reports',
        'Garden & exterior maintenance',
        'Security system monitoring'
      ],
      popular: true
    },
    {
      id: 'premium',
      name: 'Premium Care',
      price: '₹7,999',
      period: 'per month',
      features: [
        'Weekly property inspections',
        'Full-service maintenance',
        'Complete utility management',
        '24/7 concierge support',
        'Real-time monitoring systems',
        'Tenant management services',
        'Property value assessments',
        'Insurance claim assistance'
      ],
      popular: false
    }
  ];

  const testimonials = [
    {
      name: 'Amit Sharma',
      location: 'London, UK',
      property: 'Mumbai Apartment',
      text: 'The peace of mind knowing my property is well-maintained is priceless. The monthly reports are detailed and the team is very responsive.',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face'
    },
    {
      name: 'Priya Patel',
      location: 'Toronto, Canada',
      property: 'Delhi Villa',
      text: 'Excellent service! They caught a plumbing issue before it became a major problem. The tenant management service has been fantastic.',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b77c?w=150&h=150&fit=crop&crop=face'
    }
  ];

  const recentUpdates = [
    {
      property: 'Mumbai Apartment - A-101',
      update: 'Monthly inspection completed',
      date: '2024-01-10',
      status: 'completed',
      images: 3
    },
    {
      property: 'Delhi Villa - B-205',
      update: 'AC maintenance scheduled',
      date: '2024-01-15',
      status: 'scheduled',
      images: 0
    },
    {
      property: 'Bangalore House - C-301',
      update: 'Tenant rent collected',
      date: '2024-01-12',
      status: 'completed',
      images: 1
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 to-primary-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <div className="w-20 h-20 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <SafeIcon icon={FiHome} className="text-4xl text-primary-600" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Property Care Services
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Complete property management and maintenance services for your homes in India. 
              We ensure your property is well-maintained, secure, and ready for your return.
            </p>
            <Link
              to="/request-service?service=property-care"
              className="bg-primary-600 text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-primary-700 transition-colors inline-flex items-center space-x-2"
            >
              <span>Get Started</span>
              <SafeIcon icon={FiArrowRight} className="text-lg" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Comprehensive Property Care
            </h2>
            <p className="text-xl text-gray-600">
              Everything you need to keep your property in perfect condition
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-xl shadow-lg border border-gray-200 p-6 hover:shadow-xl transition-shadow"
              >
                <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mb-4">
                  <SafeIcon icon={service.icon} className="text-2xl text-primary-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{service.title}</h3>
                <p className="text-gray-600 mb-4">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center space-x-2 text-sm text-gray-700">
                      <SafeIcon icon={FiCheckCircle} className="text-green-500 text-xs flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Plans */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Choose Your Care Plan
            </h2>
            <p className="text-xl text-gray-600">
              Flexible plans designed to meet your specific property care needs
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {plans.map((plan, index) => (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`bg-white rounded-xl shadow-lg border-2 p-8 relative ${
                  plan.popular ? 'border-primary-500 scale-105' : 'border-gray-200'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <span className="bg-primary-500 text-white px-4 py-1 rounded-full text-sm font-medium">
                      Most Popular
                    </span>
                  </div>
                )}

                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                  <div className="mb-4">
                    <span className="text-4xl font-bold text-primary-600">{plan.price}</span>
                    <span className="text-gray-600">/{plan.period}</span>
                  </div>
                </div>

                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center space-x-2">
                      <SafeIcon icon={FiCheckCircle} className="text-green-500 text-sm flex-shrink-0" />
                      <span className="text-gray-700 text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                <button
      onClick={() => handleSelectPlan(plan.id)}
      className={`w-full py-3 px-4 rounded-lg font-semibold transition-colors ${
        selectedPlan === plan.id
          ? 'bg-primary-600 text-white'
          : plan.popular
          ? 'bg-primary-600 text-white hover:bg-primary-700'
          : 'border-2 border-primary-600 text-primary-600 hover:bg-primary-50'
      }`}
    >
      {selectedPlan === plan.id ? 'Selected' : 'Select Plan'}
    </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Recent Updates */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Recent Updates */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Recent Property Updates</h2>
              <div className="space-y-4">
                {recentUpdates.map((update, index) => (
                  <div key={index} className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="font-semibold text-gray-900">{update.property}</h3>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        update.status === 'completed' ? 'bg-green-100 text-green-600' : 'bg-yellow-100 text-yellow-600'
                      }`}>
                        {update.status}
                      </span>
                    </div>
                    <p className="text-gray-600 mb-2">{update.update}</p>
                    <div className="flex items-center justify-between text-sm text-gray-500">
                      <div className="flex items-center space-x-1">
                        <SafeIcon icon={FiCalendar} className="text-xs" />
                        <span>{new Date(update.date).toLocaleDateString()}</span>
                      </div>
                      {update.images > 0 && (
                        <div className="flex items-center space-x-1">
                          <SafeIcon icon={FiCamera} className="text-xs" />
                          <span>{update.images} photos</span>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Testimonials */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-6">What Our Clients Say</h2>
              <div className="space-y-6">
                {testimonials.map((testimonial, index) => (
                  <div key={index} className="bg-gray-50 rounded-lg p-6 border border-gray-200">
                    <div className="flex items-center space-x-4 mb-4">
                      <img
                        src={testimonial.image}
                        alt={testimonial.name}
                        className="w-12 h-12 rounded-full object-cover"
                      />
                      <div>
                        <h3 className="font-semibold text-gray-900">{testimonial.name}</h3>
                        <p className="text-sm text-gray-600">{testimonial.location}</p>
                        <p className="text-xs text-gray-500">{testimonial.property}</p>
                      </div>
                    </div>
                    <p className="text-gray-700 italic">"{testimonial.text}"</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl font-bold text-white mb-4">
              Ready to Secure Your Property?
            </h2>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              Get started with our property care services today and enjoy peace of mind 
              knowing your investment is in safe hands.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/request-service?service=property-care"
                className="bg-white text-primary-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
              >
                Request Service
              </Link>
              <Link
                to="/login"
                className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-primary-600 transition-colors"
              >
                Sign Up Now
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default PropertyCare;