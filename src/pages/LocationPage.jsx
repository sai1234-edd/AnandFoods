
import React from 'react'
import { HYDERABAD_LOCATIONS } from '../data/Constants'

function LocationPage({ currentLocation, locations, onSelectLocation, onConfirm }) {
  return (
    <section className="page page-active">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-6">Choose Your Location</h1>
        
        <div className="max-w-4xl mx-auto">
          {/* Current Location */}
          <div className="bg-white rounded-lg shadow-md p-6 mb-6">
            <h2 className="text-2xl font-bold mb-4">Current Location</h2>
            <div className="flex items-center p-4 bg-blue-50 rounded-lg border border-blue-200">
              <div className="text-3xl mr-4">📍</div>
              <div>
                <div className="font-semibold text-lg">{currentLocation.name}</div>
                <div className="text-gray-600">{currentLocation.area}, Hyderabad</div>
              </div>
            </div>
          </div>

          {/* Hyderabad Locations */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-2xl font-bold mb-4">Popular Areas in Hyderabad</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {locations.map((location, index) => (
                <button
                  key={index}
                  onClick={() => onSelectLocation(location)}
                  className={`p-4 rounded-lg border-2 text-left transition-all ${
                    currentLocation.name === location.name
                      ? 'border-orange-500 bg-orange-50'
                      : 'border-gray-200 hover:border-orange-300 hover:bg-orange-50'
                  }`}
                >
                  <div className="font-semibold text-lg">{location.name}</div>
                  <div className="text-gray-600 text-sm">{location.area}</div>
                  {currentLocation.name === location.name && (
                    <div className="text-orange-600 text-sm font-medium mt-2">✓ Currently Selected</div>
                  )}
                </button>
              ))}
            </div>

            <div className="mt-6 pt-6 border-t">
              <button
                onClick={onConfirm}
                className="w-full bg-orange-500 text-white py-4 rounded-lg font-semibold text-lg hover:bg-orange-600 transition-colors"
              >
                Confirm {currentLocation.name} as Your Location
              </button>
              <p className="text-center text-gray-600 mt-3">
                We'll show you restaurants and services available in {currentLocation.name}
              </p>
            </div>
          </div>

          {/* Location Tips */}
          <div className="mt-6 bg-blue-50 rounded-lg p-6">
            <h3 className="font-semibold text-lg mb-3">💡 Location Tips</h3>
            <ul className="space-y-2 text-gray-700">
              <li>• <strong>KPHB & Gachibowli</strong> - Best for biryani and family restaurants</li>
              <li>• <strong>Jubilee Hills & Banjara Hills</strong> - Premium dining and nightlife</li>
              <li>• <strong>Madhapur & Hitech City</strong> - IT crowd favorites and cafes</li>
              <li>• <strong>Charminar</strong> - Authentic Hyderabadi cuisine</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

export default LocationPage