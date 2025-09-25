import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import * as FiIcons from 'react-icons/fi';
import SafeIcon from '../common/SafeIcon';

const { FiHeart, FiActivity, FiCalendar, FiPhone, FiShield, FiUsers, FiCheckCircle, FiArrowRight, FiClock, FiHome } = FiIcons;

const ParentalCare = () => {
  const services = [
    {
      icon: FiActivity,
      title: 'Health Monitoring',
      description: 'Regular health check-ups and monitoring for your parents',
      features: ['Monthly health assessments', 'Vital signs monitoring', 'Health report sharing', 'Medication tracking']
    },
    {
      icon: FiCalendar,
      title: 'Medical Appointments',
      description: 'Complete medical appointment management and assistance',
      features: ['Doctor appointment booking', 'Transportation to clinics', 'Medical record management', 'Treatment follow-ups']
    },
    {
      icon: FiPhone,
      title: 'Daily Check-ins',
      description: 'Regular communication and wellness checks',
      features: ['Daily phone calls', 'Wellness assessments', 'Emergency contact', 'Family updates']
    },
    {
      icon: FiShield,
      title: 'Emergency Support',
      description: '24/7 emergency response and medical assistance',
      features: ['24/7 helpline', 'Emergency medical response', 'Hospital coordination', 'Family notification']
    },
    {
      icon: FiUsers,
      title: 'Companion Services',
      description: 'Social companionship and daily life assistance',
      features: ['Social interaction', 'Shopping assistance', 'Recreation activities', 'Emotional support']
    },
    {
      icon: FiHome,
      title: 'Home Care',
      description: 'In-home care and daily living assistance',
      features: ['Personal care assistance', 'Meal preparation', 'Housekeeping support', 'Mobility assistance']
    }
  ];

  const plans = [
    {
      id: 'essential',
      name: 'Essential Care',
      price: '₹4,999',
      period: 'per month',
      features: [
        'Weekly health check-ins',
        'Medical appointment assistance',
        'Emergency contact service',
        'Monthly health reports',
        'Family updates'
      ],
      popular: false
    },
    {
      id: 'comprehensive',
      name: 'Comprehensive Care',
      price: '₹8,999',
      period: 'per month',
      features: [
        'Daily check-in calls',
        'Complete medical management',
        '24/7 emergency support',
        'Companion services (4 hrs/week)',
        'Health monitoring devices',
        'Medication management',
        'Family video calls'
      ],
      popular: true
    },
    {
      id: 'premium',
      name: 'Premium Care',
      price: '₹15,999',
      period: 'per month',
      features: [
        'Live-in care assistance',
        'Dedicated care coordinator',
        'Complete medical management',
        '24/7 on-site support',
        'Daily activities assistance',
        'Physiotherapy support',
        'Nutritionist consultation',
        'Real-time health monitoring'
      ],
      popular: false
    }
  ];

  const careFeatures = [
    {
      icon: FiActivity,
      title: 'Health Tracking',
      description: 'Monitor vital signs, medications, and overall wellness with regular updates to family members.'
    },
    {
      icon: FiPhone,
      title: '24/7 Support',
      description: 'Round-the-clock emergency support and immediate response to any health concerns.'
    },
    {
      icon: FiUsers,
      title: 'Trained Caregivers',
      description: 'Experienced and compassionate caregivers trained in elderly care and emergency response.'
    },
    {
      icon: FiShield,
      title: 'Safety First',
      description: 'Comprehensive safety measures and emergency protocols to ensure complete peace of mind.'
    }
  ];

  const testimonials = [
    {
      name: 'Rajesh Kumar',
      location: 'Singapore',
      text: 'The care team has been wonderful with my mother. The daily updates give me peace of mind knowing she\'s well taken care of.',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face'
    },
    {
      name: 'Meera Patel',
      location: 'Dubai, UAE',
      text: 'Excellent service! They helped my father with his medical appointments and the companion services have really improved his mood.',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-red-50 to-pink-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <SafeIcon icon={FiHeart} className="text-4xl text-red-600" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Parental Care Services
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Compassionate care and support for your elderly parents and family members. 
              We provide the love, attention, and professional care they deserve while you're away.
            </p>
            <Link
              to="/request-service?service=parental-care"
              className="bg-red-600 text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-red-700 transition-colors inline-flex items-center space-x-2"
            >
              <span>Start Care Service</span>
              <SafeIcon icon={FiArrowRight} className="text-lg" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Care Features */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Why Choose Our Parental Care?
            </h2>
            <p className="text-xl text-gray-600">
              We understand the importance of family and provide care with the same love you would
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {careFeatures.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <SafeIcon icon={feature.icon} className="text-2xl text-red-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Comprehensive Care Services
            </h2>
            <p className="text-xl text-gray-600">
              Complete support for all aspects of elderly care and daily living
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
                <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mb-4">
                  <SafeIcon icon={service.icon} className="text-2xl text-red-600" />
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
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Care Plans for Every Need
            </h2>
            <p className="text-xl text-gray-600">
              Choose the level of care that best suits your family's needs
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
                  plan.popular ? 'border-red-500 scale-105' : 'border-gray-200'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <span className="bg-red-500 text-white px-4 py-1 rounded-full text-sm font-medium">
                      Most Popular
                    </span>
                  </div>
                )}

                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                  <div className="mb-4">
                    <span className="text-4xl font-bold text-red-600">{plan.price}</span>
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
                  className={`w-full py-3 px-4 rounded-lg font-semibold transition-colors ${
                    plan.popular
                      ? 'bg-red-600 text-white hover:bg-red-700'
                      : 'border-2 border-red-600 text-red-600 hover:bg-red-50'
                  }`}
                >
                  Select Plan
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Families Trust Us
            </h2>
            <p className="text-xl text-gray-600">
              See what families say about our parental care services
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-xl shadow-lg border border-gray-200 p-8"
              >
                <div className="flex items-center space-x-4 mb-6">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-16 h-16 rounded-full object-cover"
                  />
                  <div>
                    <h3 className="font-bold text-gray-900 text-lg">{testimonial.name}</h3>
                    <p className="text-gray-600">{testimonial.location}</p>
                  </div>
                </div>
                <p className="text-gray-700 italic text-lg">"{testimonial.text}"</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Emergency Support */}
      <section className="py-16 bg-red-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center text-white"
          >
            <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-6">
              <SafeIcon icon={FiShield} className="text-3xl text-white" />
            </div>
            <h2 className="text-3xl font-bold mb-4">24/7 Emergency Support</h2>
            <p className="text-xl text-red-100 mb-8 max-w-2xl mx-auto">
              Our emergency response team is available round-the-clock to handle any urgent situations 
              and provide immediate assistance to your loved ones.
            </p>
            <div className="flex items-center justify-center space-x-4 text-lg">
              <SafeIcon icon={FiPhone} className="text-2xl" />
              <span className="font-bold">Emergency Hotline: +91 98765 43210</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Give Your Parents the Care They Deserve
            </h2>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Start with our parental care services today and ensure your loved ones receive 
              the attention, care, and support they need while you're away.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/request-service?service=parental-care"
                className="bg-red-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-red-700 transition-colors"
              >
                Request Care Service
              </Link>
              <Link
                to="/login"
                className="border-2 border-red-600 text-red-600 px-8 py-3 rounded-lg font-semibold hover:bg-red-50 transition-colors"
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

export default ParentalCare;