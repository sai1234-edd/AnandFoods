import React from 'react';

function RestaurantsPage({ restaurants, onSelectRestaurant }) {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-6">All Restaurants</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {restaurants && restaurants.map((restaurant) => (
          <div 
            key={restaurant.id} 
            className="bg-white rounded-lg shadow-md overflow-hidden cursor-pointer"
            onClick={() => onSelectRestaurant(restaurant.id)}
          >
            <img
              src={restaurant.image}
              alt={restaurant.name}
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <h3 className="text-xl font-bold">{restaurant.name}</h3>
              <p className="text-gray-600">{restaurant.cuisine}</p>
              <div className="flex items-center mt-2">
                <span className="bg-green-500 text-white text-xs px-2 py-1 rounded">
                  {restaurant.rating} ★
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default RestaurantsPage;