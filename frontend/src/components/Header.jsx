import React from 'react';

const Header = () => {
  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-5xl mx-auto px-4 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="text-2xl font-bold text-blue-600">⚙️</div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Machine Engineer</h1>
            <p className="text-xs text-gray-500">Professional Portfolio</p>
          </div>
        </div>
        <nav className="hidden md:flex gap-6">
          <a href="#profile" className="text-gray-600 hover:text-blue-600 font-semibold">Profile</a>
          <a href="#gallery" className="text-gray-600 hover:text-blue-600 font-semibold">Work</a>
          <a href="#contact" className="text-gray-600 hover:text-blue-600 font-semibold">Contact</a>
        </nav>
      </div>
    </header>
  );
};

export default Header;
