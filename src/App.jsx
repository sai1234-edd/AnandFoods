import React, { useMemo, useState } from 'react'
import { restaurants, offers, coupons } from './data/index'
import { PAGES } from './constants'

import Header from './components/Header'
import Toast from './components/Toast'
import Footer from './components/Footer'
import FloatingCart from './components/FloatingCart'

import HomePage from './pages/HomePage'
import RestaurantsPage from './pages/RestaurantsPage'
import RestaurantDetailPage from './pages/RestaurantDetailPage'
import OffersPage from './pages/OffersPage'
import AboutPage from './pages/AboutPage'
import LoginPage from './pages/LoginPage'
import SignupPage from './pages/SignupPage'
import LocationPage from './pages/LocationPage'
import CartPage from './pages/CartPage'
import PaymentPage from './pages/PaymentPage'
import OrderConfirmationPage from './pages/OrderConfirmationPage'

function App() {
  const [currentPage, setCurrentPage] = useState(PAGES.HOME)
  const [currentRestaurantId, setCurrentRestaurantId] = useState(null)
  const [cart, setCart] = useState([])
  const [userLoggedIn, setUserLoggedIn] = useState(false)
  const [notification, setNotification] = useState(null)
  const [offerIndex, setOfferIndex] = useState(0)
  const [currentLocation, setCurrentLocation] = useState({
    name: 'Home',
    address: '123 Main Street, City, State 12345',
  })
  const [searchQuery, setSearchQuery] = useState('')
  const [menuFilter, setMenuFilter] = useState('all')

  const allRestaurantsArr = useMemo(() => Object.values(restaurants), [])

  const topRestaurants = useMemo(() => {
    return [...allRestaurantsArr].sort((a, b) => b.rating - a.rating).slice(0, 4)
  }, [allRestaurantsArr])

  const filteredRestaurants = useMemo(() => {
    if (!searchQuery.trim()) return allRestaurantsArr
    const q = searchQuery.toLowerCase()
    return allRestaurantsArr.filter(
      (r) =>
        r.name.toLowerCase().includes(q) ||
        r.cuisine.toLowerCase().includes(q) ||
        r.address.toLowerCase().includes(q),
    )
  }, [allRestaurantsArr, searchQuery])

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0)

  const currentRestaurant =
    currentRestaurantId && restaurants[currentRestaurantId]
      ? restaurants[currentRestaurantId]
      : null

  const showNotification = (message) => {
    setNotification(message)
    setTimeout(() => setNotification(null), 2500)
  }

  const navigate = (page) => {
    setCurrentPage(page)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleSelectRestaurant = (id) => {
    setCurrentRestaurantId(id)
    setMenuFilter('all')
    navigate(PAGES.RESTAURANT_DETAIL)
  }

  const handleAddToCart = (menuItem, restaurantId) => {
    setCart((prev) => {
      const idx = prev.findIndex((c) => c.id === menuItem.id && c.restaurantId === restaurantId)
      if (idx !== -1) {
        const next = [...prev]
        next[idx] = { ...next[idx], quantity: next[idx].quantity + 1 }
        return next
      }
      return [
        ...prev,
        {
          id: menuItem.id,
          name: menuItem.name,
          price: menuItem.price,
          restaurantId,
          quantity: 1,
        },
      ]
    })
    showNotification(`${menuItem.name} added to cart!`)
  }

  const updateCartQuantity = (id, restaurantId, delta) => {
    setCart((prev) => {
      const idx = prev.findIndex((c) => c.id === id && c.restaurantId === restaurantId)
      if (idx === -1) return prev
      const next = [...prev]
      const updatedQuantity = next[idx].quantity + delta
      if (updatedQuantity <= 0) {
        next.splice(idx, 1)
      } else {
        next[idx] = { ...next[idx], quantity: updatedQuantity }
      }
      return next
    })
  }

  const handleLogin = (e) => {
    e.preventDefault()
    setUserLoggedIn(true)
    showNotification('Logged in successfully!')
    navigate(PAGES.HOME)
  }

  const handleSignup = (e) => {
    e.preventDefault()
    setUserLoggedIn(true)
    showNotification('Account created successfully!')
    navigate(PAGES.HOME)
  }

  const handlePlaceOrder = () => {
    if (cart.length === 0) {
      showNotification('Your cart is empty!')
      return
    }
    if (!userLoggedIn) {
      showNotification('Please login to place an order')
      navigate(PAGES.LOGIN)
      return
    }
    showNotification('Order placed successfully!')
    setCart([])
    navigate(PAGES.ORDER_CONFIRMATION)
  }

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const deliveryFee = cart.length > 0 ? 40 : 0
  const tax = Math.round(subtotal * 0.05)
  const total = subtotal + deliveryFee + tax

  const handleSelectLocation = (name, address) => {
    setCurrentLocation({ name, address })
    showNotification(`Location set to ${name}`)
  }

  const visibleOffer = offers[offerIndex]

  return (
    <div className="min-h-screen flex flex-col">
      <Header
        currentPage={currentPage}
        navigate={navigate}
        currentLocation={currentLocation}
        cartCount={cartCount}
        onSearch={setSearchQuery}
      />

      {notification && <Toast message={notification} />}

      <main className="flex-1">
        {currentPage === PAGES.HOME && (
          <HomePage
            topRestaurants={topRestaurants}
            onSelectRestaurant={handleSelectRestaurant}
            navigate={navigate}
          />
        )}

        {currentPage === PAGES.RESTAURANTS && (
          <RestaurantsPage
            restaurants={filteredRestaurants}
            onSelectRestaurant={handleSelectRestaurant}
          />
        )}

        {currentPage === PAGES.RESTAURANT_DETAIL && currentRestaurant && (
          <RestaurantDetailPage
            restaurant={currentRestaurant}
            cart={cart}
            menuFilter={menuFilter}
            setMenuFilter={setMenuFilter}
            onAddToCart={handleAddToCart}
            onChangeQty={updateCartQuantity}
          />
        )}

        {currentPage === PAGES.OFFERS && (
          <OffersPage
            offers={offers}
            coupons={coupons}
            offerIndex={offerIndex}
            setOfferIndex={setOfferIndex}
            showNotification={showNotification}
          />
        )}

        {currentPage === PAGES.ABOUT && <AboutPage />}

        {currentPage === PAGES.LOGIN && <LoginPage onSubmit={handleLogin} />}

        {currentPage === PAGES.SIGNUP && <SignupPage onSubmit={handleSignup} />}

        {currentPage === PAGES.LOCATION && (
          <LocationPage
            currentLocation={currentLocation}
            onSelectLocation={handleSelectLocation}
            onConfirm={() => navigate(PAGES.HOME)}
          />
        )}

        {currentPage === PAGES.CART && (
          <CartPage
            cart={cart}
            restaurants={restaurants}
            subtotal={subtotal}
            tax={tax}
            total={total}
            deliveryFee={deliveryFee}
            onChangeQty={updateCartQuantity}
            onCheckout={() => navigate(PAGES.PAYMENT)}
          />
        )}

        {currentPage === PAGES.PAYMENT && (
          <PaymentPage
            cart={cart}
            restaurants={restaurants}
            subtotal={subtotal}
            tax={tax}
            total={total}
            deliveryFee={deliveryFee}
            onPlaceOrder={handlePlaceOrder}
          />
        )}

        {currentPage === PAGES.ORDER_CONFIRMATION && (
          <OrderConfirmationPage onBackHome={() => navigate(PAGES.HOME)} />
        )}
      </main>

      <Footer navigate={navigate} />

      <FloatingCart count={cartCount} onClick={() => navigate(PAGES.CART)} />
    </div>
  )
}

export default App