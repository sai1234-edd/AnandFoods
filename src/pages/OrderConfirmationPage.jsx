import React, { useState, useEffect } from 'react';

function OrderConfirmationPage({ onBackHome, orderDetails }) {
  const [orderStatus, setOrderStatus] = useState('confirmed');
  const [progress, setProgress] = useState(25);
  const [deliveryPerson, setDeliveryPerson] = useState(null);

  // Simulate order progress
  useEffect(() => {
    const timer = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(timer);
          return 100;
        }
        return prev + 25;
      });
      
      // Update status based on progress
      if (progress >= 75) {
        setOrderStatus('out-for-delivery');
        setDeliveryPerson({
          name: 'Raj Kumar',
          phone: '+91 9876543210',
          rating: 4.8,
          deliveries: 1247,
          vehicle: 'Honda Activa',
          vehicleNumber: 'TS09 AB 1234'
        });
      } else if (progress >= 50) {
        setOrderStatus('preparing');
      } else if (progress >= 25) {
        setOrderStatus('confirmed');
      }
    }, 5000);

    return () => clearInterval(timer);
  }, [progress]);

  const orderSteps = [
    { status: 'confirmed', label: 'Order Confirmed', icon: 'fa-check', description: 'Restaurant has accepted your order' },
    { status: 'preparing', label: 'Preparing Food', icon: 'fa-utensils', description: 'Chef is cooking your delicious meal' },
    { status: 'out-for-delivery', label: 'Out for Delivery', icon: 'fa-motorcycle', description: 'Your food is on the way' },
    { status: 'delivered', label: 'Delivered', icon: 'fa-home', description: 'Enjoy your meal!' }
  ];

  const currentStepIndex = orderSteps.findIndex(step => step.status === orderStatus);

  return (
    <section className="page page-active">
      <div className="container mx-auto px-4 py-12 max-w-4xl">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden animate-slide-left">
          {/* Header */}
          <div className="bg-gradient-to-r from-green-500 to-green-600 text-white p-8 text-center">
            <div className="w-20 h-20 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="fas fa-check text-white text-3xl" />
            </div>
            <h2 className="text-3xl font-bold mb-2">Order Placed Successfully!</h2>
            <p className="text-green-100 text-lg">
              Your order has been confirmed and will be delivered in 30-40 minutes.
            </p>
          </div>

          <div className="p-8">
            {/* Order Tracking */}
            <div className="mb-8">
              <h3 className="text-xl font-bold mb-6 text-center">Order Status</h3>
              
              {/* Progress Bar */}
              <div className="mb-8">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-gray-700">Preparing your order</span>
                  <span className="text-sm font-medium text-gray-700">{progress}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div
                    className="bg-green-500 h-3 rounded-full transition-all duration-1000 ease-out"
                    style={{ width: `${progress}%` }}
                  ></div>
                </div>
              </div>

              {/* Order Steps */}
              <div className="relative">
                {/* Connection Line */}
                <div className="absolute left-8 top-4 bottom-4 w-0.5 bg-gray-300 -translate-x-1/2"></div>
                
                <div className="space-y-8">
                  {orderSteps.map((step, index) => (
                    <div key={step.status} className="flex items-start space-x-4">
                      {/* Step Icon */}
                      <div className={`relative z-10 w-16 h-16 rounded-full flex items-center justify-center flex-shrink-0 ${
                        index <= currentStepIndex
                          ? 'bg-green-500 text-white shadow-lg'
                          : 'bg-gray-200 text-gray-400'
                      }`}>
                        <i className={`fas ${step.icon} text-xl`} />
                        {index < currentStepIndex && (
                          <div className="absolute -top-1 -right-1 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                            <i className="fas fa-check text-white text-xs" />
                          </div>
                        )}
                      </div>
                      
                      {/* Step Content */}
                      <div className="flex-1 pt-1">
                        <h4 className={`text-lg font-semibold ${
                          index <= currentStepIndex ? 'text-gray-800' : 'text-gray-400'
                        }`}>
                          {step.label}
                        </h4>
                        <p className={`text-sm ${
                          index <= currentStepIndex ? 'text-gray-600' : 'text-gray-400'
                        }`}>
                          {step.description}
                        </p>
                        
                        {/* Current Status Details */}
                        {index === currentStepIndex && orderStatus === 'preparing' && (
                          <div className="mt-2 p-3 bg-yellow-50 rounded-lg">
                            <p className="text-yellow-800 text-sm">
                              <i className="fas fa-clock mr-2"></i>
                              Your food will be ready in approximately 15-20 minutes
                            </p>
                          </div>
                        )}
                        
                        {index === currentStepIndex && orderStatus === 'out-for-delivery' && deliveryPerson && (
                          <div className="mt-3 p-4 bg-blue-50 rounded-lg">
                            <div className="flex items-center space-x-3 mb-3">
                              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                                <i className="fas fa-user text-blue-600"></i>
                              </div>
                              <div>
                                <h5 className="font-semibold text-blue-900">{deliveryPerson.name}</h5>
                                <div className="flex items-center text-sm text-blue-700">
                                  <i className="fas fa-star mr-1"></i>
                                  {deliveryPerson.rating} • {deliveryPerson.deliveries} deliveries
                                </div>
                              </div>
                            </div>
                            <div className="grid grid-cols-2 gap-2 text-sm">
                              <div className="flex items-center text-blue-700">
                                <i className="fas fa-phone mr-2"></i>
                                {deliveryPerson.phone}
                              </div>
                              <div className="flex items-center text-blue-700">
                                <i className="fas fa-motorcycle mr-2"></i>
                                {deliveryPerson.vehicle}
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                      
                      {/* Step Time */}
                      <div className="text-right pt-1">
                        <div className="text-sm text-gray-500">
                          {index < currentStepIndex ? 'Completed' : 
                           index === currentStepIndex ? 'In Progress' : 'Pending'}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Order Details */}
            <div className="bg-gray-50 rounded-xl p-6 mb-6">
              <h3 className="text-xl font-bold mb-4">Order Details</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Order ID</span>
                      <span className="font-medium">#AN20231215{Math.floor(Math.random() * 1000)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Order Time</span>
                      <span className="font-medium">{new Date().toLocaleTimeString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Estimated Delivery</span>
                      <span className="font-medium">30-40 minutes</span>
                    </div>
                  </div>
                </div>
                <div>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Payment Method</span>
                      <span className="font-medium">Credit Card</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Total Amount</span>
                      <span className="font-medium">₹{orderDetails?.total || '450'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Delivery Address</span>
                      <span className="font-medium text-right">Home</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                type="button"
                className="flex-1 bg-gradient-to-r from-yellow-400 to-orange-500 text-gray-900 py-4 rounded-xl font-semibold hover:shadow-lg transition-all duration-300 text-center"
                onClick={onBackHome}
              >
                <i className="fas fa-home mr-2"></i>
                Back to Home
              </button>
              <button
                type="button"
                className="flex-1 border border-gray-300 text-gray-700 py-4 rounded-xl hover:bg-gray-50 transition-colors font-medium text-center"
              >
                <i className="fas fa-receipt mr-2"></i>
                View Order Details
              </button>
              <button
                type="button"
                className="flex-1 border border-gray-300 text-gray-700 py-4 rounded-xl hover:bg-gray-50 transition-colors font-medium text-center"
              >
                <i className="fas fa-headset mr-2"></i>
                Customer Support
              </button>
            </div>

            {/* Live Tracking */}
            {orderStatus === 'out-for-delivery' && (
              <div className="mt-6 p-4 bg-green-50 rounded-xl border border-green-200">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-semibold text-green-800 flex items-center">
                    <i className="fas fa-map-marker-alt mr-2"></i>
                    Live Tracking
                  </h4>
                  <span className="text-sm text-green-600">Real-time</span>
                </div>
                <div className="bg-white rounded-lg p-4 border border-green-200">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-600">Delivery Partner Location</span>
                    <span className="text-sm font-medium text-green-600">2.5 km away</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-green-500 h-2 rounded-full" style={{ width: '70%' }}></div>
                  </div>
                  <div className="flex justify-between text-xs text-gray-500 mt-1">
                    <span>Restaurant</span>
                    <span>Your Location</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default OrderConfirmationPage;