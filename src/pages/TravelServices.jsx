import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import * as FiIcons from 'react-icons/fi';
import SafeIcon from '../common/SafeIcon';

const { FiMapPin, FiCalendar, FiCar, FiHome, FiCamera, FiShield, FiCheckCircle, FiArrowRight, FiClock, FiUsers, FiPhone } = FiIcons;

const TravelServices = () => {
  const services = [
    {
      icon: FiCalendar,
      title: 'Trip Planning',
      description: 'Complete itinerary planning and travel coordination',
      features: ['Custom itinerary creation', 'Flight booking assistance', 'Visa documentation help', 'Travel insurance']
    },
    {
      icon: FiHome,
      title: 'Accommodation',
      description: 'Hotel and accommodation booking services',
      features: ['Hotel reservations', 'Guest house bookings', 'Family stay arrangements', 'Special requirements']
    },
    {
      icon: FiCar,
      title: 'Transportation',
      description: 'Complete ground transportation services',
      features: ['Airport pickup/drop', 'Local taxi services', 'Car rental arrangements', 'Inter-city travel']
    },
    {
      icon: FiCamera,
      title: 'Tour Guide',
      description: 'Professional tour guide and local assistance',
      features: ['Local tour guides', 'Cultural experiences', 'Shopping assistance', 'Restaurant recommendations']
    },
    {
      icon: FiUsers,
      title: 'Family Coordination',
      description: 'Family visit planning and coordination',
      features: ['Family gathering planning', 'Event coordination', 'Special occasion planning', 'Group travel management']
    },
    {
      icon: FiShield,
      title: 'Travel Support',
      description: '24/7 travel support and emergency assistance',
      features: ['24/7 helpline', 'Emergency assistance', 'Medical support', 'Lost luggage help']
    }
  ];

  const packages = [
    {
      id: 'quick-visit',
      name: 'Quick Visit',
      duration: '1-2 weeks',
      price: '₹9,999',
      features: [
        'Airport pickup & drop',
        'Hotel booking assistance',
        'Local transportation',
        'Basic itinerary planning',
        '24/7 support hotline'
      ],
      popular: false
    },
    {
      id: 'family-reunion',
      name: 'Family Reunion',
      duration: '2-4 weeks',
      price: '₹19,999',
      features: [
        'Complete trip planning',
        'Accommodation arrangements',
        'Family gathering coordination',
        'Local tour guide services',
        'Cultural experience planning',
        'Shopping assistance',
        'Emergency support'
      ],
      popular: true
    },
    {
      id: 'extended-stay',
      name: 'Extended Stay',
      duration: '1-3 months',
      price: '₹39,999',
      features: [
        'Comprehensive travel planning',
        'Long-term accommodation',
        'Personal concierge services',
        'Medical appointment assistance',
        'Property visit coordination',
        'Legal documentation help',
        'Monthly family events',
        'Dedicated travel coordinator'
      ],
      popular: false
    }
  ];

  const destinations = [
    {
      city: 'Mumbai',
      image: 'https://images.unsplash.com/photo-1595658658481-d53d3f999875?w=400&h=300&fit=crop',
      highlights: ['Gateway of India', 'Bollywood Studios', 'Marine Drive', 'Local Markets']
    },
    {
      city: 'Delhi',
      image: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?w=400&h=300&fit=crop',
      highlights: ['Red Fort', 'India Gate', 'Chandni Chowk', 'Lotus Temple']
    },
    {
      city: 'Bangalore',
      image: 'https://images.unsplash.com/photo-1596176530529-78163a4f7af2?w=400&h=300&fit=crop',
      highlights: ['Lalbagh Gardens', 'Bangalore Palace', 'Tech Parks', 'Cafes & Restaurants']
    },
    {
      city: 'Chennai',
      image: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=400&h=300&fit=crop',
      highlights: ['Marina Beach', 'Temples', 'Cultural Centers', 'Traditional Markets']
    }
  ];

  const testimonials = [
    {
      name: 'Anita Sharma',
      location: 'Toronto, Canada',
      text: 'The team made our family reunion in Delhi absolutely perfect. Every detail was taken care of, from airport pickup to organizing family gatherings.',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b77c?w=150&h=150&fit=crop&crop=face'
    },
    {
      name: 'Vikram Patel',
      location: 'London, UK',
      text: 'Excellent service! They arranged everything for our 3-week stay in Mumbai. The local guide was knowledgeable and the accommodations were perfect.',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-green-50 to-emerald-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <SafeIcon icon={FiMapPin} className="text-4xl text-green-600" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Travel Services
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Seamless travel planning and support for your visits to India. 
              From trip planning to local assistance, we make every journey memorable and stress-free.
            </p>
            <Link
              to="/request-service?service=travel-services"
              className="bg-green-600 text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-green-700 transition-colors inline-flex items-center space-x-2"
            >
              <span>Plan Your Trip</span>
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
              Complete Travel Solutions
            </h2>
            <p className="text-xl text-gray-600">
              Everything you need for a perfect trip to India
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
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                  <SafeIcon icon={service.icon} className="text-2xl text-green-600" />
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

      {/* Travel Packages */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Travel Packages
            </h2>
            <p className="text-xl text-gray-600">
              Choose the package that best fits your travel duration and needs
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {packages.map((pkg, index) => (
              <motion.div
                key={pkg.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`bg-white rounded-xl shadow-lg border-2 p-8 relative ${
                  pkg.popular ? 'border-green-500 scale-105' : 'border-gray-200'
                }`}
              >
                {pkg.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <span className="bg-green-500 text-white px-4 py-1 rounded-full text-sm font-medium">
                      Most Popular
                    </span>
                  </div>
                )}

                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{pkg.name}</h3>
                  <p className="text-gray-600 mb-4">{pkg.duration}</p>
                  <div className="mb-4">
                    <span className="text-4xl font-bold text-green-600">{pkg.price}</span>
                    <span className="text-gray-600">/trip</span>
                  </div>
                </div>

                <ul className="space-y-3 mb-8">
                  {pkg.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center space-x-2">
                      <SafeIcon icon={FiCheckCircle} className="text-green-500 text-sm flex-shrink-0" />
                      <span className="text-gray-700 text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                <button
                  className={`w-full py-3 px-4 rounded-lg font-semibold transition-colors ${
                    pkg.popular
                      ? 'bg-green-600 text-white hover:bg-green-700'
                      : 'border-2 border-green-600 text-green-600 hover:bg-green-50'
                  }`}
                >
                  Select Package
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Destinations */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Popular Destinations
            </h2>
            <p className="text-xl text-gray-600">
              Explore the most popular cities for NRI visits
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {destinations.map((destination, index) => (
              <motion.div
                key={destination.city}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden hover:shadow-xl transition-shadow"
              >
                <img
                  src={destination.image}
                  alt={destination.city}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{destination.city}</h3>
                  <ul className="space-y-1">
                    {destination.highlights.map((highlight, highlightIndex) => (
                      <li key={highlightIndex} className="flex items-center space-x-2 text-sm text-gray-600">
                        <SafeIcon icon={FiMapPin} className="text-green-500 text-xs flex-shrink-0" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              How It Works
            </h2>
            <p className="text-xl text-gray-600">
              Simple steps to plan your perfect trip
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: '1', title: 'Share Your Plans', description: 'Tell us your travel dates, preferences, and requirements' },
              { step: '2', title: 'Custom Itinerary', description: 'We create a personalized itinerary based on your needs' },
              { step: '3', title: 'Book & Confirm', description: 'Review and confirm your travel arrangements' },
              { step: '4', title: 'Enjoy Your Trip', description: 'Travel with confidence knowing we\'re here to help' }
            ].map((step, index) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-green-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                  {step.step}
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{step.title}</h3>
                <p className="text-gray-600">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Traveler Experiences
            </h2>
            <p className="text-xl text-gray-600">
              See what our clients say about their travel experiences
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

      {/* 24/7 Support */}
      <section className="py-16 bg-green-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center text-white"
          >
            <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-6">
              <SafeIcon icon={FiPhone} className="text-3xl text-white" />
            </div>
            <h2 className="text-3xl font-bold mb-4">24/7 Travel Support</h2>
            <p className="text-xl text-green-100 mb-8 max-w-2xl mx-auto">
              Our travel support team is available round-the-clock to assist you during your journey. 
              From flight changes to emergency support, we're here to help.
            </p>
            <div className="flex items-center justify-center space-x-4 text-lg">
              <SafeIcon icon={FiPhone} className="text-2xl" />
              <span className="font-bold">Travel Helpline: +91 98765 43210</span>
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
              Ready to Plan Your Next Trip?
            </h2>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Let us handle all the details while you focus on creating memories with your loved ones. 
              Start planning your perfect trip to India today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/request-service?service=travel-services"
                className="bg-green-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors"
              >
                Plan Your Trip
              </Link>
              <Link
                to="/login"
                className="border-2 border-green-600 text-green-600 px-8 py-3 rounded-lg font-semibold hover:bg-green-50 transition-colors"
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

export default TravelServices;