// src/pages/HomePage.jsx
import React, { useState, useEffect } from 'react'

function HomePage({ restaurants, currentLocation, activeTab, onTabChange, onSelectRestaurant, navigate }) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [selectedCuisine, setSelectedCuisine] = useState(null);
  const [filteredRestaurants, setFilteredRestaurants] = useState(restaurants);
  
  // High-resolution famous dish images for hero carousel
  const heroImages = [
    {
      url: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1920&q=80",
      title: "Authentic Hyderabadi Biryani",
      subtitle: "Aromatic basmati rice with tender meat and rich spices"
    },
    {
      url: "https://images.unsplash.com/photo-1565299585323-38174c13fae8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1920&q=80",
      title: "Gourmet Pizza",
      subtitle: "Wood-fired perfection with fresh ingredients"
    },
    {
      url: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1920&q=80",
      title: "Juicy Burgers",
      subtitle: "100% pure beef with secret sauce"
    },
    {
      url: "https://images.unsplash.com/photo-1563245372-f21724e3856d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1920&q=80",
      title: "Chinese Specialties",
      subtitle: "Authentic flavors from the orient"
    },
    {
      url: "https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1920&q=80",
      title: "Traditional Curries",
      subtitle: "Rich, creamy and full of flavor"
    }
  ];

  // Auto-slide effect
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroImages.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  // Food categories for quick bites - circular cards with dish images only
  const foodCategories = [
    { 
      key: 'biryani', 
      label: 'Biryani', 
      image: 'https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      cuisineType: 'biryani'
    },
    { 
      key: 'pizza', 
      label: 'Pizza', 
      image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      cuisineType: 'pizza'
    },
    { 
      key: 'burger', 
      label: 'Burgers', 
      image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      cuisineType: 'burger'
    },
    { 
      key: 'north-indian', 
      label: 'North Indian', 
      image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      cuisineType: 'north-indian'
    },
    { 
      key: 'south-indian', 
      label: 'South Indian', 
      image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      cuisineType: 'south-indian'
    },
    { 
      key: 'chinese', 
      label: 'Chinese', 
      image: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      cuisineType: 'chinese'
    },
    { 
      key: 'desserts', 
      label: 'Desserts', 
      image: 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      cuisineType: 'desserts'
    },
    { 
      key: 'thai', 
      label: 'Thai', 
      image: 'https://images.unsplash.com/photo-1559314809-0f155186b3ac?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      cuisineType: 'thai'
    },
    { 
      key: 'mexican', 
      label: 'Mexican', 
      image: 'https://images.unsplash.com/photo-1565299585323-38174c13fae8?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      cuisineType: 'mexican'
    },
    { 
      key: 'seafood', 
      label: 'Seafood', 
      image: 'https://images.unsplash.com/photo-1599084993091-1cb5c0721cc6?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      cuisineType: 'seafood'
    }
  ];

  // Filter restaurants based on selected cuisine
  useEffect(() => {
    if (selectedCuisine) {
      const filtered = restaurants.filter(restaurant => 
        restaurant.cuisineType === selectedCuisine
      );
      setFilteredRestaurants(filtered);
    } else {
      setFilteredRestaurants(restaurants);
    }
  }, [selectedCuisine, restaurants]);

  // Handle quick bite category click
  const handleQuickBiteClick = (cuisineType) => {
    if (selectedCuisine === cuisineType) {
      // If same category is clicked again, clear filter
      setSelectedCuisine(null);
    } else {
      setSelectedCuisine(cuisineType);
    }
  };

  // Clear filter function
  const clearFilter = () => {
    setSelectedCuisine(null);
  };

  // Nightlife venues data
  const nightlifeVenues = restaurants.filter(r => r.nightlife).map(restaurant => ({
    ...restaurant,
    type: restaurant.cuisineType === 'multi-cuisine' ? 'Lounge & Bar' : 
          restaurant.cuisineType === 'continental' ? 'Pub' : 'Restro Bar',
    timing: '7:00 PM - 1:00 AM',
    music: ['Live Music', 'DJ'][Math.floor(Math.random() * 2)],
    entryFee: restaurant.cost > 3 ? '₹1000 Cover' : '₹500 Cover'
  }));

  // Dining out restaurants (high dining rating)
  const diningOutRestaurants = restaurants.filter(r => r.diningRating >= 4.0).map(restaurant => ({
    ...restaurant,
    ambiance: ['Fine Dining', 'Casual Dining', 'Family Restaurant'][Math.floor(Math.random() * 3)],
    features: ['Outdoor Seating', 'Rooftop', 'AC Hall'][Math.floor(Math.random() * 3)]
  }));

  // Render rating stars
  const renderStars = (rating) => {
    return (
      <div className="flex items-center">
        <div className="flex text-yellow-400">
          {[1, 2, 3, 4, 5].map((star) => (
            <svg
              key={star}
              className={`w-3 h-3 ${star <= Math.floor(rating) ? 'fill-current' : 'text-gray-300'}`}
              viewBox="0 0 20 20"
            >
              <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/>
            </svg>
          ))}
        </div>
        <span className="ml-1 text-xs font-semibold">{rating}</span>
      </div>
    );
  };

  // Restaurant Card Component
  const RestaurantCard = ({ restaurant, type = 'delivery' }) => (
    <div 
      className="bg-white rounded-2xl shadow-lg overflow-hidden cursor-pointer transform transition-all duration-300 hover:scale-105 hover:shadow-xl border border-gray-100"
      onClick={() => onSelectRestaurant(restaurant.id)}
    >
      {/* Image Container */}
      <div className="relative h-48 overflow-hidden">
        <img 
          src={restaurant.image} 
          alt={restaurant.name}
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
        />
        
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {restaurant.offers && restaurant.offers.map((offer, index) => (
            <span key={index} className="bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full shadow-lg">
              {offer}
            </span>
          ))}
          {restaurant.isBestseller && (
            <span className="bg-orange-500 text-white text-xs font-bold px-2 py-1 rounded-full shadow-lg">
              Bestseller
            </span>
          )}
        </div>

        {/* Delivery Time */}
        <div className="absolute top-3 right-3 bg-black bg-opacity-70 text-white text-xs px-2 py-1 rounded-full">
          <span className="flex items-center">
            <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd"/>
            </svg>
            {restaurant.deliveryTime}
          </span>
        </div>

        {/* Rating Badge */}
        <div className="absolute bottom-3 left-3 bg-white text-gray-800 text-sm font-bold px-2 py-1 rounded-full flex items-center shadow-lg">
          {renderStars(restaurant.rating)}
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Header */}
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-lg font-bold text-gray-800 line-clamp-1 flex-1 mr-2">
            {restaurant.name}
          </h3>
          <div className="flex items-center text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full whitespace-nowrap">
            <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM4.332 8.027a6.012 6.012 0 011.912-2.706C6.512 5.73 6.974 6 7.5 6A1.5 1.5 0 019 7.5V8a2 2 0 004 0 2 2 0 011.523-1.943A5.977 5.977 0 0116 10c0 .34-.028.675-.083 1H15a2 2 0 00-2 2v2.197A5.973 5.973 0 0110 16v-2a2 2 0 00-2-2 2 2 0 01-2-2 2 2 0 00-1.668-1.973z" clipRule="evenodd"/>
            </svg>
            {restaurant.costForOne}
          </div>
        </div>

        {/* Cuisine */}
        <p className="text-gray-600 text-sm mb-3 line-clamp-1">
          {restaurant.cuisine}
        </p>

        {/* Additional Info based on type */}
        {type === 'dining' && (
          <div className="flex items-center justify-between text-xs text-gray-500 mb-2">
            <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded">
              {restaurant.ambiance}
            </span>
            <span className="flex items-center">
              <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10 12a2 2 0 100-4 2 2 0 000 4z"/>
                <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd"/>
              </svg>
              {restaurant.features}
            </span>
          </div>
        )}

        {type === 'nightlife' && (
          <div className="space-y-1 text-xs text-gray-600 mb-2">
            <div className="flex items-center">
              <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd"/>
              </svg>
              {restaurant.timing}
            </div>
            <div className="flex items-center">
              <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M9.383 3.076A1 1 0 0110 4v12a1 1 0 01-1.707.707L4.586 13H2a1 1 0 01-1-1V8a1 1 0 011-1h2.586l3.707-3.707a1 1 0 011.09-.217zM14.657 2.929a1 1 0 011.414 0A9.972 9.972 0 0119 10a9.972 9.972 0 01-2.929 7.071 1 1 0 01-1.414-1.414A7.971 7.971 0 0017 10c0-2.21-.894-4.208-2.343-5.657a1 1 0 010-1.414zm-2.829 2.828a1 1 0 011.415 0A5.983 5.983 0 0115 10a5.984 5.984 0 01-1.757 4.243 1 1 0 01-1.415-1.415A3.984 3.984 0 0013 10a3.983 3.983 0 00-1.172-2.828 1 1 0 010-1.415z" clipRule="evenodd"/>
              </svg>
              {restaurant.music}
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="flex justify-between items-center pt-2 border-t border-gray-100">
          <div className="flex items-center text-xs text-gray-500">
            <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd"/>
            </svg>
            <span className="line-clamp-1 max-w-[100px]">{restaurant.area}</span>
          </div>
          <div className="text-xs text-gray-500">
            {restaurant.reviews.toLocaleString()}+ reviews
          </div>
        </div>
      </div>
    </div>
  );

  // Circular Quick Bite Card Component - Only Dish Images
  const QuickBiteCard = ({ category }) => {
    const isSelected = selectedCuisine === category.cuisineType;
    
    return (
      <div 
        className="flex flex-col items-center group cursor-pointer"
        onClick={() => handleQuickBiteClick(category.cuisineType)}
      >
        <div className={`relative w-16 h-16 md:w-20 md:h-20 rounded-full shadow-lg transform transition-all duration-300 group-hover:scale-110 group-hover:shadow-xl overflow-hidden border-2 ${
          isSelected ? 'border-orange-500 border-3' : 'border-white'
        }`}>
          {/* High-clarity dish image */}
          <img 
            src={category.image} 
            alt={category.label}
            className="w-full h-full object-cover"
          />
          
          {/* Dark overlay on hover */}
          <div className={`absolute inset-0 transition-all duration-300 ${
            isSelected ? 'bg-orange-500 bg-opacity-20' : 'bg-black bg-opacity-0 group-hover:bg-opacity-10'
          }`}></div>
          
          {/* Selection indicator */}
          {isSelected && (
            <div className="absolute top-1 right-1 w-3 h-3 bg-orange-500 rounded-full border-2 border-white"></div>
          )}
        </div>
        
        {/* Label */}
        <span className={`mt-2 text-xs font-medium text-center transition-colors duration-300 max-w-[70px] leading-tight ${
          isSelected ? 'text-orange-600 font-bold' : 'text-gray-700 group-hover:text-gray-900'
        }`}>
          {category.label}
        </span>
      </div>
    );
  };

  // Get display restaurants based on active tab
  const getDisplayRestaurants = () => {
    if (activeTab === 'dining') {
      return selectedCuisine 
        ? diningOutRestaurants.filter(r => r.cuisineType === selectedCuisine)
        : diningOutRestaurants;
    } else if (activeTab === 'nightlife') {
      return selectedCuisine
        ? nightlifeVenues.filter(r => r.cuisineType === selectedCuisine)
        : nightlifeVenues;
    } else {
      return filteredRestaurants;
    }
  };

  const displayRestaurants = getDisplayRestaurants();

  return (
    <section className="page page-active">
      {/* Enhanced Hero Section with High-Clarity Dish Images */}
      <div className="relative h-64 md:h-80 lg:h-96 overflow-hidden">
        {/* Carousel Slides */}
        <div className="relative h-full">
          {heroImages.map((image, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-1000 ${
                index === currentSlide ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <img
                src={image.url}
                alt={image.title}
                className="w-full h-full object-cover"
              />
              
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent"></div>
              
              {/* Content */}
              <div className="absolute bottom-6 left-4 md:left-8 lg:left-12 text-white max-w-md">
                <h1 className="text-xl md:text-3xl lg:text-4xl font-bold mb-2 leading-tight">
                  {image.title}
                </h1>
                <p className="text-sm md:text-base lg:text-lg mb-4 opacity-90 leading-tight">
                  {image.subtitle}
                </p>
                <button 
                  onClick={() => navigate('restaurants')}
                  className="bg-orange-500 hover:bg-orange-600 text-white px-4 md:px-6 py-2 rounded-full font-semibold text-xs md:text-sm transition-all duration-300 transform hover:scale-105 shadow-lg"
                >
                  Order Now
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Carousel Indicators */}
        <div className="absolute bottom-3 left-1/2 transform -translate-x-1/2 flex space-x-1">
          {heroImages.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                index === currentSlide ? 'bg-white w-4' : 'bg-white/50'
              }`}
            />
          ))}
        </div>

        {/* Location Badge */}
        <div className="absolute top-4 left-4">
          <div className="bg-black/70 text-white px-3 py-1.5 rounded-full backdrop-blur-sm">
            <span className="flex items-center text-xs">
              <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd"/>
              </svg>
              {currentLocation.name}
            </span>
          </div>
        </div>
      </div>

      {/* Delivery, Dining Out, Nightlife Tabs - Mobile Optimized */}
      <div className="bg-white border-b sticky top-0 z-10 shadow-sm">
        <div className="container mx-auto px-3">
          <div className="flex space-x-2 overflow-x-auto scrollbar-hide py-2">
            {[
              { 
                key: 'delivery', 
                label: 'Delivery', 
                icon: (
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                )
              },
              { 
                key: 'dining', 
                label: 'Dining Out', 
                icon: (
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 22V12h6v10" />
                  </svg>
                )
              },
              { 
                key: 'nightlife', 
                label: 'Nightlife', 
                icon: (
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                  </svg>
                )
              }
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => {
                  onTabChange(tab.key);
                  setSelectedCuisine(null); // Clear filter when switching tabs
                }}
                className={`flex items-center py-2 px-4 rounded-full border transition-all flex-shrink-0 ${
                  activeTab === tab.key
                    ? 'border-orange-500 bg-orange-50 text-orange-600'
                    : 'border-gray-200 text-gray-500 hover:text-gray-700'
                }`}
              >
                <span className="mr-2">{tab.icon}</span>
                <span className="font-semibold text-sm">{tab.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="container mx-auto px-3 py-4">
        
        {/* Quick Bites Section - Circular Dish Images Only */}
        {activeTab === 'delivery' && (
          <div className="mb-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-gray-800">Quick Bites</h2>
              <div className="flex items-center space-x-2">
                {selectedCuisine && (
                  <button 
                    onClick={clearFilter}
                    className="text-orange-500 text-xs font-semibold hover:text-orange-600 transition-colors flex items-center"
                  >
                    Clear Filter
                    <svg className="w-3 h-3 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                )}
                <button className="text-orange-500 text-xs font-semibold hover:text-orange-600 transition-colors">
                  View All
                </button>
              </div>
            </div>
            
            {/* Horizontal Scroll Container for Mobile */}
            <div className="relative">
              <div className="flex space-x-4 md:space-x-6 overflow-x-auto pb-2 scrollbar-hide">
                {foodCategories.map((category) => (
                  <QuickBiteCard key={category.key} category={category} />
                ))}
              </div>
              
              {/* Gradient Fade Effect for Mobile */}
              <div className="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-white to-transparent pointer-events-none"></div>
            </div>
          </div>
        )}

        {/* Content based on active tab */}
        <div>
          {/* Header with count and filter info */}
          <div className="flex justify-between items-center mb-4">
            <div>
              <h2 className="text-lg font-bold text-gray-800">
                {activeTab === 'delivery' && `Restaurants near you`}
                {activeTab === 'dining' && `Dining in ${currentLocation.name}`}
                {activeTab === 'nightlife' && `Nightlife in ${currentLocation.name}`}
              </h2>
              {selectedCuisine && (
                <p className="text-sm text-orange-600 mt-1">
                  Showing {foodCategories.find(cat => cat.cuisineType === selectedCuisine)?.label} restaurants
                </p>
              )}
            </div>
            <span className="text-gray-600 bg-gray-100 px-2 py-1 rounded-full text-xs">
              {displayRestaurants.length} {displayRestaurants.length === 1 ? 'place' : 'places'}
            </span>
          </div>
          
          {displayRestaurants.length === 0 ? (
            <div className="text-center py-8 bg-white rounded-xl shadow-sm border border-gray-100">
              <div className="text-4xl mb-3">
                {activeTab === 'delivery' && '🍽️'}
                {activeTab === 'dining' && '🏨'}
                {activeTab === 'nightlife' && '🎉'}
              </div>
              <h3 className="text-base font-semibold mb-2 text-gray-800">
                {selectedCuisine 
                  ? `No ${foodCategories.find(cat => cat.cuisineType === selectedCuisine)?.label} restaurants found`
                  : 'No restaurants found'
                }
              </h3>
              <p className="text-gray-600 mb-4 text-sm">
                {selectedCuisine 
                  ? `Try a different cuisine or clear the filter`
                  : activeTab === 'delivery' ? `Try selecting a different location`
                  : activeTab === 'dining' ? `Try delivery or check other areas`
                  : `Try areas like Jubilee Hills`
                }
              </p>
              {selectedCuisine ? (
                <button
                  onClick={clearFilter}
                  className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg font-semibold transition-colors text-xs"
                >
                  Clear Filter
                </button>
              ) : (
                <button
                  onClick={() => navigate('location')}
                  className={`px-4 py-2 rounded-lg font-semibold transition-colors text-xs ${
                    activeTab === 'delivery' ? 'bg-orange-500 hover:bg-orange-600 text-white' :
                    activeTab === 'dining' ? 'bg-blue-500 hover:bg-blue-600 text-white' :
                    'bg-purple-500 hover:bg-purple-600 text-white'
                  }`}
                >
                  Change Location
                </button>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {displayRestaurants.map(restaurant => (
                <RestaurantCard 
                  key={restaurant.id} 
                  restaurant={restaurant} 
                  type={activeTab}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export default HomePage