import React from 'react';

function CustomerReviews() {
  const reviews = [
    {
      name: 'Priya Sharma',
      rating: 5,
      comment: 'Anand Food has completely changed my dining experience. The delivery is always on time and the food is fresh and delicious!',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
      delay: '200ms'
    },
    {
      name: 'Rahul Verma',
      rating: 4.5,
      comment: 'I love the variety of restaurants available on Anand Food. The app is easy to use and the customer support is excellent.',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
      delay: '400ms'
    },
    {
      name: 'Anjali Patel',
      rating: 5,
      comment: 'The offers and discounts on Anand Food are amazing! I always check the app before ordering food anywhere else.',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
      delay: '600ms'
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-orange-50 to-red-50">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
          What Our <span className="text-yellow-600">Customers</span> Say
        </h2>
        <p className="text-xl text-gray-600 text-center mb-12 max-w-2xl mx-auto">
          Don't just take our word for it - hear from our satisfied customers
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl shadow-lg p-6 transform hover:scale-105 transition-all duration-300"
              style={{ animationDelay: review.delay }}
            >
              <div className="flex items-center mb-4">
                <img
                  src={review.avatar}
                  alt={review.name}
                  className="w-12 h-12 rounded-full mr-4 object-cover"
                />
                <div>
                  <h4 className="font-bold text-gray-800">{review.name}</h4>
                  <div className="flex text-yellow-400">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <i
                        key={star}
                        className={`fas fa-star${star > review.rating ? '-half-alt' : ''} text-sm`}
                      />
                    ))}
                    <span className="text-gray-500 text-sm ml-2">{review.rating}</span>
                  </div>
                </div>
              </div>
              <p className="text-gray-600 leading-relaxed">"{review.comment}"</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default CustomerReviews;