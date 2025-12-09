import React from 'react'
import { Link } from 'react-router-dom'

const Home: React.FC = () => {
  return (
    <div className="w-full min-h-screen m-0 p-0 overflow-x-hidden">
      {/* Hero Section - Full Screen */}
      <section className="bg-gradient-to-br from-purple-500 to-purple-700 text-white py-32 px-8 text-center min-h-screen flex flex-col justify-center items-center w-full m-0">
        <div className="max-w-4xl">
          <h1 className="text-5xl md:text-6xl lg:text-7xl mb-6 mt-0 font-bold text-white drop-shadow-lg">
            Welcome to TasteBite
          </h1>
          <p className="text-xl md:text-2xl mb-12 mt-0 opacity-90 leading-relaxed">
            Experience the finest culinary delights crafted with passion and served with excellence
          </p>
          <Link 
            to="/menu" 
            className="bg-red-500 text-white px-10 py-4 border-none rounded-lg text-xl font-bold cursor-pointer no-underline inline-block mt-8 transition-all duration-300 ease-in-out hover:bg-red-600 hover:-translate-y-0.5"
          >
            Explore Our Menu
          </Link>
        </div>
      </section>

      {/* Features Section - Full Width */}
      <section className="py-24 px-8 bg-gray-50 w-full m-0">
        <div className="text-center mb-16 mt-0">
          <h2 className="text-4xl md:text-5xl mb-4 mt-0 text-gray-800">
            Why Choose Us?
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto mt-0">
            Discover what makes TasteBite the perfect dining destination
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 w-full m-0 max-w-6xl mx-auto">
          <div 
            className="bg-white p-12 rounded-2xl shadow-lg text-center transition-all duration-300 ease-in-out border border-gray-200 hover:-translate-y-2 hover:shadow-xl"
          >
            <div className="w-20 h-20 bg-red-500 rounded-full flex items-center justify-center mx-auto mb-8 text-3xl text-white">
              🌱
            </div>
            <h3 className="text-2xl mb-4 mt-0 text-gray-800">
              Fresh Ingredients
            </h3>
            <p className="text-lg leading-relaxed text-gray-600 m-0">
              We use only the freshest ingredients sourced from local farms and trusted suppliers, ensuring every dish is packed with flavor and nutrition.
            </p>
          </div>
          
          <div 
            className="bg-white p-12 rounded-2xl shadow-lg text-center transition-all duration-300 ease-in-out border border-gray-200 hover:-translate-y-2 hover:shadow-xl"
          >
            <div className="w-20 h-20 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-8 text-3xl text-white">
              👨‍🍳
            </div>
            <h3 className="text-2xl mb-4 mt-0 text-gray-800">
              Expert Chefs
            </h3>
            <p className="text-lg leading-relaxed text-gray-600 m-0">
              Our master chefs bring years of international experience and passion to create culinary masterpieces that delight all your senses.
            </p>
          </div>
          
          <div 
            className="bg-white p-12 rounded-2xl shadow-lg text-center transition-all duration-300 ease-in-out border border-gray-200 hover:-translate-y-2 hover:shadow-xl"
          >
            <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-8 text-3xl text-white">
              🌟
            </div>
            <h3 className="text-2xl mb-4 mt-0 text-gray-800">
              Great Ambiance
            </h3>
            <p className="text-lg leading-relaxed text-gray-600 m-0">
              Enjoy your meal in our carefully designed space featuring warm lighting, comfortable seating, and an atmosphere that feels like home.
            </p>
          </div>
        </div>
      </section>

      {/* Additional Full-width Section */}
      <section className="bg-gradient-to-br from-gray-800 to-gray-700 text-white py-24 px-8 text-center w-full m-0">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl mb-8 mt-0">
            Ready to Experience TasteBite?
          </h2>
          <p className="text-xl mb-12 mt-0 opacity-90">
            Join us for an unforgettable dining experience. Reserve your table today!
          </p>
          <div className="flex gap-8 justify-center flex-wrap">
            <Link 
              to="/menu" 
              className="bg-red-500 text-white px-10 py-4 border-none rounded-lg text-xl font-bold cursor-pointer no-underline inline-block transition-all duration-300 ease-in-out hover:bg-red-600 hover:-translate-y-0.5"
            >
              View Full Menu
            </Link>
            <Link 
              to="/contact" 
              className="bg-transparent text-white px-10 py-4 border-2 border-white rounded-lg text-xl font-bold cursor-pointer no-underline inline-block transition-all duration-300 ease-in-out hover:bg-white hover:text-gray-800 hover:-translate-y-0.5"
            >
              Make Reservation
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home