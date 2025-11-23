import React from 'react'

function PaymentPage({
  cart,
  restaurants,
  subtotal,
  tax,
  total,
  deliveryFee,
  onPlaceOrder,
}) {
  return (
    <section className="page page-active">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <h1 className="text-4xl font-bold mb-6 animate-slide-left">Checkout</h1>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-2 space-y-6">
            <div className="bg-white rounded-lg shadow-md p-6 animate-slide-left">
              <h2 className="text-xl font-bold mb-4">Delivery Address</h2>
              <div className="mb-4">
                <label className="block text-gray-700 mb-2">Full Name</label>
                <input
                  type="text"
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-gold-500"
                  placeholder="Enter your full name"
                />
              </div>
              <div className="mb-4">
                <label className="block text-gray-700 mb-2">Phone Number</label>
                <input
                  type="tel"
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-gold-500"
                  placeholder="Enter your phone number"
                />
              </div>
              <div className="mb-4">
                <label className="block text-gray-700 mb-2">Delivery Address</label>
                <textarea
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-gold-500"
                  rows={3}
                  placeholder="Enter your complete address"
                />
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6 animate-slide-left">
              <h2 className="text-xl font-bold mb-4">Payment Method</h2>
              <div className="space-y-4">
                {[
                  {
                    id: 'card',
                    label: 'Credit / Debit Card',
                    icon: 'fa-credit-card',
                    defaultChecked: true,
                  },
                  {
                    id: 'upi',
                    label: 'UPI',
                    icon: 'fa-mobile-alt',
                  },
                  {
                    id: 'cod',
                    label: 'Cash on Delivery',
                    icon: 'fa-money-bill-wave',
                  },
                ].map((m) => (
                  <label
                    key={m.id}
                    className="flex items-center p-3 border rounded-lg cursor-pointer hover:bg-gray-50"
                  >
                    <input type="radio" name="payment" defaultChecked={m.defaultChecked} className="mr-3" />
                    <span className="flex items-center">
                      <i className={`fas ${m.icon} text-navy-800 mr-2`} />
                      {m.label}
                    </span>
                  </label>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6 h-fit animate-slide-right">
            <h2 className="text-xl font-bold mb-4">Order Summary</h2>
            <div className="space-y-2 mb-4">
              {cart.map((item) => {
                const restaurant = restaurants[item.restaurantId]
                const itemTotal = item.price * item.quantity
                return (
                  <div
                    key={`${item.id}-${item.restaurantId}`}
                    className="flex justify-between text-sm"
                  >
                    <div>
                      <span className="font-medium">{item.name}</span>
                      <span className="block text-gray-500">
                        {restaurant?.name} · Qty: {item.quantity}
                      </span>
                    </div>
                    <span>₹{itemTotal}</span>
                  </div>
                )
              })}
            </div>
            <div className="mt-4 pt-4 border-t border-gray-200 space-y-2 text-sm">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>₹{subtotal}</span>
              </div>
              <div className="flex justify-between">
                <span>Delivery Fee</span>
                <span>₹{deliveryFee}</span>
              </div>
              <div className="flex justify-between">
                <span>Tax</span>
                <span>₹{tax}</span>
              </div>
              <div className="flex justify-between font-bold text-lg mt-4 pt-4 border-t border-gray-200">
                <span>Total</span>
                <span>₹{total}</span>
              </div>
            </div>
            <button
              type="button"
              className="w-full gold-gradient text-navy-900 py-3 rounded-lg hover:opacity-90 font-semibold mt-6 pulse-orange"
              onClick={onPlaceOrder}
            >
              Place Order
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default PaymentPage