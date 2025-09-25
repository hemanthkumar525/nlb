import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import * as FiIcons from 'react-icons/fi';
import SafeIcon from '../common/SafeIcon';

const { FiArrowRight, FiCheckCircle, FiStar } = FiIcons;

const ServiceCard = ({ 
  service, 
  plan, 
  index = 0, 
  showCheckout = true,
  className = "" 
}) => {
  const getServiceColor = (serviceType) => {
    switch (serviceType) {
      case 'property-care':
        return 'blue';
      case 'parental-care':
        return 'red';
      case 'travel-services':
        return 'green';
      default:
        return 'gray';
    }
  };

  const color = getServiceColor(service?.id);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className={`bg-white rounded-xl shadow-lg border-2 p-8 relative hover:shadow-xl transition-shadow ${
        plan?.popular ? `border-${color}-500 scale-105` : 'border-gray-200'
      } ${className}`}
    >
      {plan?.popular && (
        <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
          <span className={`bg-${color}-500 text-white px-4 py-1 rounded-full text-sm font-medium flex items-center space-x-1`}>
            <SafeIcon icon={FiStar} className="text-xs" />
            <span>Most Popular</span>
          </span>
        </div>
      )}

      <div className="text-center mb-6">
        {service?.icon && (
          <div className={`w-16 h-16 bg-${color}-100 rounded-full flex items-center justify-center mx-auto mb-4`}>
            <SafeIcon icon={service.icon} className={`text-3xl text-${color}-600`} />
          </div>
        )}
        
        <h3 className="text-2xl font-bold text-gray-900 mb-2">
          {plan?.name || service?.title}
        </h3>
        
        {plan?.duration && (
          <p className="text-gray-600 mb-4">{plan.duration}</p>
        )}
        
        {plan?.price && (
          <div className="mb-4">
            <span className={`text-4xl font-bold text-${color}-600`}>
              ₹{plan.price?.toLocaleString()}
            </span>
            {plan?.period && (
              <span className="text-gray-600">/{plan.period}</span>
            )}
          </div>
        )}
        
        {service?.description && (
          <p className="text-gray-600">{service.description}</p>
        )}
      </div>

      {(plan?.features || service?.features) && (
        <div className="mb-8">
          <h4 className="font-semibold text-gray-900 mb-3">
            {plan ? "What's Included:" : "Features:"}
          </h4>
          <ul className="space-y-2">
            {(plan?.features || service?.features)?.map((feature, featureIndex) => (
              <li key={featureIndex} className="flex items-center space-x-2">
                <SafeIcon icon={FiCheckCircle} className={`text-${color}-500 text-sm flex-shrink-0`} />
                <span className="text-gray-700 text-sm">{feature}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {showCheckout && (
        <div className="space-y-3">
          {plan ? (
            <Link
              to={`/checkout?service=${service.id}&plan=${plan.id}`}
              state={{
                orderData: {
                  serviceType: service.id,
                  serviceName: service.name,
                  serviceIcon: service.icon,
                  planName: plan.name,
                  basePrice: plan.price,
                  duration: plan.duration,
                  quantity: 1,
                  taxes: Math.round(plan.price * 0.18),
                  total: plan.price + Math.round(plan.price * 0.18)
                }
              }}
              className={`w-full py-3 px-4 rounded-lg font-semibold transition-colors flex items-center justify-center space-x-2 ${
                plan.popular
                  ? `bg-${color}-600 text-white hover:bg-${color}-700`
                  : `border-2 border-${color}-600 text-${color}-600 hover:bg-${color}-50`
              }`}
            >
              <span>Select Plan</span>
              <SafeIcon icon={FiArrowRight} className="text-sm" />
            </Link>
          ) : (
            <Link
              to={`/${service.id}`}
              className={`w-full bg-${color}-600 text-white py-3 px-4 rounded-lg font-semibold hover:bg-${color}-700 transition-colors flex items-center justify-center space-x-2`}
            >
              <span>Learn More</span>
              <SafeIcon icon={FiArrowRight} className="text-sm" />
            </Link>
          )}
          
          <Link
            to={`/request-service?service=${service.id}`}
            className="w-full border-2 border-gray-300 text-gray-700 py-2 px-4 rounded-lg font-medium hover:bg-gray-50 transition-colors text-center block"
          >
            Custom Quote
          </Link>
        </div>
      )}
    </motion.div>
  );
};

export default ServiceCard;