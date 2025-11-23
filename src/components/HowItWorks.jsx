import React from 'react';

function HowItWorks() {
  const steps = [
    {
      icon: 'fa-map-marker-alt',
      title: 'Choose Location',
      desc: 'Enter your delivery address to find restaurants near you',
      delay: '200ms'
    },
    {
      icon: 'fa-utensils',
      title: 'Order Food',
      desc: 'Browse menus and add items to your cart',
      delay: '400ms'
    },
    {
      icon: 'fa-truck',
      title: 'Delivery',
      desc: 'Get your food delivered quickly to your doorstep',
      delay: '600ms'
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
          How It <span className="text-yellow-600">Works</span>
        </h2>
        <p className="text-xl text-gray-600 text-center mb-12 max-w-2xl mx-auto">
          Get your favorite food delivered in 3 simple steps
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {steps.map((step, idx) => (
            <div
              key={idx}
              className="text-center"
              style={{ animationDelay: step.delay }}
            >
              <div className="relative mb-8">
                <div className="w-24 h-24 bg-gradient-to-br from-yellow-100 to-yellow-200 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300">
                  <i className={`fas ${step.icon} text-yellow-600 text-3xl`} />
                </div>
                <div className="absolute -top-2 -right-2 w-10 h-10 bg-yellow-500 text-white rounded-full flex items-center justify-center text-lg font-bold shadow-lg">
                  {idx + 1}
                </div>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-800">{step.title}</h3>
              <p className="text-gray-600 leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default HowItWorks;