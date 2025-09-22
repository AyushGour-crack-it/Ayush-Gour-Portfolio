import React from 'react';
import { FaLinkedin, FaPhone, FaGithub, FaEnvelope } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="w-full bg-gray-50 dark:bg-gray-950 py-8 px-6">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:justify-between sm:items-center gap-6">
        
        {/* Social Icons */}
        <div className="flex gap-6 justify-center sm:justify-start">
          <a
            href="https://www.linkedin.com/in/ayush-gour-7654a1278/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-emerald-500 transform hover:scale-110 transition-all duration-300 text-gray-200"
          >
            <FaLinkedin size={24} />
          </a>
          <a
            href="tel:+918265968179"
            className="hover:text-emerald-500 transform hover:scale-110 transition-all duration-300 text-gray-200"
          >
            <FaPhone size={24} />
          </a>
          <a
            href="https://github.com/AyushGour-crack-it"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-emerald-500 transform hover:scale-110 transition-all duration-300 text-gray-200"
          >
            <FaGithub size={24} />
          </a>
        </div>

        {/* Contact Info */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center sm:justify-start text-center sm:text-left text-sm text-gray-700 dark:text-gray-300">
          <a href="mailto:ayushgour2526@gmail.com" className="hover:text-emerald-500 transition-colors duration-300">
            ayushgour2526@gmail.com
          </a>
          <a href="tel:+918265968179" className="hover:text-emerald-500 transition-colors duration-300">
            +91 8265968179
          </a>
        </div>

        {/* Copyright */}
        <div className="text-center sm:text-right text-xs text-gray-500 dark:text-gray-400">
          &copy; {new Date().getFullYear()} Ayush Gour. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
