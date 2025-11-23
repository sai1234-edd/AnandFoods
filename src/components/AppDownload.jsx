import React from 'react';

function AppDownload() {
  return (
    <section className="py-20 bg-gradient-to-r from-blue-900 to-purple-900 text-white">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="md:w-1/2">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Get the <span className="text-yellow-400">Anand Food</span> App
            </h2>
            <p className="text-xl mb-8 text-gray-200">
              We will send you a link, open it on your phone to download the app
            </p>
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 py-4 px-6 rounded-2xl text-gray-900 focus:outline-none focus:ring-4 focus:ring-yellow-500 focus:ring-opacity-50"
              />
              <button className="bg-gradient-to-r from-yellow-400 to-yellow-600 text-gray-900 py-4 px-8 rounded-2xl font-semibold hover:opacity-90 transition-all duration-300 hover:scale-105 whitespace-nowrap">
                Share App Link
              </button>
            </div>
            <div className="flex flex-col sm:flex-row gap-6">
              <button className="bg-black bg-opacity-30 hover:bg-opacity-50 py-4 px-8 rounded-2xl font-semibold transition-all duration-300 hover:scale-105 flex items-center justify-center">
                <i className="fab fa-google-play text-2xl mr-3"></i>
                <div className="text-left">
                  <div className="text-xs">GET IT ON</div>
                  <div className="text-lg">Google Play</div>
                </div>
              </button>
              <button className="bg-black bg-opacity-30 hover:bg-opacity-50 py-4 px-8 rounded-2xl font-semibold transition-all duration-300 hover:scale-105 flex items-center justify-center">
                <i className="fab fa-apple text-2xl mr-3"></i>
                <div className="text-left">
                  <div className="text-xs">Download on the</div>
                  <div className="text-lg">App Store</div>
                </div>
              </button>
            </div>
          </div>
          <div className="md:w-1/2 flex justify-center">
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
                alt="App Screenshot"
                className="w-full max-w-md rounded-3xl shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-500"
              />
              <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-yellow-400 rounded-2xl flex items-center justify-center text-white text-4xl animate-bounce">
                <i className="fas fa-download"></i>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AppDownload;