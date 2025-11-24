import React from 'react';

function CartPage({
  cart,
  restaurants,
  subtotal,
  tax,
  total,
  deliveryFee,
  onChangeQty,
  onCheckout,
  navigate
}) {
  const hasItems = cart.length > 0;

  // Calculate item totals
  const calculateItemTotal = (item) => {
    const basePrice = item.price;
    const extrasPrice = item.extras ? item.extras.reduce((sum, extra) => sum + extra.price, 0) : 0;
    return (basePrice + extrasPrice) * item.quantity;
  };

  // Group items by restaurant
  const groupedCart = cart.reduce((groups, item) => {
    const restaurant = restaurants.find(r => r.id === item.restaurantId);
    if (!restaurant) return groups;
    
    if (!groups[item.restaurantId]) {
      groups[item.restaurantId] = {
        restaurant,
        items: []
      };
    }
    groups[item.restaurantId].items.push(item);
    return groups;
  }, {});

  const handleCheckout = () => {
    if (cart.length === 0) {
      alert('Your cart is empty. Please add some items first.');
      return;
    }
    console.log('Proceeding to checkout with cart:', cart);
    onCheckout();
  };

  return (
    <section className="page page-active">
      <div className="container mx-auto px-3 sm:px-4 py-4 sm:py-8 max-w-4xl">
        {/* Header with Back Button */}
        <div className="flex items-center mb-4 sm:mb-6 px-2">
          <button
            onClick={() => navigate('home')}
            className="flex items-center text-gray-600 hover:text-gray-800 mr-3 transition-colors p-2 sm:p-0"
          >
            <svg className="w-5 h-5 sm:mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span className="hidden sm:inline">Back</span>
          </button>
          <h1 className="text-xl sm:text-3xl font-bold text-gray-800">Your Cart</h1>
          {hasItems && (
            <span className="ml-2 sm:ml-3 bg-orange-500 text-white px-2 py-1 rounded-full text-xs sm:text-sm font-medium">
              {cart.reduce((sum, item) => sum + item.quantity, 0)} items
            </span>
          )}
        </div>
        
        {!hasItems ? (
          <div className="bg-white rounded-xl sm:rounded-2xl shadow-lg p-6 sm:p-8 text-center mx-2 sm:mx-0">
            <div className="w-16 h-16 sm:w-24 sm:h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
              <svg className="w-8 h-8 sm:w-12 sm:h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </div>
            <p className="text-gray-500 text-lg sm:text-xl mb-2">Your cart is empty</p>
            <p className="text-gray-400 text-sm sm:text-base mb-4 sm:mb-6">Add some delicious items to get started!</p>
            <button
              onClick={() => navigate('home')}
              className="bg-orange-500 hover:bg-orange-600 text-white py-3 px-6 sm:px-8 rounded-lg sm:rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg text-sm sm:text-base"
            >
              Browse Restaurants
            </button>
          </div>
        ) : (
          <div className="flex flex-col lg:grid lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4 sm:space-y-6">
              {Object.values(groupedCart).map((group, index) => (
                <div key={index} className="bg-white rounded-xl sm:rounded-2xl shadow-lg overflow-hidden border border-gray-100">
                  {/* Restaurant Header */}
                  <div className="bg-gradient-to-r from-orange-50 to-yellow-50 p-3 sm:p-4 border-b border-gray-200">
                    <div className="flex items-center space-x-3">
                      <img
                        src={group.restaurant.image}
                        alt={group.restaurant.name}
                        className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg object-cover border-2 border-white shadow-sm"
                      />
                      <div className="flex-1 min-w-0">
                        <h3 className="font-bold text-gray-800 text-base sm:text-lg truncate">{group.restaurant.name}</h3>
                        <p className="text-xs sm:text-sm text-gray-600 truncate">{group.restaurant.cuisine}</p>
                      </div>
                      <div className="text-right flex-shrink-0">
                        <p className="text-xs sm:text-sm text-gray-500">Delivery</p>
                        <p className="font-semibold text-orange-600 text-sm sm:text-base">{group.restaurant.deliveryTime}</p>
                      </div>
                    </div>
                  </div>

                  {/* Cart Items */}
                  <div className="p-3 sm:p-4 space-y-3 sm:space-y-4">
                    {group.items.map((item) => {
                      const itemTotal = calculateItemTotal(item);
                      return (
                        <div
                          key={`${item.id}-${item.restaurantId}`}
                          className="flex flex-col sm:flex-row sm:items-center justify-between py-3 sm:py-4 border-b border-gray-100 last:border-b-0 gap-3 sm:gap-0"
                        >
                          {/* Item Info */}
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start space-x-3">
                              {item.image && (
                                <img
                                  src={item.image}
                                  alt={item.name}
                                  className="w-16 h-16 sm:w-20 sm:h-20 rounded-lg sm:rounded-xl object-cover flex-shrink-0 border border-gray-200"
                                />
                              )}
                              <div className="flex-1 min-w-0">
                                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-2 gap-1 sm:gap-0">
                                  <h4 className="font-semibold text-gray-800 text-sm sm:text-lg truncate pr-2">{item.name}</h4>
                                  <span className="text-base sm:text-lg font-bold text-gray-800 sm:ml-4">₹{itemTotal}</span>
                                </div>
                                
                                <p className="text-gray-600 text-xs sm:text-sm mb-2">₹{item.price} per item</p>
                                
                                {/* Extras */}
                                {item.extras && item.extras.length > 0 && (
                                  <div className="mb-2">
                                    <p className="text-xs text-gray-500 font-medium mb-1">Extras:</p>
                                    <div className="flex flex-wrap gap-1">
                                      {item.extras.map((extra, idx) => (
                                        <span key={idx} className="text-xs bg-blue-50 text-blue-700 px-2 py-1 rounded-full border border-blue-200">
                                          {extra.name} (+₹{extra.price})
                                        </span>
                                      ))}
                                    </div>
                                  </div>
                                )}
                                
                                {/* Cooking Request */}
                                {item.cookingRequest && (
                                  <div className="flex items-center text-xs text-green-600 bg-green-50 px-2 py-1 rounded-full w-fit">
                                    <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
                                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                    </svg>
                                    <span className="truncate max-w-[120px] sm:max-w-none">{item.cookingRequest}</span>
                                  </div>
                                )}
                              </div>
                            </div>
                          </div>
                          
                          {/* Quantity Controls */}
                          <div className="flex items-center justify-between sm:justify-end space-x-3 sm:ml-4">
                            <div className="flex items-center space-x-2 bg-gray-50 rounded-lg sm:rounded-xl border border-gray-200 p-1">
                              <button
                                type="button"
                                className="w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center text-gray-600 hover:bg-gray-200 rounded transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                onClick={() => onChangeQty(item.id, item.restaurantId, -1)}
                                disabled={item.quantity <= 1}
                              >
                                <svg className="w-3 h-3 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                                </svg>
                              </button>
                              <span className="w-6 sm:w-8 text-center font-semibold text-gray-800 text-sm sm:text-base">{item.quantity}</span>
                              <button
                                type="button"
                                className="w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center text-gray-600 hover:bg-gray-200 rounded transition-colors"
                                onClick={() => onChangeQty(item.id, item.restaurantId, 1)}
                              >
                                <svg className="w-3 h-3 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                                </svg>
                              </button>
                            </div>
                            
                            {/* Remove Button */}
                            <button
                              type="button"
                              className="w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center text-red-500 hover:bg-red-50 rounded transition-colors"
                              onClick={() => onChangeQty(item.id, item.restaurantId, -item.quantity)}
                            >
                              <svg className="w-3 h-3 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                              </svg>
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary - Sticky on mobile */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-xl sm:rounded-2xl shadow-lg border border-gray-100 p-4 sm:p-6 sticky bottom-0 lg:top-6 lg:bottom-auto bg-white/95 lg:bg-white backdrop-blur-sm lg:backdrop-blur-none z-10">
                <h2 className="text-lg sm:text-xl font-bold mb-4 sm:mb-6 text-gray-800 border-b border-gray-200 pb-3 sm:pb-4">Order Summary</h2>
                
                {/* Bill Breakdown */}
                <div className="space-y-3 sm:space-y-4 mb-4 sm:mb-6">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Item Total</span>
                    <span className="font-medium">₹{subtotal}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Delivery Fee</span>
                    <span className="font-medium">
                      {deliveryFee === 0 ? (
                        <span className="text-green-600">FREE</span>
                      ) : (
                        `₹${deliveryFee}`
                      )}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Taxes & Charges</span>
                    <span className="font-medium">₹{tax}</span>
                  </div>
                  
                  {/* Coupon Section */}
                  <div className="pt-3 sm:pt-4 border-t border-gray-200">
                    <div className="flex items-center space-x-2 mb-2 sm:mb-3">
                      <svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M4 4a2 2 0 00-2 2v4a2 2 0 002 2V6h10a2 2 0 00-2-2H4zm2 6a2 2 0 012-2h8a2 2 0 012 2v4a2 2 0 01-2 2H8a2 2 0 01-2-2v-4zm6 4a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                      </svg>
                      <span className="text-sm font-medium text-gray-700">Apply Coupon</span>
                    </div>
                    <div className="flex space-x-2">
                      <input
                        type="text"
                        placeholder="Enter coupon code"
                        className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-xs sm:text-sm focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors"
                      />
                      <button className="px-3 sm:px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap">
                        Apply
                      </button>
                    </div>
                  </div>
                </div>

                {/* Total */}
                <div className="border-t border-gray-200 pt-3 sm:pt-4 mb-4 sm:mb-6">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-base sm:text-lg text-gray-800">Total Amount</span>
                    <span className="font-bold text-xl sm:text-2xl text-orange-600">₹{total}</span>
                  </div>
                  {deliveryFee === 0 && (
                    <p className="text-green-600 text-xs sm:text-sm mt-2 flex items-center">
                      <svg className="w-3 h-3 sm:w-4 sm:h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      You saved ₹40 on delivery!
                    </p>
                  )}
                </div>

                {/* Delivery Info */}
                <div className="bg-blue-50 rounded-lg p-3 sm:p-4 mb-4 sm:mb-6 border border-blue-200">
                  <div className="flex items-center space-x-2 mb-2">
                    <svg className="w-4 h-4 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span className="font-medium text-blue-800 text-sm sm:text-base">Delivery Time</span>
                  </div>
                  <p className="text-sm text-blue-700 font-medium">30-40 minutes</p>
                </div>

                {/* Checkout Button */}
                <button
                  type="button"
                  className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white py-3 sm:py-4 rounded-lg sm:rounded-xl font-bold text-base sm:text-lg hover:shadow-lg transform hover:scale-105 transition-all duration-300 shadow-lg mb-3"
                  onClick={handleCheckout}
                >
                  PROCEED TO PAYMENT
                </button>

                {/* Continue Shopping */}
                <button
                  onClick={() => navigate('home')}
                  className="w-full border-2 border-gray-300 text-gray-700 py-2 sm:py-3 rounded-lg sm:rounded-xl hover:bg-gray-50 transition-colors font-medium text-sm sm:text-base"
                >
                  Continue Shopping
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export default CartPage;