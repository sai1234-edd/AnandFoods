import React from 'react'

function OffersPage({ offers, coupons, offerIndex, setOfferIndex, showNotification }) {
  const handlePrev = () => {
    setOfferIndex((prev) => (prev === 0 ? offers.length - 1 : prev - 1))
  }
  const handleNext = () => {
    setOfferIndex((prev) => (prev === offers.length - 1 ? 0 : prev + 1))
  }

  return (
    <section className="page page-active">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-6 animate-slide-left">Special Offers & Deals</h1>

        <div className="bg-white rounded-lg shadow-md p-6 mb-8 animate-slide-right">
          <h2 className="text-2xl font-bold mb-4">Today&apos;s Special Offers</h2>
          <div className="relative overflow-hidden rounded-lg">
            <div
              className="flex transition-transform duration-500 ease-in-out"
              style={{
                transform: `translateX(-${offerIndex * 100}%)`,
                width: `${offers.length * 100}%`,
              }}
            >
              {offers.map((offer, idx) => (
                <div
                  key={idx}
                  className={`offer-card ${offer.bgColor} ${offer.textColor} rounded-lg p-6 flex-shrink-0`}
                  style={{ width: '100%' }}
                >
                  <h3 className="text-2xl font-bold mb-2">{offer.title}</h3>
                  <p className="mb-4">{offer.description}</p>
                  <div className="flex justify-between items-center">
                    <span className="bg-white text-navy-800 py-1 px-3 rounded font-semibold">
                      {offer.code}
                    </span>
                    <span className="text-sm">Valid until: {offer.validUntil}</span>
                  </div>
                </div>
              ))}
            </div>
            <button
              type="button"
              className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/80 text-gray-800 p-2 rounded-full hover:bg-white"
              onClick={handlePrev}
            >
              <i className="fas fa-chevron-left" />
            </button>
            <button
              type="button"
              className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/80 text-gray-800 p-2 rounded-full hover:bg-white"
              onClick={handleNext}
            >
              <i className="fas fa-chevron-right" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {coupons.map((c) => (
            <div
              key={c.code}
              className="bg-white rounded-lg shadow-md p-6 border-l-4 border-gold-500 animate-slide-right"
            >
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-bold gold-text">{c.title}</h3>
                <span className="bg-yellow-100 text-yellow-800 text-xs px-2 py-1 rounded">
                  {c.code}
                </span>
              </div>
              <p className="text-gray-600 mb-4">{c.description}</p>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-500">Valid until: {c.validUntil}</span>
                <button
                  type="button"
                  className="bg-navy-800 text-white py-1 px-3 rounded-lg hover:bg-navy-900 text-sm"
                  onClick={() => showNotification(`Coupon ${c.code} applied successfully!`)}
                >
                  Apply
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default OffersPage