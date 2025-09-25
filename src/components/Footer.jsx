import React from 'react';
import * as FiIcons from 'react-icons/fi';
import SafeIcon from '../common/SafeIcon';

const { FiPhone, FiMail, FiMapPin, FiHeart } = FiIcons;

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-primary-500 rounded-lg flex items-center justify-center">
                <SafeIcon icon={FiHeart} className="text-white text-lg" />
              </div>
              <span className="text-xl font-bold">NRI Local Buddy</span>
            </div>
            <p className="text-gray-300 mb-4 max-w-md">
              Your trusted partner for managing local needs in India. We provide reliable, 
              personalized services for property care, parental care, and travel assistance.
            </p>
            <div className="space-y-2">
              <div className="flex items-center space-x-2 text-gray-300">
                <SafeIcon icon={FiPhone} className="text-sm" />
                <span>+91 98765 43210</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-300">
                <SafeIcon icon={FiMail} className="text-sm" />
                <span>support@nrilocalbuddy.com</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-300">
                <SafeIcon icon={FiMapPin} className="text-sm" />
                <span>Mumbai, Delhi, Bangalore, Chennai</span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Services</h3>
            <ul className="space-y-2 text-gray-300">
              <li>Property Care</li>
              <li>Parental Care</li>
              <li>Travel Services</li>
              <li>Emergency Support</li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Support</h3>
            <ul className="space-y-2 text-gray-300">
              <li>24/7 Help Center</li>
              <li>Service Status</li>
              <li>FAQ</li>
              <li>Contact Us</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2024 NRI Local Buddy. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;