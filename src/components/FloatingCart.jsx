import React from 'react';

function FloatingCart({ count, onClick }) {
  return (
    <button
      type="button"
      className="fixed bottom-8 right-8 z-40"
      onClick={onClick}
    >
      <div className="relative">
        <div className="w-16 h-16 bg-gradient-to-r from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center shadow-lg cursor-pointer animate-pulse">
          <i className="fas fa-shopping-cart text-gray-900 text-xl" />
        </div>
        <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-6 h-6 rounded-full flex items-center justify-center">
          {count}
        </span>
      </div>
    </button>
  );
}

export default FloatingCart;