import React, { useState } from 'react';

function RestaurantCard({ restaurant, onClick, index }) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  const fallbackImage = "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80";

  return (
    <div
      className="bg-white rounded-3xl shadow-lg overflow-hidden cursor-pointer transform transition-all duration-500 hover:scale-105 hover:shadow-2xl group"
      style={{ animationDelay: `${index * 100}ms` }}
      onClick={onClick}
    >
      {/* Image Container */}
      <div className="relative overflow-hidden">
        <div className="h-48">
          <img
            src={imageError ? fallbackImage : (restaurant.image || restaurant.menu?.[0]?.image || fallbackImage)}
            alt={restaurant.name}
            className={`w-full h-full object-cover transition-all duration-700 group-hover:scale-110 ${
              imageLoaded ? 'opacity-100' : 'opacity-0'
            }`}
            onLoad={() => setImageLoaded(true)}
            onError={() => setImageError(true)}
          />
          
          {/* Loading skeleton */}
          {!imageLoaded && (
            <div className="absolute inset-0 bg-gray-200 animate-pulse"></div>
          )}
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
        
        {/* Hover Overlay */}
        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300"></div>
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
            {restaurant.isPureVeg && (
              <span className="bg-green-100 text-green-800 text-xs py-1 px-2 rounded-full">
                <i className="fas fa-leaf mr-1"></i>Veg
              </span>
            )}
            {restaurant.isBestseller && (
              <span className="bg-orange-100 text-orange-800 text-xs py-1 px-2 rounded-full">
                <i className="fas fa-crown mr-1"></i>Bestseller
              </span>
            )}
          </div>
        </div>
        
        {/* Additional Info */}
        <div className="mt-3 pt-3 border-t border-gray-100">
          <div className="flex items-center justify-between text-xs text-gray-500">
            <span className="flex items-center">
              <i className="fas fa-shopping-bag mr-1"></i>
              {(restaurant.reviews?.length || 50)}+ orders
            </span>
            <span className="flex items-center">
              <i className="fas fa-eye mr-1"></i>
              Popular
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default RestaurantCard;