import React from 'react'

function OrderConfirmationPage({ onBackHome }) {
  return (
    <section className="page page-active">
      <div className="container mx-auto px-4 py-12 max-w-2xl">
        <div className="bg-white rounded-lg shadow-md p-8 text-center animate-slide-left">
          <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <i className="fas fa-check text-white text-2xl" />
          </div>
          <h2 className="text-2xl font-bold mb-2">Order Placed Successfully!</h2>
          <p className="text-gray-600 mb-6">
            Your order has been confirmed and will be delivered in 30-40 minutes.
          </p>
          <div className="order-tracker mb-6">
            <div className="tracker-step completed">
              <div className="tracker-icon">
                <i className="fas fa-utensils" />
              </div>
              <span className="text-sm">Order Placed</span>
            </div>
            <div className="tracker-step active">
              <div className="tracker-icon">
                <i className="fas fa-concierge-bell" />
              </div>
              <span className="text-sm">Preparing</span>
            </div>
            <div className="tracker-step">
              <div className="tracker-icon">
                <i className="fas fa-motorcycle" />
              </div>
              <span className="text-sm">On the Way</span>
            </div>
            <div className="tracker-step">
              <div className="tracker-icon">
                <i className="fas fa-home" />
              </div>
              <span className="text-sm">Delivered</span>
            </div>
          </div>
          <div className="bg-gray-100 rounded-lg p-4 mb-6 text-left">
            <h3 className="font-semibold mb-2">Order Details</h3>
            <p className="text-gray-700 mb-1">Order ID: #AN20230715</p>
            <p className="text-gray-700 mb-1">Estimated Delivery: 30-40 minutes</p>
            <p className="text-gray-700">Payment Method: Credit Card</p>
          </div>
          <button
            type="button"
            className="gold-gradient text-navy-900 py-2 px-6 rounded-lg hover:opacity-90 font-semibold"
            onClick={onBackHome}
          >
            Back to Home
          </button>
        </div>
      </div>
    </section>
  )
}

export default OrderConfirmationPage