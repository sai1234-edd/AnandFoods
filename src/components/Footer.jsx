import React from 'react';
import { PAGES } from '../constants';

function Footer({ navigate }) {
  return (
    <footer className="bg-blue-900 text-white py-8 mt-10">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4 text-yellow-400">
              Anand Food
            </h3>
            <p className="text-gray-300">
              Order food from your favorite restaurants and get it delivered
              to your doorstep.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <button
                  type="button"
                  className="text-gray-300 hover:text-white"
                  onClick={() => navigate(PAGES.HOME)}
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="text-gray-300 hover:text-white"
                  onClick={() => navigate(PAGES.RESTAURANTS)}
                >
                  Restaurants
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="text-gray-300 hover:text-white"
                  onClick={() => navigate(PAGES.OFFERS)}
                >
                  Offers
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="text-gray-300 hover:text-white"
                  onClick={() => navigate(PAGES.ABOUT)}
                >
                  About Us
                </button>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-2 text-gray-300">
              <li>
                <i className="fas fa-phone text-yellow-400 mr-2" /> +1 234
                567 8900
              </li>
              <li>
                <i className="fas fa-envelope text-yellow-400 mr-2" />{" "}
                support@anandfood.com
              </li>
              <li>
                <i className="fas fa-map-marker-alt text-yellow-400 mr-2" /> 123
                Food Street, City
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Follow Us</h4>
            <div className="flex space-x-4">
              {["facebook-f", "twitter", "instagram", "linkedin-in"].map(
                (icon) => (
                  <a
                    key={icon}
                    href="#"
                    className="text-gray-300 hover:text-white text-xl"
                  >
                    <i className={`fab fa-${icon}`} />
                  </a>
                )
              )}
            </div>
          </div>
        </div>
        <div className="border-t border-gray-700 mt-8 pt-6 text-center text-gray-400 text-sm">
          <p>&copy; 2023 Anand Food. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;