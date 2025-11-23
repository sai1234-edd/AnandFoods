import React from 'react'

function AboutPage() {
  return (
    <section className="page page-active">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-6 animate-slide-left">About Anand Food</h1>
        <div className="bg-white rounded-lg shadow-md p-8 mb-8 animate-slide-right">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="md:w-1/3 flex justify-center">
              <img
                src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=687&q=80"
                alt="Anand, Founder"
                className="founder-image w-48 h-48 md:w-64 md:h-64 object-cover"
              />
            </div>
            <div className="md:w-2/3">
              <h2 className="text-3xl font-bold mb-4 gold-text">Meet Anand, Our Founder</h2>
              <p className="text-gray-700 mb-4">
                Anand founded Anand Food in 2015 with a vision to revolutionize the food delivery industry in India.
                With a background in technology and a passion for culinary experiences, he identified the need for a
                reliable, fast, and customer-centric food delivery platform.
              </p>
              <p className="text-gray-700 mb-4">
                Starting from a small office with just 5 employees, Anand&apos;s dedication and innovative approach
                helped Anand Food grow into one of the leading food delivery services in the country. His focus on
                quality, customer satisfaction, and technological innovation has been the driving force behind the
                company&apos;s success.
              </p>
              <p className="text-gray-700 mb-6">
                &quot;Our mission is simple - to bring joy to people through food. We believe that a great meal can
                make anyone&apos;s day better, and we&apos;re committed to making that experience as seamless and
                delightful as possible.&quot;
              </p>
              <div className="flex space-x-4">
                <a href="#" className="text-navy-800 hover:text-navy-900">
                  <i className="fab fa-linkedin text-2xl" />
                </a>
                <a href="#" className="text-navy-800 hover:text-navy-900">
                  <i className="fab fa-twitter text-2xl" />
                </a>
                <a href="#" className="text-navy-800 hover:text-navy-900">
                  <i className="fab fa-instagram text-2xl" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Story & stats */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8 animate-slide-left">
          <h2 className="text-2xl font-bold mb-4">Our Story</h2>
          <p className="text-gray-700 mb-4">
            Anand Food was founded in 2015 with a simple mission: to make food ordering and delivery convenient,
            fast, and delightful for everyone. What started as a small local service has grown into a platform
            connecting thousands of customers with their favorite restaurants.
          </p>
          <p className="text-gray-700 mb-4">
            We partner with the best local restaurants to bring you a wide variety of cuisines, from traditional
            favorites to exciting new flavors. Our dedicated delivery team ensures that your food arrives fresh and
            hot, right when you want it.
          </p>
          <p className="text-gray-700">
            Today, Anand Food serves customers across multiple cities, with plans to expand further and continue
            revolutionizing the food delivery experience.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {[
            {
              icon: 'fa-utensils',
              title: '500+ Restaurants',
              desc: 'Partnering with the best local eateries',
            },
            {
              icon: 'fa-map-marker-alt',
              title: '25+ Cities',
              desc: 'Serving customers across the country',
            },
            {
              icon: 'fa-users',
              title: '1M+ Customers',
              desc: 'Happy customers and counting',
            },
          ].map((card, idx) => (
            <div
              key={idx}
              className="bg-white rounded-lg shadow-md p-6 text-center animate-slide-left"
              style={{ animationDelay: `${0.2 * (idx + 1)}s` }}
            >
              <div className="w-16 h-16 light-gold-bg rounded-full flex items-center justify-center mx-auto mb-4">
                <i className={`fas ${card.icon} text-navy-800 text-2xl`} />
              </div>
              <h3 className="text-xl font-bold mb-2">{card.title}</h3>
              <p className="text-gray-600">{card.desc}</p>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 animate-slide-right">
          <h2 className="text-2xl font-bold mb-4">Contact Us</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-lg font-semibold mb-2">Customer Support</h3>
              <p className="text-gray-700 mb-1">
                <i className="fas fa-phone text-navy-800 mr-2" /> +1 234 567 8900
              </p>
              <p className="text-gray-700">
                <i className="fas fa-envelope text-navy-800 mr-2" /> support@anandfood.com
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-2">Headquarters</h3>
              <p className="text-gray-700">
                <i className="fas fa-map-marker-alt text-navy-800 mr-2" /> 123 Food Street, Culinary City, CC 12345
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default AboutPage