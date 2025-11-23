import React, { useState } from 'react';
import { PAGES } from '../constants';

function Header({ currentPage, navigate, currentLocation, cartCount, onSearch }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (page) => {
    navigate(page);
    setMobileOpen(false);
  };

  return (
    <header className="bg-blue-900 text-white shadow-lg sticky top-0 z-30">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between gap-3">
          {/* Logo */}
          <div
            className="flex items-center cursor-pointer"
            onClick={() => handleNavClick(PAGES.HOME)}
          >
            <div className="w-10 h-10 bg-gradient-to-r from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center text-white font-bold text-xl">
              <i className="fas fa-utensils" />
            </div>
            <span className="ml-2 text-xl font-bold text-yellow-400">
              Anand Food
            </span>
          </div>

          {/* Location selector */}
          <button
            type="button"
            className="hidden md:flex items-center space-x-2 cursor-pointer"
            onClick={() => handleNavClick(PAGES.LOCATION)}
          >
            <i className="fas fa-map-marker-alt text-yellow-400" />
            <div className="text-left">
              <div className="text-xs text-gray-300">Delivery to</div>
              <div className="font-medium">
                {currentLocation.name} <i className="fas fa-chevron-down text-xs" />
              </div>
            </div>
          </button>

          {/* Search */}
          <div className="flex-1 mx-2 md:mx-6">
            <div className="relative">
              <input
                type="text"
                placeholder="Search for restaurants or food..."
                className="w-full py-2 px-4 pr-10 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-yellow-500 text-gray-900"
                onChange={(e) => onSearch(e.target.value)}
              />
              <i className="fas fa-search absolute right-3 top-3 text-gray-400" />
            </div>
          </div>

          {/* Login / signup & cart */}
          <div className="flex items-center space-x-4">
            <button
              className="py-2 px-4 text-white hover:text-yellow-400 hidden md:block"
              onClick={() => handleNavClick(PAGES.LOGIN)}
            >
              <i className="fas fa-user mr-1" /> Login
            </button>
            <button
              className="py-2 px-4 bg-gradient-to-r from-yellow-400 to-yellow-600 text-gray-900 rounded-lg hover:opacity-90 font-semibold hidden md:block"
              onClick={() => handleNavClick(PAGES.SIGNUP)}
            >
              <i className="fas fa-user-plus mr-1" /> Sign Up
            </button>
            <button
              type="button"
              className="relative cursor-pointer"
              onClick={() => handleNavClick(PAGES.CART)}
            >
              <i className="fas fa-shopping-cart text-xl text-yellow-400" />
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-6 h-6 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            </button>
            {/* Mobile menu button */}
            <button
              type="button"
              className="md:hidden text-white"
              onClick={() => setMobileOpen((v) => !v)}
            >
              <i className="fas fa-bars text-xl" />
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="md:hidden mt-4 pb-2 border-t border-gray-700 pt-4">
            <div className="flex flex-col space-y-3">
              <span
                className={`text-white hover:text-yellow-400 font-medium cursor-pointer ${
                  currentPage === PAGES.HOME ? 'text-yellow-400' : ''
                }`}
                onClick={() => handleNavClick(PAGES.HOME)}
              >
                Home
              </span>
              <span
                className={`text-white hover:text-yellow-400 font-medium cursor-pointer ${
                  currentPage === PAGES.RESTAURANTS ? 'text-yellow-400' : ''
                }`}
                onClick={() => handleNavClick(PAGES.RESTAURANTS)}
              >
                Restaurants
              </span>
              <span
                className={`text-white hover:text-yellow-400 font-medium cursor-pointer ${
                  currentPage === PAGES.OFFERS ? 'text-yellow-400' : ''
                }`}
                onClick={() => handleNavClick(PAGES.OFFERS)}
              >
                Offers
              </span>
              <span
                className={`text-white hover:text-yellow-400 font-medium cursor-pointer ${
                  currentPage === PAGES.ABOUT ? 'text-yellow-400' : ''
                }`}
                onClick={() => handleNavClick(PAGES.ABOUT)}
              >
                About Us
              </span>
              <div className="flex space-x-4 pt-2">
                <button
                  className="py-2 px-4 text-white hover:text-yellow-400"
                  onClick={() => handleNavClick(PAGES.LOGIN)}
                >
                  <i className="fas fa-user mr-1" /> Login
                </button>
                <button
                  className="py-2 px-4 bg-gradient-to-r from-yellow-400 to-yellow-600 text-gray-900 rounded-lg hover:opacity-90 font-semibold"
                  onClick={() => handleNavClick(PAGES.SIGNUP)}
                >
                  <i className="fas fa-user-plus mr-1" /> Sign Up
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}

export default Header;