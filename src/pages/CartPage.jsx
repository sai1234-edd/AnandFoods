import React from 'react'

function CartPage({
  cart,
  restaurants,
  subtotal,
  tax,
  total,
  deliveryFee,
  onChangeQty,
  onCheckout,
}) {
  const hasItems = cart.length > 0

  return (
    <section className="page page-active">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <h1 className="text-4xl font-bold mb-6 animate-slide-left">Your Cart</h1>
        <div className="bg-white rounded-lg shadow-md p-6 animate-slide-right">
          {!hasItems ? (
            <div className="text-center py-8">
              <i className="fas fa-shopping-cart text-4xl text-gray-300 mb-4" />
              <p className="text-gray-500">Your cart is empty</p>
            </div>
          ) : (
            <>
              <div className="space-y-4">
                {cart.map((item) => {
                  const restaurant = restaurants[item.restaurantId]
                  const itemTotal = item.price * item.quantity
                  return (
                    <div
                      key={`${item.id}-${item.restaurantId}`}
                      className="py-4 border-b border-gray-100 last:border-b-0"
                    >
                      <div className="flex justify-between items-center">
                        <div className="flex-1">
                          <h4 className="font-medium">{item.name}</h4>
                          <p className="text-sm text-gray-500">{restaurant?.name}</p>
                          <p className="text-sm font-semibold mt-1">₹{item.price}</p>
                        </div>
                        <div className="flex items-center">
                          <div className="quantity-control">
                            <button
                              type="button"
                              className="quantity-btn"
                              onClick={() => onChangeQty(item.id, item.restaurantId, -1)}
                            >
                              <i className="fas fa-minus" />
                            </button>
                            <span className="quantity-display mx-2">{item.quantity}</span>
                            <button
                              type="button"
                              className="quantity-btn"
                              onClick={() => onChangeQty(item.id, item.restaurantId, 1)}
                            >
                              <i className="fas fa-plus" />
                            </button>
                          </div>
                          <p className="font-semibold ml-4">₹{itemTotal}</p>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>

              <div className="mt-6 pt-6 border-t border-gray-200">
                <div className="flex justify-between mb-2">
                  <span>Subtotal</span>
                  <span>₹{subtotal}</span>
                </div>
                <div className="flex justify-between mb-2">
                  <span>Delivery Fee</span>
                  <span>₹{deliveryFee}</span>
                </div>
                <div className="flex justify-between mb-2">
                  <span>Tax</span>
                  <span>₹{tax}</span>
                </div>
                <div className="flex justify-between mb-4 font-bold text-lg">
                  <span>Total</span>
                  <span>₹{total}</span>
                </div>
                <button
                  type="button"
                  className="w-full gold-gradient text-navy-900 py-3 rounded-lg hover:opacity-90 font-semibold pulse-orange"
                  onClick={onCheckout}
                >
                  Proceed to Checkout
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  )
}

export default CartPage