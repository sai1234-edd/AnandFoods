import React, { useState } from 'react';

// Temporary constants - remove this when you create the actual constants file
const PAGES = {
  HOME: "home",
  RESTAURANTS: "restaurants",
  RESTAURANT_DETAIL: "restaurant-detail",
  OFFERS: "offers",
  ABOUT: "about",
  LOGIN: "login",
  SIGNUP: "signup",
  LOCATION: "location",
  CART: "cart",
  PAYMENT: "payment",
  ORDER_CONFIRMATION: "order-confirmation",
};

function HomePage({ topRestaurants, onSelectRestaurant, navigate }) {
  const [quickFilter, setQuickFilter] = useState('delivery');
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);

  const handleQuickFilter = (filter) => {
    setQuickFilter(filter);
  };

  const handleFindFood = () => {
    navigate(PAGES.RESTAURANTS);
  };

  // Food categories data
  const foodCategories = [
    { key: 'pizza', icon: 'fa-pizza-slice', label: 'Pizza', color: 'bg-red-50', iconColor: 'text-red-600' },
    { key: 'burger', icon: 'fa-hamburger', label: 'Burgers', color: 'bg-orange-50', iconColor: 'text-orange-600' },
    { key: 'dessert', icon: 'fa-ice-cream', label: 'Desserts', color: 'bg-pink-50', iconColor: 'text-pink-600' },
    { key: 'chicken', icon: 'fa-drumstick-bite', label: 'Chicken', color: 'bg-yellow-50', iconColor: 'text-yellow-600' },
    { key: 'bakery', icon: 'fa-bread-slice', label: 'Bakery', color: 'bg-amber-50', iconColor: 'text-amber-600' },
    { key: 'north-indian', icon: 'fa-utensils', label: 'North Indian', color: 'bg-green-50', iconColor: 'text-green-600' },
    { key: 'seafood', icon: 'fa-fish', label: 'Seafood', color: 'bg-blue-50', iconColor: 'text-blue-600' },
    { key: 'healthy', icon: 'fa-leaf', label: 'Healthy', color: 'bg-emerald-50', iconColor: 'text-emerald-600' },
    { key: 'chinese', icon: 'fa-bowl-rice', label: 'Chinese', color: 'bg-red-50', iconColor: 'text-red-600' },
    { key: 'south-indian', icon: 'fa-plate-wheat', label: 'South Indian', color: 'bg-yellow-50', iconColor: 'text-yellow-600' },
  ];

  const offers = [
    {
      id: 1,
      title: "First Order",
      discount: "50% OFF",
      description: "Get 50% off on your first order",
      code: "WELCOME50",
      gradient: "from-purple-500 to-pink-500",
      icon: "fa-gift"
    },
    {
      id: 2,
      title: "Free Delivery",
      discount: "FREE",
      description: "Free delivery on orders above ₹299",
      code: "FREEDEL",
      gradient: "from-green-500 to-blue-500",
      icon: "fa-motorcycle"
    },
    {
      id: 3,
      title: "Weekend Special",
      discount: "30% OFF",
      description: "30% off on all orders this weekend",
      code: "WEEKEND30",
      gradient: "from-orange-500 to-red-500",
      icon: "fa-star"
    }
  ];

  const stats = [
    {
      number: "10K+",
      label: "Happy Customers",
      icon: "fa-users",
      color: "text-blue-600"
    },
    {
      number: "5000+",
      label: "Restaurants",
      icon: "fa-utensils",
      color: "text-green-600"
    },
    {
      number: "50+",
      label: "Cities",
      icon: "fa-map-marker-alt",
      color: "text-red-600"
    },
    {
      number: "24/7",
      label: "Service",
      icon: "fa-clock",
      color: "text-purple-600"
    }
  ];

  return (
    <section id="home" className="page page-active">
      {/* Hero Section with Video Background */}
      <div className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Video Background */}
        <div className="absolute inset-0 z-0">
          <video
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover"
            onLoadedData={() => setIsVideoLoaded(true)}
            poster="https://images.unsplash.com/photo-1504674900247-0877df9cc836?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
          >
            <source src="https://cdn.pixabay.com/video/2023/03/22/160456-806200535_large.mp4" type="video/mp4" />
            {/* Fallback image */}
            <img 
              src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80" 
              alt="Food background" 
              className="w-full h-full object-cover"
            />
          </video>
          
          {/* Dark overlay */}
          <div className="absolute inset-0 bg-black bg-opacity-50"></div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 text-center text-white px-4 max-w-6xl mx-auto">
          <div className={`transform transition-all duration-1000 ${isVideoLoaded ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 tracking-tight">
              <span className="block">Craving</span>
              <span className="block text-yellow-400">Something</span>
              <span className="block">Delicious?</span>
            </h1>
            
            <p className="text-xl md:text-2xl lg:text-3xl mb-8">
              Order food from <span className="text-yellow-400 font-semibold">5000+ restaurants</span><br />
              and get it delivered to your doorstep
            </p>

            {/* Search Bar */}
            <div className="max-w-2xl mx-auto mb-8">
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <i className="fas fa-map-marker-alt text-gray-400"></i>
                </div>
                <input
                  type="text"
                  placeholder="Enter your delivery address..."
                  className="w-full py-4 pl-12 pr-40 rounded-2xl border-0 text-gray-900 text-lg focus:ring-4 focus:ring-yellow-500 focus:ring-opacity-50 shadow-2xl"
                />
                <button
                  className="absolute right-2 top-2 bg-gradient-to-r from-yellow-400 to-yellow-600 text-gray-900 py-3 px-8 rounded-xl hover:opacity-90 font-semibold text-lg transition-all duration-300 hover:scale-105 shadow-lg"
                  onClick={handleFindFood}
                >
                  <i className="fas fa-search mr-2"></i>
                  Find Food
                </button>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="flex justify-center space-x-8 text-sm md:text-base">
              <div className="flex items-center">
                <div className="w-3 h-3 bg-green-400 rounded-full mr-2 animate-pulse"></div>
                <span>30-min delivery</span>
              </div>
              <div className="flex items-center">
                <div className="w-3 h-3 bg-blue-400 rounded-full mr-2 animate-pulse"></div>
                <span>5000+ restaurants</span>
              </div>
              <div className="flex items-center">
                <div className="w-3 h-3 bg-purple-400 rounded-full mr-2 animate-pulse"></div>
                <span>24/7 service</span>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10 animate-bounce">
          
        </div>
      </div>

      {/* Quick filters */}
      <section className="bg-white py-6 border-b shadow-sm sticky top-0 z-20">
        <div className="container mx-auto px-4">
          <div className="flex overflow-x-auto space-x-4 pb-2 scrollbar-hide">
            {[
              { key: 'delivery', label: '🚚 Delivery', icon: 'fa-motorcycle' },
              { key: 'dining', label: '🍽️ Dining', icon: 'fa-utensils' },
              { key: 'nightlife', label: '🌙 Nightlife', icon: 'fa-moon' },
              { key: 'nutrition', label: '🥗 Nutrition', icon: 'fa-apple-alt' },
              { key: 'desserts', label: '🍰 Desserts', icon: 'fa-ice-cream' },
              { key: 'drinks', label: '🥤 Drinks', icon: 'fa-glass-whiskey' },
            ].map((f) => (
              <button
                key={f.key}
                type="button"
                className={`flex items-center space-x-2 px-6 py-3 rounded-full border-2 font-semibold transition-all duration-300 whitespace-nowrap ${
                  quickFilter === f.key 
                    ? 'bg-blue-900 border-blue-900 text-white shadow-lg scale-105' 
                    : 'border-gray-200 text-gray-600 hover:border-blue-900 hover:text-blue-900'
                }`}
                onClick={() => handleQuickFilter(f.key)}
              >
                <i className={`fas ${f.icon}`}></i>
                <span>{f.label}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Special Offers Banner */}
      <section className="py-16 bg-gradient-to-r from-blue-900 via-purple-900 to-blue-900 relative overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-20 h-20 bg-yellow-500 rounded-full animate-ping"></div>
          <div className="absolute top-40 right-20 w-16 h-16 bg-green-500 rounded-full animate-bounce"></div>
          <div className="absolute bottom-20 left-20 w-24 h-24 bg-red-500 rounded-full animate-pulse"></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Special <span className="text-yellow-400">Offers</span> 🎁
            </h2>
            <p className="text-xl text-gray-300">
              Don't miss out on these amazing deals!
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {offers.map((offer, index) => (
              <div
                key={offer.id}
                className="bg-white rounded-2xl p-6 shadow-2xl transform hover:scale-105 transition-all duration-500"
              >
                <div className={`w-16 h-16 bg-gradient-to-r ${offer.gradient} rounded-2xl flex items-center justify-center mb-4 mx-auto`}>
                  <i className={`fas ${offer.icon} text-white text-2xl`}></i>
                </div>
                
                <h3 className="text-2xl font-bold text-center text-gray-800 mb-2">
                  {offer.title}
                </h3>
                
                <div className="text-4xl font-bold text-center mb-3 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                  {offer.discount}
                </div>
                
                <p className="text-gray-600 text-center mb-4">
                  {offer.description}
                </p>
                
                <div className="text-center mb-4">
                  <span className="bg-gray-100 text-gray-800 py-1 px-3 rounded-full text-sm font-mono">
                    {offer.code}
                  </span>
                </div>
                
                <button
                  onClick={() => navigate(PAGES.OFFERS)}
                  className="w-full bg-gradient-to-r from-yellow-400 to-yellow-600 text-gray-900 py-3 rounded-xl font-semibold hover:opacity-90 transition-all duration-300"
                >
                  Grab Offer
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Food categories with horizontal scroll */}
      <section className="py-16 bg-gradient-to-br from-white to-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              What's on your <span className="text-yellow-600">mind?</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Explore our wide variety of food categories and discover your next favorite meal
            </p>
          </div>
          
          <div className="relative">
            <div className="flex overflow-x-auto space-x-6 pb-8 scrollbar-hide scroll-smooth">
              {foodCategories.map((category, index) => (
                <div
                  key={category.key}
                  className="flex-shrink-0 w-32 cursor-pointer group"
                  onClick={() => navigate(PAGES.RESTAURANTS)}
                >
                  <div className="text-center transition-all duration-500 group-hover:scale-110">
                    <div className={`w-20 h-20 ${category.color} rounded-2xl flex items-center justify-center mx-auto mb-3 group-hover:shadow-lg transition-all duration-300 group-hover:rotate-6`}>
                      <i className={`fas ${category.icon} ${category.iconColor} text-2xl`}></i>
                    </div>
                    <span className="text-sm font-semibold text-gray-700 group-hover:text-blue-900 transition-colors duration-300">
                      {category.label}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="text-center p-6 rounded-2xl bg-gradient-to-br from-gray-50 to-white shadow-lg hover:shadow-xl transition-all duration-500 transform hover:scale-105"
              >
                <div className="w-16 h-16 bg-gradient-to-r from-gray-100 to-gray-200 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <i className={`fas ${stat.icon} ${stat.color} text-2xl`}></i>
                </div>
                <div className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600 font-semibold">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Top restaurants with enhanced cards */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-cyan-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Top <span className="text-yellow-600">Restaurants</span> Near You
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Discover the most loved restaurants in your area
            </p>
            <button
              type="button"
              className="bg-gradient-to-r from-yellow-400 to-yellow-600 text-gray-900 py-4 px-8 rounded-xl hover:opacity-90 font-semibold text-lg transition-all duration-300 hover:scale-105 shadow-lg animate-pulse"
              onClick={() => navigate(PAGES.RESTAURANTS)}
            >
              View All Restaurants <i className="fas fa-arrow-right ml-2"></i>
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {topRestaurants && topRestaurants.map((restaurant, index) => (
              <div 
                key={restaurant.id || index} 
                className="bg-white rounded-3xl shadow-lg overflow-hidden cursor-pointer transform transition-all duration-500 hover:scale-105 hover:shadow-2xl group"
                onClick={() => onSelectRestaurant(restaurant.id)}
              >
                {/* Image Container */}
                <div className="relative overflow-hidden">
                  <div className="h-48">
                    <img
                      src={restaurant.image || restaurant.menu?.[0]?.image || "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"}
                      alt={restaurant.name}
                      className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110"
                    />
                  </div>
                  
                  {/* Promo Badge */}
                  <div className="absolute top-3 left-3">
                    <span className="bg-red-500 text-white text-xs font-bold py-1 px-3 rounded-full shadow-lg">
                      20% OFF
                    </span>
                  </div>
                  
                  {/* Delivery Time */}
                  <div className="absolute top-3 right-3 bg-black bg-opacity-70 text-white text-xs py-1 px-2 rounded-full">
                    <i className="fas fa-clock mr-1"></i>
                    {restaurant.deliveryTime || '30 min'}
                  </div>
                  
                  {/* Rating Badge */}
                  <div className="absolute bottom-3 left-3 bg-green-500 text-white text-sm font-bold py-1 px-2 rounded-full flex items-center shadow-lg">
                    <i className="fas fa-star mr-1 text-xs"></i>
                    {restaurant.rating?.toFixed(1) || '4.5'}
                  </div>
                </div>
                
                {/* Content */}
                <div className="p-5">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-lg font-bold text-gray-800 group-hover:text-blue-900 transition-colors duration-300 truncate">
                      {restaurant.name}
                    </h3>
                    <span className="flex items-center text-xs text-gray-500 bg-gray-100 py-1 px-2 rounded-full ml-2 flex-shrink-0">
                      <i className="fas fa-rupee-sign mr-1"></i>
                      {restaurant.costForOne || '300'}
                    </span>
                  </div>
                  
                  <p className="text-gray-600 text-sm mb-3 truncate">
                    {restaurant.cuisine || 'Multi-cuisine'}
                  </p>
                  
                  <div className="flex justify-between items-center">
                    <div className="flex items-center text-gray-500 text-sm">
                      <i className="fas fa-map-marker-alt mr-1 text-xs"></i>
                      <span className="truncate max-w-[120px]">{restaurant.area || 'City Center'}</span>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <span className="bg-green-100 text-green-800 text-xs py-1 px-2 rounded-full">
                        <i className="fas fa-leaf mr-1"></i>Veg
                      </span>
                      <span className="bg-orange-100 text-orange-800 text-xs py-1 px-2 rounded-full">
                        <i className="fas fa-crown mr-1"></i>Popular
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
            How It <span className="text-yellow-600">Works</span>
          </h2>
          <p className="text-xl text-gray-600 text-center mb-12 max-w-2xl mx-auto">
            Get your favorite food delivered in 3 simple steps
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              {
                icon: 'fa-map-marker-alt',
                title: 'Choose Location',
                desc: 'Enter your delivery address to find restaurants near you',
              },
              {
                icon: 'fa-utensils',
                title: 'Order Food',
                desc: 'Browse menus and add items to your cart',
              },
              {
                icon: 'fa-truck',
                title: 'Delivery',
                desc: 'Get your food delivered quickly to your doorstep',
              }
            ].map((step, idx) => (
              <div
                key={idx}
                className="text-center"
              >
                <div className="relative mb-8">
                  <div className="w-24 h-24 bg-gradient-to-br from-yellow-100 to-yellow-200 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300">
                    <i className={`fas ${step.icon} text-yellow-600 text-3xl`} />
                  </div>
                  <div className="absolute -top-2 -right-2 w-10 h-10 bg-yellow-500 text-white rounded-full flex items-center justify-center text-lg font-bold shadow-lg">
                    {idx + 1}
                  </div>
                </div>
                <h3 className="text-2xl font-bold mb-4 text-gray-800">{step.title}</h3>
                <p className="text-gray-600 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="py-20 bg-gradient-to-br from-orange-50 to-red-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
            What Our <span className="text-yellow-600">Customers</span> Say
          </h2>
          <p className="text-xl text-gray-600 text-center mb-12 max-w-2xl mx-auto">
            Don't just take our word for it - hear from our satisfied customers
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: 'Priya Sharma',
                rating: 5,
                comment: 'Anand Food has completely changed my dining experience. The delivery is always on time and the food is fresh and delicious!',
                avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
              },
              {
                name: 'Rahul Verma',
                rating: 4.5,
                comment: 'I love the variety of restaurants available on Anand Food. The app is easy to use and the customer support is excellent.',
                avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
              },
              {
                name: 'Anjali Patel',
                rating: 5,
                comment: 'The offers and discounts on Anand Food are amazing! I always check the app before ordering food anywhere else.',
                avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
              }
            ].map((review, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl shadow-lg p-6 transform hover:scale-105 transition-all duration-300"
              >
                <div className="flex items-center mb-4">
                  <img
                    src={review.avatar}
                    alt={review.name}
                    className="w-12 h-12 rounded-full mr-4 object-cover"
                  />
                  <div>
                    <h4 className="font-bold text-gray-800">{review.name}</h4>
                    <div className="flex text-yellow-400">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <i
                          key={star}
                          className={`fas fa-star${star > review.rating ? '-half-alt' : ''} text-sm`}
                        />
                      ))}
                      <span className="text-gray-500 text-sm ml-2">{review.rating}</span>
                    </div>
                  </div>
                </div>
                <p className="text-gray-600 leading-relaxed">"{review.comment}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* App download */}
      <section className="py-20 bg-gradient-to-r from-blue-900 to-purple-900 text-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-12">
            <div className="md:w-1/2">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Get the <span className="text-yellow-400">Anand Food</span> App
              </h2>
              <p className="text-xl mb-8 text-gray-200">
                We will send you a link, open it on your phone to download the app
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 py-4 px-6 rounded-2xl text-gray-900 focus:outline-none focus:ring-4 focus:ring-yellow-500 focus:ring-opacity-50"
                />
                <button className="bg-gradient-to-r from-yellow-400 to-yellow-600 text-gray-900 py-4 px-8 rounded-2xl font-semibold hover:opacity-90 transition-all duration-300 hover:scale-105 whitespace-nowrap">
                  Share App Link
                </button>
              </div>
              <div className="flex flex-col sm:flex-row gap-6">
                <button className="bg-black bg-opacity-30 hover:bg-opacity-50 py-4 px-8 rounded-2xl font-semibold transition-all duration-300 hover:scale-105 flex items-center justify-center">
                  <i className="fab fa-google-play text-2xl mr-3"></i>
                  <div className="text-left">
                    <div className="text-xs">GET IT ON</div>
                    <div className="text-lg">Google Play</div>
                  </div>
                </button>
                <button className="bg-black bg-opacity-30 hover:bg-opacity-50 py-4 px-8 rounded-2xl font-semibold transition-all duration-300 hover:scale-105 flex items-center justify-center">
                  <i className="fab fa-apple text-2xl mr-3"></i>
                  <div className="text-left">
                    <div className="text-xs">Download on the</div>
                    <div className="text-lg">App Store</div>
                  </div>
                </button>
              </div>
            </div>
            <div className="md:w-1/2 flex justify-center">
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
                  alt="App Screenshot"
                  className="w-full max-w-md rounded-3xl shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-500"
                />
                <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-yellow-400 rounded-2xl flex items-center justify-center text-white text-4xl animate-bounce">
                  <i className="fas fa-download"></i>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </section>
  );
}

export default HomePage;