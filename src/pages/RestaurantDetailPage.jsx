import React, { useMemo, useState } from 'react';

function RestaurantDetailPage({
  restaurant,
  cart,
  menuFilter,
  setMenuFilter,
  onAddToCart,
  onChangeQty,
  navigate
}) {
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedItem, setSelectedItem] = useState(null);
  const [showItemModal, setShowItemModal] = useState(false);
  const [cookingRequest, setCookingRequest] = useState('');
  const [selectedExtras, setSelectedExtras] = useState([]);

  const cartMap = useMemo(() => {
    const m = new Map();
    cart.forEach((c) => {
      if (c.restaurantId === restaurant.id) {
        m.set(c.id, c.quantity);
      }
    });
    return m;
  }, [cart, restaurant.id]);

  // Sample Pista House data
  const pistaHouseData = {
    id: 1,
    name: "Pista House",
    rating: 3.4,
    reviews: 46,
    deliveryRating: 4.3,
    deliveryReviews: "36.5K",
    cuisine: "Middle Eastern, Chinese, Biryani, Hyderabadi, North Indian, Fast Food, Mughlai, Kebab",
    address: "20-4-137/1 - 8, Shah Ali Banda, Circle 5, Charminar, Hyderabad",
    timing: "12midnight – 1am, 12noon – 12midnight (Today)",
    phone: "+919396500786",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
    isOpen: true,
    costForOne: "₹400 for one",
    deliveryTime: "30-40 min"
  };

  const menuItems = [
    // Biryanis
    {
      id: 1,
      name: "Hyderabadi Chicken Dum Biryani",
      price: 320,
      category: "non-veg",
      recommended: true,
      bestseller: true,
      image: "https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      description: "Authentic Hyderabadi dum biryani with tender chicken pieces and aromatic basmati rice",
      extras: [
        { id: 1, name: "Extra Mirchi Ka Salan", price: 30 },
        { id: 2, name: "Extra Raita", price: 25 },
        { id: 3, name: "Extra Salad", price: 20 }
      ],
      beverages: [
        { id: 1, name: "Coca Cola", price: 40 },
        { id: 2, name: "Mirinda", price: 40 },
        { id: 3, name: "Bottled Water", price: 20 }
      ]
    },
    {
      id: 2,
      name: "Mutton Biryani",
      price: 380,
      category: "non-veg",
      recommended: true,
      image: "https://images.unsplash.com/photo-1563379091339-03246963d96b?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
    },
    {
      id: 3,
      name: "Veg Biryani",
      price: 220,
      category: "veg",
      image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
    },
    // Kebabs
    {
      id: 4,
      name: "Chicken Tikka Kebab",
      price: 280,
      category: "non-veg",
      bestseller: true,
      image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
    },
    {
      id: 5,
      name: "Paneer Tikka",
      price: 240,
      category: "veg",
      image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
    },
    // Chinese
    {
      id: 6,
      name: "Chicken Hakka Noodles",
      price: 180,
      category: "non-veg",
      image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
    },
    // Desserts
    {
      id: 7,
      name: "Double Ka Meetha",
      price: 120,
      category: "veg",
      image: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
    },
    // Beverages
    {
      id: 8,
      name: "Falooda",
      price: 90,
      category: "veg",
      image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
    }
  ];

  const filteredMenu = useMemo(() => {
    return menuItems.filter((item) => {
      if (menuFilter === 'all') return true;
      if (menuFilter === 'veg' || menuFilter === 'non-veg') {
        return item.category === menuFilter;
      }
      if (menuFilter === 'recommended') return item.recommended;
      if (menuFilter === 'bestseller') return item.bestseller;
      return true;
    });
  }, [menuFilter]);

  const handleItemClick = (item) => {
    setSelectedItem(item);
    setSelectedExtras([]);
    setCookingRequest('');
    setShowItemModal(true);
  };

  const handleAddToCartWithExtras = () => {
    if (selectedItem) {
      const itemWithExtras = {
        ...selectedItem,
        extras: selectedExtras,
        cookingRequest,
        finalPrice: selectedItem.price + selectedExtras.reduce((sum, extra) => sum + extra.price, 0)
      };
      onAddToCart(itemWithExtras, restaurant.id);
      setShowItemModal(false);
    }
  };

  const toggleExtra = (extra) => {
    setSelectedExtras(prev => 
      prev.find(e => e.id === extra.id)
        ? prev.filter(e => e.id !== extra.id)
        : [...prev, extra]
    );
  };

  return (
    <section className="page page-active">
      {/* Restaurant Header */}
      <div className="relative h-64 md:h-80 bg-gray-900">
        <img
          src={pistaHouseData.image}
          alt={pistaHouseData.name}
          className="w-full h-full object-cover opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
        
        <div className="absolute bottom-6 left-6 text-white">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">{pistaHouseData.name}</h1>
          <div className="flex items-center space-x-4 text-sm">
            <div className="flex items-center space-x-1">
              <span className="bg-green-500 px-2 py-1 rounded flex items-center">
                <i className="fas fa-star mr-1 text-xs"></i> {pistaHouseData.rating}
              </span>
              <span>{pistaHouseData.reviews} Dining Ratings</span>
            </div>
            <div className="flex items-center space-x-1">
              <span className="bg-blue-500 px-2 py-1 rounded flex items-center">
                <i className="fas fa-star mr-1 text-xs"></i> {pistaHouseData.deliveryRating}
              </span>
              <span>{pistaHouseData.deliveryReviews} Delivery Ratings</span>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-6 -mt-16 relative z-10">
        {/* Main Content Card */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          {/* Basic Info */}
          <div className="p-6 border-b border-gray-200">
            <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
              <div className="flex-1">
                <p className="text-gray-600 mb-3">{pistaHouseData.cuisine}</p>
                <p className="text-gray-700 mb-2">{pistaHouseData.address}</p>
                <div className="flex items-center space-x-4 text-sm text-gray-600">
                  <span className={`flex items-center ${pistaHouseData.isOpen ? 'text-green-600' : 'text-red-600'}`}>
                    <i className={`fas fa-circle mr-1 text-xs ${pistaHouseData.isOpen ? 'text-green-500' : 'text-red-500'}`}></i>
                    {pistaHouseData.isOpen ? 'Open now' : 'Closed'}
                  </span>
                  <span>{pistaHouseData.timing}</span>
                  <span>{pistaHouseData.phone}</span>
                </div>
              </div>
              
              <div className="flex space-x-3">
                <button className="bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors">
                  <i className="fas fa-map-marker-alt mr-2"></i>
                  Directions
                </button>
                <button className="border border-gray-300 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-50 transition-colors">
                  <i className="fas fa-share-alt mr-2"></i>
                  Share
                </button>
                <button 
                  className="bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 transition-colors"
                  onClick={() => navigate('cart')}
                >
                  <i className="fas fa-shopping-cart mr-2"></i>
                  View Cart ({cart.filter(item => item.restaurantId === restaurant.id).length})
                </button>
              </div>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="border-b border-gray-200">
            <div className="flex overflow-x-auto">
              {[
                { key: 'overview', label: 'Overview', icon: 'fa-info-circle' },
                { key: 'menu', label: 'Order Online', icon: 'fa-utensils' },
                { key: 'reviews', label: 'Reviews', icon: 'fa-star' },
                { key: 'photos', label: 'Photos', icon: 'fa-camera' }
              ].map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className={`flex items-center space-x-2 py-4 px-6 min-w-max border-b-2 transition-all duration-300 ${
                    activeTab === tab.key
                      ? 'border-yellow-500 text-yellow-600 font-semibold'
                      : 'border-transparent text-gray-500 hover:text-gray-700'
                  }`}
                >
                  <i className={`fas ${tab.icon}`} />
                  <span>{tab.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Tab Content */}
          <div className="p-6">
            {activeTab === 'overview' && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-gray-50 rounded-lg p-6">
                  <h3 className="text-xl font-bold mb-4">Restaurant Info</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Cuisine</span>
                      <span className="font-medium">Hyderabadi, Mughlai</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Average Cost</span>
                      <span className="font-medium">₹400 for two</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Accepts</span>
                      <span className="font-medium">Cash, Cards, UPI</span>
                    </div>
                  </div>
                </div>
                
                <div className="md:col-span-2">
                  <h3 className="text-xl font-bold mb-4">Popular Dishes</h3>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {menuItems.filter(item => item.recommended || item.bestseller).slice(0, 6).map(item => (
                      <div key={item.id} className="text-center">
                        <img src={item.image} alt={item.name} className="w-20 h-20 rounded-full mx-auto mb-2 object-cover" />
                        <span className="text-sm font-medium">{item.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'menu' && (
              <div>
                {/* Menu Filter */}
                <div className="bg-gray-50 rounded-lg p-4 mb-6">
                  <h3 className="font-semibold mb-3">Filter by:</h3>
                  <div className="flex flex-wrap gap-2">
                    {[
                      { key: 'all', label: 'All' },
                      { key: 'veg', label: 'Veg' },
                      { key: 'non-veg', label: 'Non-Veg' },
                      { key: 'recommended', label: 'Recommended' },
                      { key: 'bestseller', label: 'Bestseller' },
                    ].map((f) => (
                      <button
                        key={f.key}
                        onClick={() => setMenuFilter(f.key)}
                        className={`py-2 px-4 rounded-full text-sm font-medium transition-all ${
                          menuFilter === f.key
                            ? 'bg-yellow-500 text-white shadow-lg'
                            : 'bg-white text-gray-700 hover:bg-gray-100'
                        }`}
                      >
                        {f.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Menu Items Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {filteredMenu.map((item) => {
                    const quantity = cartMap.get(item.id) ?? 0;
                    return (
                      <div key={item.id} className="bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-lg transition-all duration-300">
                        <div className="flex">
                          <div className="flex-1 p-4">
                            <div className="flex items-start justify-between mb-2">
                              <div>
                                {item.recommended && (
                                  <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded mr-2">
                                    Recommended
                                  </span>
                                )}
                                {item.bestseller && (
                                  <span className="bg-orange-100 text-orange-800 text-xs px-2 py-1 rounded">
                                    Bestseller
                                  </span>
                                )}
                              </div>
                              <span className={`text-sm font-medium ${
                                item.category === 'veg' ? 'text-green-600' : 'text-red-600'
                              }`}>
                                <i className={`fas ${
                                  item.category === 'veg' ? 'fa-leaf' : 'fa-drumstick-bite'
                                } mr-1`} />
                                {item.category === 'veg' ? 'Veg' : 'Non-Veg'}
                              </span>
                            </div>
                            
                            <h3 className="text-lg font-bold text-gray-800 mb-1">{item.name}</h3>
                            <p className="text-gray-600 text-sm mb-2">₹{item.price}</p>
                            {item.description && (
                              <p className="text-gray-500 text-xs mb-3 line-clamp-2">{item.description}</p>
                            )}
                            
                            <div className="flex justify-between items-center">
                              <button
                                onClick={() => handleItemClick(item)}
                                className="text-blue-600 text-sm font-medium hover:text-blue-700"
                              >
                                View Details
                              </button>
                              
                              {quantity === 0 ? (
                                <button
                                  onClick={() => onAddToCart(item, restaurant.id)}
                                  className="bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 transition-colors text-sm font-medium"
                                >
                                  ADD
                                </button>
                              ) : (
                                <div className="flex items-center space-x-3 bg-green-600 text-white rounded-lg px-3 py-1">
                                  <button
                                    onClick={() => onChangeQty(item.id, restaurant.id, -1)}
                                    className="w-6 h-6 flex items-center justify-center hover:bg-green-700 rounded"
                                  >
                                    <i className="fas fa-minus text-xs" />
                                  </button>
                                  <span className="font-medium">{quantity}</span>
                                  <button
                                    onClick={() => onChangeQty(item.id, restaurant.id, 1)}
                                    className="w-6 h-6 flex items-center justify-center hover:bg-green-700 rounded"
                                  >
                                    <i className="fas fa-plus text-xs" />
                                  </button>
                                </div>
                              )}
                            </div>
                          </div>
                          
                          {item.image && (
                            <div className="w-24 h-24 flex-shrink-0 m-4">
                              <img
                                src={item.image}
                                alt={item.name}
                                className="w-full h-full object-cover rounded-lg"
                              />
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {activeTab === 'reviews' && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="md:col-span-1">
                  <div className="bg-gray-50 rounded-lg p-6">
                    <h3 className="text-xl font-bold mb-4">Overall Rating</h3>
                    <div className="flex items-center mb-4">
                      <div className="text-4xl font-bold mr-4">{pistaHouseData.rating}</div>
                      <div>
                        <div className="flex text-yellow-400 mb-1">
                          {[1, 2, 3, 4, 5].map((i) => (
                            <i
                              key={i}
                              className={`fas fa-star ${i <= Math.floor(pistaHouseData.rating) ? 'text-yellow-400' : 'text-gray-300'} text-sm`}
                            />
                          ))}
                        </div>
                        <div className="text-gray-500 text-sm">
                          {pistaHouseData.reviews}+ ratings
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="md:col-span-2">
                  <h3 className="text-xl font-bold mb-4">Customer Reviews</h3>
                  <div className="space-y-6">
                    {[
                      {
                        name: "Rahul Sharma",
                        rating: 5,
                        comment: "Best Hyderabadi biryani in town! The chicken was so tender and flavorful.",
                        date: "2 days ago",
                        avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80"
                      },
                      {
                        name: "Priya Patel",
                        rating: 4,
                        comment: "Great food but delivery was slightly delayed. Will order again!",
                        date: "1 week ago",
                        avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80"
                      }
                    ].map((rev, idx) => (
                      <div key={idx} className="bg-gray-50 rounded-lg p-4">
                        <div className="flex items-center mb-2">
                          <img
                            src={rev.avatar}
                            alt={rev.name}
                            className="w-10 h-10 rounded-full mr-3"
                          />
                          <div>
                            <h4 className="font-bold">{rev.name}</h4>
                            <div className="flex text-yellow-400 text-sm">
                              {[1, 2, 3, 4, 5].map((i) => (
                                <i
                                  key={i}
                                  className={`fas fa-star ${i <= rev.rating ? 'text-yellow-400' : 'text-gray-300'}`}
                                />
                              ))}
                            </div>
                          </div>
                        </div>
                        <p className="text-gray-600 mb-2">{rev.comment}</p>
                        <p className="text-gray-400 text-sm">{rev.date}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'photos' && (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
                  'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
                  'https://images.unsplash.com/photo-1544148103-0773bf10d330?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
                  'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80'
                ].map((photo, idx) => (
                  <div key={idx} className="rounded-lg overflow-hidden shadow-sm">
                    <img src={photo} alt="Restaurant" className="w-full h-40 object-cover hover:scale-105 transition-transform duration-300" />
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Item Detail Modal */}
      {showItemModal && selectedItem && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="relative">
              <img
                src={selectedItem.image}
                alt={selectedItem.name}
                className="w-full h-48 object-cover"
              />
              <button
                onClick={() => setShowItemModal(false)}
                className="absolute top-4 right-4 w-8 h-8 bg-black bg-opacity-50 text-white rounded-full flex items-center justify-center hover:bg-opacity-70"
              >
                <i className="fas fa-times"></i>
              </button>
            </div>

            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h2 className="text-2xl font-bold text-gray-800">{selectedItem.name}</h2>
                  <p className="text-gray-600 mt-1">₹{selectedItem.price}</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                  selectedItem.category === 'veg' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                }`}>
                  <i className={`fas ${selectedItem.category === 'veg' ? 'fa-leaf' : 'fa-drumstick-bite'} mr-1`} />
                  {selectedItem.category === 'veg' ? 'Veg' : 'Non-Veg'}
                </span>
              </div>

              <p className="text-gray-600 mb-6">{selectedItem.description}</p>

              {/* Extras Section */}
              {selectedItem.extras && selectedItem.extras.length > 0 && (
                <div className="mb-6">
                  <h3 className="text-lg font-semibold mb-3">Add Extras</h3>
                  <div className="space-y-2">
                    {selectedItem.extras.map(extra => (
                      <label key={extra.id} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                        <div className="flex items-center">
                          <input
                            type="checkbox"
                            checked={selectedExtras.some(e => e.id === extra.id)}
                            onChange={() => toggleExtra(extra)}
                            className="w-4 h-4 text-yellow-500 border-gray-300 rounded focus:ring-yellow-500"
                          />
                          <span className="ml-3 text-gray-700">{extra.name}</span>
                        </div>
                        <span className="text-gray-600">+₹{extra.price}</span>
                      </label>
                    ))}
                  </div>
                </div>
              )}

              {/* Beverages Section */}
              {selectedItem.beverages && selectedItem.beverages.length > 0 && (
                <div className="mb-6">
                  <h3 className="text-lg font-semibold mb-3">Add Beverages</h3>
                  <div className="grid grid-cols-2 gap-3">
                    {selectedItem.beverages.map(beverage => (
                      <button
                        key={beverage.id}
                        onClick={() => onAddToCart(beverage, restaurant.id)}
                        className="p-3 border border-gray-200 rounded-lg hover:border-yellow-500 text-left"
                      >
                        <div className="font-medium text-gray-800">{beverage.name}</div>
                        <div className="text-gray-600 text-sm">₹{beverage.price}</div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Cooking Request */}
              <div className="mb-6">
                <h3 className="text-lg font-semibold mb-3">Cooking Request (Optional)</h3>
                <textarea
                  value={cookingRequest}
                  onChange={(e) => setCookingRequest(e.target.value)}
                  placeholder="Any special instructions for cooking? e.g., Less spicy, No onion, etc."
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500"
                  rows="3"
                />
              </div>

              {/* Total and Add to Cart */}
              <div className="border-t pt-4">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-lg font-semibold">Total</span>
                  <span className="text-xl font-bold text-gray-800">
                    ₹{selectedItem.price + selectedExtras.reduce((sum, extra) => sum + extra.price, 0)}
                  </span>
                </div>
                <button
                  onClick={handleAddToCartWithExtras}
                  className="w-full bg-gradient-to-r from-yellow-400 to-orange-500 text-gray-900 py-3 rounded-xl font-semibold hover:shadow-lg transition-all duration-300"
                >
                  ADD TO CART
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default RestaurantDetailPage;