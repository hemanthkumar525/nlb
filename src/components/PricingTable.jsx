import React, { useState } from 'react';
import { motion } from 'framer-motion';
import ServiceCard from './ServiceCard';

const PricingTable = ({ service, plans, title, subtitle }) => {
  const [selectedPlan, setSelectedPlan] = useState(null);

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            {title || 'Choose Your Plan'}
          </h2>
          <p className="text-xl text-gray-600">
            {subtitle || 'Flexible plans designed to meet your specific needs'}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans?.map((plan, index) => (
            <ServiceCard
              key={plan.id}
              service={service}
              plan={plan}
              index={index}
              showCheckout={true}
              className={selectedPlan === plan.id ? 'ring-2 ring-primary-500' : ''}
            />
          ))}
        </div>

        {/* Comparison Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16"
        >
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
              <h3 className="text-lg font-bold text-gray-900">Compare Plans</h3>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Features
                    </th>
                    {plans?.map((plan) => (
                      <th key={plan.id} className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                        {plan.name}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {/* Price Row */}
                  <tr>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      Price
                    </td>
                    {plans?.map((plan) => (
                      <td key={plan.id} className="px-6 py-4 whitespace-nowrap text-center">
                        <span className="text-lg font-bold text-primary-600">
                          ₹{plan.price?.toLocaleString()}
                        </span>
                        {plan.period && (
                          <span className="text-sm text-gray-500">/{plan.period}</span>
                        )}
                      </td>
                    ))}
                  </tr>
                  
                  {/* Feature Rows */}
                  {service?.comparisonFeatures?.map((feature, index) => (
                    <tr key={index}>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {feature.name}
                      </td>
                      {plans?.map((plan) => (
                        <td key={plan.id} className="px-6 py-4 whitespace-nowrap text-center">
                          {feature.values?.[plan.id] ? (
                            <span className="text-green-500">✓</span>
                          ) : (
                            <span className="text-gray-300">-</span>
                          )}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default PricingTable;