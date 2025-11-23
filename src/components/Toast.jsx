import React from 'react';

function Toast({ message }) {
  return (
    <div className="fixed top-20 right-4 bg-green-500 text-white py-2 px-4 rounded-lg shadow-lg z-40 animate-slide-in-right">
      {message}
    </div>
  );
}

export default Toast;