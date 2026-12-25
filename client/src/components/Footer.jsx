import React from 'react';
import { Github, Linkedin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center">
        <p className="text-gray-400">&copy; {new Date().getFullYear()} Varun Sukhavasi. All rights reserved.</p>
        <div className="flex space-x-4 mt-4 sm:mt-0">
          <a href="https://github.com/VarunSUK" aria-label="GitHub" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white"><Github /></a>
          <a href="https://linkedin.com/in/varun-sukhavasi/" aria-label="LinkedIn" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white"><Linkedin /></a>
        </div>
      </div>
    </footer>
  );
};

export default Footer; 