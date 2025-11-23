import React from 'react'

function LocationPage({ currentLocation, onSelectLocation, onConfirm }) {
  return (
    <section className="page page-active">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-6 animate-slide-left">Choose Your Location</h1>
        <div className="bg-white rounded-lg shadow-md p-6 mb-8 animate-slide-right space-y-6">
          <div>
            <h2 className="text-2xl font-bold mb-4">Current Location</h2>
            <div className="flex items-center p-4 border border-gray-300 rounded-lg">
              <i className="fas fa-map-marker-alt text-navy-800 mr-3 text-xl" />
              <div>
                <div className="font-medium">{currentLocation.name}</div>
                <div className="text-sm text-gray-500">{currentLocation.address}</div>
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-bold mb-4">Saved Addresses</h2>
            <div className="space-y-4">
              <button
                type="button"
                className="w-full flex items-center justify-between p-4 border border-gray-300 rounded-lg hover:bg-gray-50 text-left"
                onClick={() => onSelectLocation('Home', '123 Main Street, City, State 12345')}
              >
                <div className="flex items-center">
                  <i className="fas fa-home text-navy-800 mr-3 text-xl" />
                  <div>
                    <div className="font-medium">Home</div>
                    <div className="text-sm text-gray-500">123 Main Street, City, State 12345</div>
                  </div>
                </div>
                <i className="fas fa-chevron-right text-gray-400" />
              </button>

              <button
                type="button"
                className="w-full flex items-center justify-between p-4 border border-gray-300 rounded-lg hover:bg-gray-50 text-left"
                onClick={() => onSelectLocation('Work', '456 Business Avenue, City, State 12345')}
              >
                <div className="flex items-center">
                  <i className="fas fa-briefcase text-navy-800 mr-3 text-xl" />
                  <div>
                    <div className="font-medium">Work</div>
                    <div className="text-sm text-gray-500">456 Business Avenue, City, State 12345</div>
                  </div>
                </div>
                <i className="fas fa-chevron-right text-gray-400" />
              </button>
            </div>
          </div>

          <div className="pt-4">
            <button
              type="button"
              className="w-full gold-gradient text-navy-900 py-3 rounded-lg hover:opacity-90 font-semibold"
              onClick={onConfirm}
            >
              Confirm Location
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default LocationPage