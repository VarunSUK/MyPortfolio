import React from 'react';

const Navbar = () => {
  return (
    <nav className="bg-gray-900/80 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <span className="hidden text-white font-bold text-xl sm:inline">Portfolio</span>
          </div>
          <div className="overflow-x-auto">
            <div className="ml-4 flex items-baseline md:ml-10 md:space-x-4">
              <a href="#about" className="text-gray-300 hover:bg-gray-700 hover:text-white px-2 py-2 rounded-md text-xs sm:px-3 sm:text-sm font-medium">About</a>
              <a href="#skills" className="text-gray-300 hover:bg-gray-700 hover:text-white px-2 py-2 rounded-md text-xs sm:px-3 sm:text-sm font-medium">Skills</a>
              <a href="#projects" className="text-gray-300 hover:bg-gray-700 hover:text-white px-2 py-2 rounded-md text-xs sm:px-3 sm:text-sm font-medium">Projects</a>
              <a href="#blog" className="text-gray-300 hover:bg-gray-700 hover:text-white px-2 py-2 rounded-md text-xs sm:px-3 sm:text-sm font-medium">Blog</a>
              <a href="#contact" className="text-gray-300 hover:bg-gray-700 hover:text-white px-2 py-2 rounded-md text-xs sm:px-3 sm:text-sm font-medium">Contact</a>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar; 