import React, { useMemo } from 'react'

function RestaurantDetailPage({
  restaurant,
  cart,
  menuFilter,
  setMenuFilter,
  onAddToCart,
  onChangeQty,
}) {
  const cartMap = useMemo(() => {
    const m = new Map()
    cart.forEach((c) => {
      if (c.restaurantId === restaurant.id) {
        m.set(c.id, c.quantity)
      }
    })
    return m
  }, [cart, restaurant.id])

  const filteredMenu = useMemo(() => {
    return restaurant.menu.filter((item) => {
      if (menuFilter === 'all') return true
      if (menuFilter === 'veg' || menuFilter === 'non-veg') {
        return item.category === menuFilter
      }
      if (menuFilter === 'recommended') return item.recommended
      if (menuFilter === 'bestseller') return item.bestseller
      return true
    })
  }, [restaurant.menu, menuFilter])

  return (
    <section className="page page-active">
      <div className="container mx-auto px-4 py-6">
        <div className="bg-white rounded-lg shadow-md p-6 mb-6 animate-slide-left">
          <div className="flex flex-col md:flex-row justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold">{restaurant.name}</h1>
              <p className="text-gray-600 mt-2">{restaurant.cuisine}</p>
              <p className="text-gray-600">{restaurant.address}</p>
              <div className="flex items-center mt-2">
                <span className="bg-green-500 text-white text-sm px-3 py-1 rounded flex items-center">
                  <i className="fas fa-star mr-1" /> {restaurant.rating.toFixed(1)}
                </span>
                <span className="text-gray-500 text-sm ml-2">
                  {restaurant.reviews.length * 50}+ ratings
                </span>
              </div>
            </div>
            <div className="space-y-2">
              <button className="bg-navy-800 text-white py-2 px-4 rounded-lg hover:bg-navy-900 w-full md:w-auto">
                <i className="fas fa-map-marker-alt mr-2" />
                Directions
              </button>
              <button className="border border-navy-800 text-navy-800 py-2 px-4 rounded-lg hover:bg-navy-50 w-full md:w-auto">
                <i className="fas fa-share-alt mr-2" />
                Share
              </button>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-4 mb-6 animate-slide-right">
          <div className="flex border-b overflow-x-auto">
            {[
              { key: 'overview', label: 'Overview' },
              { key: 'menu', label: 'Order Online' },
              { key: 'reviews', label: 'Reviews' },
              { key: 'photos', label: 'Photos' },
            ].map((tab) => (
              <button
                key={tab.key}
                className={
                  'py-2 px-4 font-medium text-sm md:text-base' +
                  (tab.key === 'menu'
                    ? ' border-b-2 border-navy-800 text-navy-800'
                    : ' text-gray-500')
                }
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Overview quick stats */}
          <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex items-center">
              <i className="fas fa-clock text-navy-800 mr-2" />
              <div>
                <div className="font-medium">{restaurant.deliveryTime.toUpperCase()}</div>
                <div className="text-sm text-gray-500">Delivery Time</div>
              </div>
            </div>
            <div className="flex items-center">
              <i className="fas fa-rupee-sign text-navy-800 mr-2" />
              <div>
                <div className="font-medium">₹{restaurant.costForOne} FOR ONE</div>
                <div className="text-sm text-gray-500">Average Cost</div>
              </div>
            </div>
            <div className="flex items-center">
              <i className="fas fa-concierge-bell text-navy-800 mr-2" />
              <div>
                <div className="font-medium">ACCEPTED</div>
                <div className="text-sm text-gray-500">Cash, Cards, UPI</div>
              </div>
            </div>
          </div>

          {/* Menu filter */}
          <div className="mt-8 bg-gray-50 rounded-lg p-4 mb-6">
            <h3 className="font-semibold mb-3 text-sm md:text-base">Filter by:</h3>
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
                  type="button"
                  onClick={() => setMenuFilter(f.key)}
                  className={
                    'filter-btn py-1 px-3 rounded-full text-sm ' +
                    (menuFilter === f.key
                      ? 'bg-navy-800 text-white'
                      : 'bg-gray-100 text-gray-700')
                  }
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          {/* Menu items */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredMenu.map((item) => {
              const quantity = cartMap.get(item.id) ?? 0
              return (
                <div key={item.id} className="food-item bg-white rounded-lg shadow-md overflow-hidden">
                  <img src={item.image} alt={item.name} className="w-full h-40 object-cover" />
                  <div className="p-4">
                    <div className="flex justify-between items-start gap-2">
                      <div>
                        <h3 className="text-lg font-bold">{item.name}</h3>
                        <p className="text-gray-600 mt-1">₹{item.price}</p>
                      </div>
                      <div className="flex flex-col gap-1 items-end">
                        {item.recommended && (
                          <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded">
                            Recommended
                          </span>
                        )}
                        {item.bestseller && (
                          <span className="bg-orange-100 text-orange-800 text-xs px-2 py-1 rounded">
                            Bestseller
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="flex justify-between items-center mt-4">
                      <span
                        className={
                          'text-sm ' + (item.category === 'veg' ? 'text-green-600' : 'text-red-600')
                        }
                      >
                        <i
                          className={
                            'fas ' + (item.category === 'veg' ? 'fa-leaf' : 'fa-drumstick-bite')
                          }
                        />{' '}
                        {item.category === 'veg' ? 'Veg' : 'Non-Veg'}
                      </span>
                      {quantity === 0 ? (
                        <button
                          type="button"
                          className="bg-navy-800 text-white py-1 px-3 rounded-lg hover:bg-navy-900 text-sm"
                          onClick={() => onAddToCart(item, restaurant.id)}
                        >
                          Add
                        </button>
                      ) : (
                        <div className="quantity-control">
                          <button
                            type="button"
                            className="quantity-btn"
                            onClick={() => onChangeQty(item.id, restaurant.id, -1)}
                          >
                            <i className="fas fa-minus" />
                          </button>
                          <span className="quantity-display">{quantity}</span>
                          <button
                            type="button"
                            className="quantity-btn"
                            onClick={() => onChangeQty(item.id, restaurant.id, 1)}
                          >
                            <i className="fas fa-plus" />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Reviews section */}
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="md:col-span-1">
              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-xl font-bold mb-4">Overall Rating</h3>
                <div className="flex items-center mb-4">
                  <div className="text-4xl font-bold mr-4">{restaurant.rating.toFixed(1)}</div>
                  <div>
                    <div className="flex text-gold-500 mb-1">
                      {[1, 2, 3, 4, 5].map((i) => (
                        <i
                          key={i}
                          className={
                            'fas ' +
                            (i <= Math.round(restaurant.rating) ? 'fa-star' : 'fa-star-half-alt')
                          }
                        />
                      ))}
                    </div>
                    <div className="text-gray-500 text-sm">
                      {restaurant.reviews.length * 50}+ ratings
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="md:col-span-2">
              <h3 className="text-xl font-bold mb-4">Customer Reviews</h3>
              <div className="space-y-6">
                {restaurant.reviews.map((rev, idx) => (
                  <div key={idx} className="bg-gray-50 rounded-lg p-4">
                    <div className="flex items-center mb-2">
                      <img
                        src={rev.avatar}
                        alt={rev.name}
                        className="w-10 h-10 rounded-full mr-3"
                      />
                      <div>
                        <h4 className="font-bold">{rev.name}</h4>
                        <div className="flex text-gold-500 text-sm">
                          {[1, 2, 3, 4, 5].map((i) => (
                            <i
                              key={i}
                              className={
                                'fas ' + (i <= rev.rating ? 'fa-star' : 'fa-star-half-alt')
                              }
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

          {/* Photos */}
          <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-4">
            {restaurant.photos.map((photo, idx) => (
              <div key={idx} className="rounded-lg overflow-hidden shadow-sm">
                <img src={photo} alt="Restaurant" className="w-full h-40 object-cover" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default RestaurantDetailPage