import React from 'react';
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-10 mt-12 w-full">
      {/* Use mx-auto max-w-6xl on inner div to center and limit content width */}
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-20">
        
        {/* About Section */}
        <div>
          <h3 className="text-xl font-semibold mb-4 text-white">About Us</h3>
          <p className="text-gray-400">
            Your trusted platform for booking the best hotels worldwide. Experience comfort, luxury, and amazing deals all in one place.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-semibold mb-4 text-white">Quick Links</h3>
          <ul>
            <li className="mb-2 hover:text-white cursor-pointer">Home</li>
            <li className="mb-2 hover:text-white cursor-pointer">Hotels</li>
            <li className="mb-2 hover:text-white cursor-pointer">About</li>
            <li className="mb-2 hover:text-white cursor-pointer">Contact</li>
            <li className="mb-2 hover:text-white cursor-pointer">Privacy Policy</li>
          </ul>
        </div>

        {/* Contact & Social */}
        <div>
          <h3 className="text-xl font-semibold mb-4 text-white">Contact</h3>
          <p>Email: support@yourhotelapp.com</p>
          <p>Phone: +1 (555) 123-4567</p>
          <div className="flex gap-4 mt-4 text-gray-400">
            <a href="#" aria-label="Facebook" className="hover:text-white"><FaFacebookF size={20} /></a>
            <a href="#" aria-label="Twitter" className="hover:text-white"><FaTwitter size={20} /></a>
            <a href="#" aria-label="Instagram" className="hover:text-white"><FaInstagram size={20} /></a>
            <a href="#" aria-label="LinkedIn" className="hover:text-white"><FaLinkedinIn size={20} /></a>
          </div>
        </div>
      </div>

      <div className="text-center text-gray-500 mt-8">
        &copy; {new Date().getFullYear()} YourHotelApp. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
