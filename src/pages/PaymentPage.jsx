import React, { useState } from 'react';

function PaymentPage({
  cart,
  restaurants,
  subtotal,
  tax,
  total,
  deliveryFee,
  onPlaceOrder,
  navigate
}) {
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [orderFor, setOrderFor] = useState('self');
  const [deliveryAddress, setDeliveryAddress] = useState({
    name: '',
    phone: '',
    address: '',
    landmark: ''
  });

  const handleInputChange = (field, value) => {
    setDeliveryAddress(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const groupedCart = cart.reduce((groups, item) => {
    const restaurant = restaurants[item.restaurantId];
    if (!groups[item.restaurantId]) {
      groups[item.restaurantId] = {
        restaurant,
        items: []
      };
    }
    groups[item.restaurantId].items.push(item);
    return groups;
  }, {});

  const calculateItemTotal = (item) => {
    const basePrice = item.price;
    const extrasPrice = item.extras ? item.extras.reduce((sum, extra) => sum + extra.price, 0) : 0;
    return (basePrice + extrasPrice) * item.quantity;
  };

  return (
    <section className="page page-active">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <h1 className="text-4xl font-bold mb-6 animate-slide-left">Checkout</h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Forms */}
          <div className="lg:col-span-2 space-y-6">
            {/* Delivery Address */}
            <div className="bg-white rounded-2xl shadow-lg p-6 animate-slide-left">
              <h2 className="text-xl font-bold mb-4 flex items-center">
                <i className="fas fa-map-marker-alt text-yellow-500 mr-2"></i>
                Delivery Address
              </h2>
              
              {/* Order For */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-3">Ordering for</label>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { value: 'self', label: 'Myself', icon: 'fa-user' },
                    { value: 'friend', label: 'Friend/Family', icon: 'fa-users' },
                    { value: 'colleague', label: 'Colleague', icon: 'fa-briefcase' },
                    { value: 'other', label: 'Other', icon: 'fa-ellipsis-h' }
                  ].map(option => (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => setOrderFor(option.value)}
                      className={`p-3 border-2 rounded-xl text-left transition-all ${
                        orderFor === option.value
                          ? 'border-yellow-500 bg-yellow-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <i className={`fas ${option.icon} ${orderFor === option.value ? 'text-yellow-500' : 'text-gray-400'} mb-1`}></i>
                      <div className="font-medium text-gray-800">{option.label}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Address Form */}
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Full Name *</label>
                    <input
                      type="text"
                      value={deliveryAddress.name}
                      onChange={(e) => handleInputChange('name', e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500"
                      placeholder="Enter your full name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number *</label>
                    <input
                      type="tel"
                      value={deliveryAddress.phone}
                      onChange={(e) => handleInputChange('phone', e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500"
                      placeholder="Enter your phone number"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Delivery Address *</label>
                  <textarea
                    value={deliveryAddress.address}
                    onChange={(e) => handleInputChange('address', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500"
                    rows={3}
                    placeholder="Enter your complete address with house number, street, area"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Landmark (Optional)</label>
                  <input
                    type="text"
                    value={deliveryAddress.landmark}
                    onChange={(e) => handleInputChange('landmark', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500"
                    placeholder="Nearby landmark for easy delivery"
                  />
                </div>
              </div>
            </div>

            {/* Payment Method */}
            <div className="bg-white rounded-2xl shadow-lg p-6 animate-slide-left">
              <h2 className="text-xl font-bold mb-4 flex items-center">
                <i className="fas fa-credit-card text-yellow-500 mr-2"></i>
                Payment Method
              </h2>
              
              <div className="space-y-3">
                {[
                  {
                    id: 'card',
                    label: 'Credit / Debit Card',
                    icon: 'fa-credit-card',
                    description: 'Pay securely with your card',
                    popular: true
                  },
                  {
                    id: 'upi',
                    label: 'UPI',
                    icon: 'fa-mobile-alt',
                    description: 'Google Pay, PhonePe, Paytm'
                  },
                  {
                    id: 'netbanking',
                    label: 'Net Banking',
                    icon: 'fa-university',
                    description: 'Transfer from your bank account'
                  },
                  {
                    id: 'cod',
                    label: 'Cash on Delivery',
                    icon: 'fa-money-bill-wave',
                    description: 'Pay when you receive your order'
                  },
                ].map((method) => (
                  <label
                    key={method.id}
                    className={`flex items-center p-4 border-2 rounded-xl cursor-pointer transition-all ${
                      paymentMethod === method.id
                        ? 'border-yellow-500 bg-yellow-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <input
                      type="radio"
                      name="payment"
                      value={method.id}
                      checked={paymentMethod === method.id}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="w-4 h-4 text-yellow-500 border-gray-300 focus:ring-yellow-500"
                    />
                    <div className="ml-4 flex-1">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center">
                          <i className={`fas ${method.icon} text-gray-600 mr-3 text-lg`} />
                          <div>
                            <div className="font-semibold text-gray-800">{method.label}</div>
                            <div className="text-sm text-gray-500">{method.description}</div>
                          </div>
                        </div>
                        {method.popular && (
                          <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">
                            Popular
                          </span>
                        )}
                      </div>
                    </div>
                  </label>
                ))}
              </div>

              {/* Card Details (if card selected) */}
              {paymentMethod === 'card' && (
                <div className="mt-6 p-4 bg-gray-50 rounded-xl">
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Card Number</label>
                      <input
                        type="text"
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500"
                        placeholder="1234 5678 9012 3456"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Name on Card</label>
                      <input
                        type="text"
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500"
                        placeholder="John Doe"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Expiry Date</label>
                      <input
                        type="text"
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500"
                        placeholder="MM/YY"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">CVV</label>
                      <input
                        type="text"
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500"
                        placeholder="123"
                      />
                    </div>
                    <div className="flex items-end">
                      <button className="w-full bg-blue-600 text-white py-3 rounded-xl hover:bg-blue-700 transition-colors font-medium">
                        Save Card
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right Column - Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-6 animate-slide-right">
              <h2 className="text-xl font-bold mb-4">Order Summary</h2>
              
              {/* Restaurant-wise Breakdown */}
              <div className="space-y-4 mb-6">
                {Object.values(groupedCart).map((group, index) => (
                  <div key={index} className="border-b border-gray-200 pb-4 last:border-b-0">
                    <div className="flex items-center space-x-3 mb-3">
                      <img
                        src={group.restaurant.image}
                        alt={group.restaurant.name}
                        className="w-10 h-10 rounded-lg object-cover"
                      />
                      <div>
                        <h3 className="font-semibold text-gray-800 text-sm">{group.restaurant.name}</h3>
                        <p className="text-xs text-gray-500">{group.restaurant.deliveryTime}</p>
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      {group.items.map((item) => {
                        const itemTotal = calculateItemTotal(item);
                        return (
                          <div key={`${item.id}-${item.restaurantId}`} className="flex justify-between text-sm">
                            <div className="flex-1">
                              <span className="text-gray-700">{item.quantity} x {item.name}</span>
                              {item.extras && item.extras.length > 0 && (
                                <div className="text-xs text-gray-500 mt-1">
                                  {item.extras.map(extra => extra.name).join(', ')}
                                </div>
                              )}
                            </div>
                            <span className="font-medium">₹{itemTotal}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>

              {/* Bill Summary */}
              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Item Total</span>
                  <span>₹{subtotal}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Delivery Fee</span>
                  <span>₹{deliveryFee}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Taxes & Charges</span>
                  <span>₹{tax}</span>
                </div>
                
                {/* Applied Offers */}
                <div className="bg-green-50 rounded-lg p-3 mt-3">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-green-700 font-medium">Offer Applied</span>
                    <span className="text-green-700">-₹50</span>
                  </div>
                  <div className="text-xs text-green-600 mt-1">WELCOME50 - 50% off on first order</div>
                </div>
              </div>

              {/* Final Total */}
              <div className="border-t border-gray-200 pt-4 mb-6">
                <div className="flex justify-between items-center font-bold text-lg">
                  <span>Total Amount</span>
                  <span>₹{total - 50}</span> {/* After discount */}
                </div>
              </div>

              {/* Delivery Info */}
              <div className="bg-blue-50 rounded-lg p-4 mb-6">
                <div className="flex items-center space-x-3">
                  <i className="fas fa-shipping-fast text-blue-500 text-lg"></i>
                  <div>
                    <div className="font-medium text-blue-800">Free Delivery</div>
                    <div className="text-sm text-blue-700">Estimated delivery: 30-40 min</div>
                  </div>
                </div>
              </div>

              {/* Place Order Button */}
              <button
                type="button"
                className="w-full bg-gradient-to-r from-yellow-400 to-orange-500 text-gray-900 py-4 rounded-xl font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-300 shadow-lg mb-3"
                onClick={onPlaceOrder}
              >
                PLACE ORDER • ₹{total - 50}
              </button>

              <p className="text-xs text-gray-500 text-center">
                By placing this order, you agree to our Terms of Service and Privacy Policy
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default PaymentPage;