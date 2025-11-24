import React, { useState, useEffect } from 'react';

function Header({ currentPage, navigate, currentLocation, cartCount, onSearch, restaurants }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchSuggestions, setSearchSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);

  // Hyderabad locations
  const hyderabadLocations = [
    'KPHB', 'Gachibowli', 'Madhapur', 'Hitech City', 'Jubilee Hills', 
    'Banjara Hills', 'Ameerpet', 'Secunderabad', 'Kondapur', 'Miyapur',
    'Kukatpally', 'Manikonda', 'Financial District', 'Nanakramguda'
  ];

  // Search suggestions
  useEffect(() => {
    if (searchQuery.length > 2) {
      const suggestions = [];
      
      // Restaurant name matches
      restaurants?.forEach(restaurant => {
        if (restaurant.name.toLowerCase().includes(searchQuery.toLowerCase())) {
          suggestions.push({
            type: 'restaurant',
            name: restaurant.name,
            cuisine: restaurant.cuisine,
            area: restaurant.area,
            id: restaurant.id
          });
        }
      });

      // Cuisine matches
      const cuisines = ['Biryani', 'Pizza', 'North Indian', 'Chinese', 'South Indian', 'Fast Food', 'Desserts'];
      cuisines.forEach(cuisine => {
        if (cuisine.toLowerCase().includes(searchQuery.toLowerCase())) {
          suggestions.push({
            type: 'cuisine',
            name: cuisine,
            description: `${cuisine} restaurants`
          });
        }
      });

      // Dish matches
      const dishes = ['Hyderabadi Biryani', 'Butter Chicken', 'Paneer Tikka', 'Chicken Shawarma', 'Chocolate Cake'];
      dishes.forEach(dish => {
        if (dish.toLowerCase().includes(searchQuery.toLowerCase())) {
          suggestions.push({
            type: 'dish',
            name: dish,
            description: `${dish} available in restaurants`
          });
        }
      });

      setSearchSuggestions(suggestions.slice(0, 8));
      setShowSuggestions(true);
    } else {
      setSearchSuggestions([]);
      setShowSuggestions(false);
    }
  }, [searchQuery, restaurants]);

  const handleNavClick = (page) => {
    navigate(page);
    setMobileOpen(false);
  };

  const handleSuggestionClick = (suggestion) => {
    if (suggestion.type === 'restaurant') {
      navigate('restaurant-detail', suggestion.id);
    } else {
      onSearch(suggestion.name);
    }
    setShowSuggestions(false);
    setSearchQuery('');
  };

  const handleSearchChange = (value) => {
    setSearchQuery(value);
    onSearch(value);
  };

  return (
    <header className="bg-gradient-to-r from-blue-900 to-purple-900 text-white shadow-xl sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between gap-4">
          {/* Logo */}
          <div
            className="flex items-center cursor-pointer group"
            onClick={() => handleNavClick('home')}
          >
            <div className="w-12 h-12 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg transform group-hover:scale-105 transition-transform duration-300">
              <i className="fas fa-utensils" />
            </div>
            <div className="ml-3">
              <span className="text-2xl font-bold text-yellow-400 block leading-tight">
                Anand Food
              </span>
              <span className="text-xs text-gray-300 block">Delicious Delivered</span>
            </div>
          </div>

          {/* Location Selector */}
          <div className="hidden lg:flex items-center space-x-2 cursor-pointer group relative">
            <button
              type="button"
              className="flex items-center space-x-2 bg-white bg-opacity-10 hover:bg-opacity-20 rounded-lg px-4 py-2 transition-all duration-300"
              onClick={() => handleNavClick('location')}
            >
              <i className="fas fa-map-marker-alt text-yellow-400 text-lg" />
              <div className="text-left">
                <div className="text-xs text-gray-300">Delivery to</div>
                <div className="font-medium text-sm flex items-center">
                  {currentLocation.name} 
                  <i className="fas fa-chevron-down text-xs ml-1" />
                </div>
              </div>
            </button>
            
            {/* Location Dropdown */}
            <div className="absolute top-full left-0 mt-2 w-64 bg-white rounded-lg shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50">
              <div className="p-4">
                <h3 className="font-semibold text-gray-800 mb-3">Hyderabad Locations</h3>
                <div className="grid grid-cols-2 gap-2">
                  {hyderabadLocations.map((location, index) => (
                    <button
                      key={index}
                      className="text-left p-2 text-sm text-gray-700 hover:bg-blue-50 rounded-lg transition-colors"
                      onClick={() => handleNavClick('location')}
                    >
                      {location}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Search Bar */}
          <div className="flex-1 max-w-2xl mx-4 relative">
            <div className="relative">
              <input
                type="text"
                placeholder="Search for restaurants, cuisine or dishes..."
                className="w-full py-3 px-4 pr-12 rounded-xl border-0 focus:outline-none focus:ring-4 focus:ring-yellow-500 focus:ring-opacity-50 text-gray-900 shadow-lg"
                value={searchQuery}
                onChange={(e) => handleSearchChange(e.target.value)}
                onFocus={() => searchQuery.length > 2 && setShowSuggestions(true)}
              />
              <i className="fas fa-search absolute right-4 top-3 text-gray-400" />
              
              {/* Search Suggestions */}
              {showSuggestions && searchSuggestions.length > 0 && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-2xl border border-gray-200 max-h-96 overflow-y-auto z-50">
                  {searchSuggestions.map((suggestion, index) => (
                    <div
                      key={index}
                      className="p-3 hover:bg-gray-50 cursor-pointer border-b border-gray-100 last:border-b-0 transition-colors"
                      onClick={() => handleSuggestionClick(suggestion)}
                    >
                      <div className="flex items-center">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center mr-3 ${
                          suggestion.type === 'restaurant' ? 'bg-blue-100 text-blue-600' :
                          suggestion.type === 'cuisine' ? 'bg-green-100 text-green-600' :
                          'bg-orange-100 text-orange-600'
                        }`}>
                          <i className={`fas ${
                            suggestion.type === 'restaurant' ? 'fa-store' :
                            suggestion.type === 'cuisine' ? 'fa-utensils' :
                            'fa-utensil-spoon'
                          } text-xs`} />
                        </div>
                        <div className="flex-1">
                          <div className="font-semibold text-gray-800">{suggestion.name}</div>
                          <div className="text-sm text-gray-500">
                            {suggestion.type === 'restaurant' ? 
                              `${suggestion.cuisine} • ${suggestion.area}` : 
                              suggestion.description
                            }
                          </div>
                        </div>
                        <i className="fas fa-chevron-right text-gray-400 text-sm" />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Auth Buttons & Cart */}
          <div className="flex items-center space-x-3">
            <button
              className="hidden lg:flex items-center py-2 px-4 text-white hover:text-yellow-400 transition-colors duration-300 bg-white bg-opacity-10 hover:bg-opacity-20 rounded-lg"
              onClick={() => handleNavClick('login')}
            >
              <i className="fas fa-user mr-2" />
              <span>Login</span>
            </button>
            <button
              className="hidden lg:flex items-center py-2 px-4 bg-gradient-to-r from-yellow-400 to-orange-500 text-gray-900 rounded-xl hover:shadow-lg transform hover:scale-105 transition-all duration-300 font-semibold"
              onClick={() => handleNavClick('signup')}
            >
              <i className="fas fa-user-plus mr-2" />
              <span>Sign Up</span>
            </button>
            <button
              type="button"
              className="relative cursor-pointer group"
              onClick={() => handleNavClick('cart')}
            >
              <div className="w-12 h-12 bg-white bg-opacity-10 hover:bg-opacity-20 rounded-xl flex items-center justify-center transition-all duration-300 group-hover:scale-110">
                <i className="fas fa-shopping-cart text-xl text-yellow-400" />
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-6 h-6 rounded-full flex items-center justify-center font-bold shadow-lg">
                  {cartCount}
                </span>
              </div>
            </button>
            
            {/* Mobile menu button */}
            <button
              type="button"
              className="lg:hidden w-12 h-12 bg-white bg-opacity-10 hover:bg-opacity-20 rounded-xl flex items-center justify-center transition-colors"
              onClick={() => setMobileOpen(v => !v)}
            >
              <i className="fas fa-bars text-xl" />
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="lg:hidden mt-4 pb-4 border-t border-gray-700 pt-4">
            <div className="flex flex-col space-y-4">
              {/* Mobile Location */}
              <button
                className="flex items-center space-x-3 p-3 bg-white bg-opacity-10 rounded-lg"
                onClick={() => handleNavClick('location')}
              >
                <i className="fas fa-map-marker-alt text-yellow-400" />
                <div className="text-left">
                  <div className="text-xs text-gray-300">Delivery to</div>
                  <div className="font-medium">{currentLocation.name}</div>
                </div>
              </button>

              {/* Navigation Links */}
              <div className="grid grid-cols-2 gap-3">
                <button
                  className={`p-3 rounded-lg text-left transition-colors ${
                    currentPage === 'home' ? 'bg-yellow-500 text-gray-900' : 'bg-white bg-opacity-10 hover:bg-opacity-20'
                  }`}
                  onClick={() => handleNavClick('home')}
                >
                  <i className="fas fa-home mr-2" />
                  Home
                </button>
                <button
                  className={`p-3 rounded-lg text-left transition-colors ${
                    currentPage === 'restaurants' ? 'bg-yellow-500 text-gray-900' : 'bg-white bg-opacity-10 hover:bg-opacity-20'
                  }`}
                  onClick={() => handleNavClick('restaurants')}
                >
                  <i className="fas fa-utensils mr-2" />
                  Restaurants
                </button>
                <button
                  className={`p-3 rounded-lg text-left transition-colors ${
                    currentPage === 'offers' ? 'bg-yellow-500 text-gray-900' : 'bg-white bg-opacity-10 hover:bg-opacity-20'
                  }`}
                  onClick={() => handleNavClick('offers')}
                >
                  <i className="fas fa-tag mr-2" />
                  Offers
                </button>
                <button
                  className={`p-3 rounded-lg text-left transition-colors ${
                    currentPage === 'about' ? 'bg-yellow-500 text-gray-900' : 'bg-white bg-opacity-10 hover:bg-opacity-20'
                  }`}
                  onClick={() => handleNavClick('about')}
                >
                  <i className="fas fa-info-circle mr-2" />
                  About Us
                </button>
              </div>

              {/* Mobile Auth Buttons */}
              <div className="flex space-x-3 pt-2">
                <button
                  className="flex-1 py-3 px-4 text-white hover:text-yellow-400 transition-colors duration-300 bg-white bg-opacity-10 hover:bg-opacity-20 rounded-lg text-center"
                  onClick={() => handleNavClick('login')}
                >
                  <i className="fas fa-user mr-2" />
                  Login
                </button>
                <button
                  className="flex-1 py-3 px-4 bg-gradient-to-r from-yellow-400 to-orange-500 text-gray-900 rounded-xl hover:shadow-lg transform hover:scale-105 transition-all duration-300 font-semibold text-center"
                  onClick={() => handleNavClick('signup')}
                >
                  <i className="fas fa-user-plus mr-2" />
                  Sign Up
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