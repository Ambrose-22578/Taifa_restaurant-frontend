import React from 'react'

const About: React.FC = () => {
  return (
    <div className="w-full min-h-screen m-0 py-16 px-5 bg-gray-50 overflow-x-hidden">
      <div className="max-w-6xl mx-auto">
        {/* Hero Section */}
        <section 
          className="bg-gradient-to-br from-purple-500 to-purple-700 text-white text-center relative overflow-hidden rounded-2xl shadow-lg mb-12 p-16 transition-all duration-300 ease-in-out hover:-translate-y-1 hover:shadow-xl"
        >
          <div className="absolute -top-12 -right-12 w-48 h-48 bg-white bg-opacity-10 rounded-full" />
          <div className="absolute -bottom-20 -left-20 w-72 h-72 bg-white bg-opacity-5 rounded-full" />
          
          <h1 className="text-center mb-6 text-4xl md:text-5xl font-bold relative text-white text-shadow-lg">
            About TasteBite
          </h1>
          <p className="text-xl opacity-90 max-w-4xl mx-auto leading-relaxed">
            Where culinary excellence meets warm hospitality
          </p>
        </section>

        {/* Story Section */}
        <section className="bg-white p-12 rounded-2xl shadow-lg mb-12 border border-gray-100 transition-all duration-300 ease-in-out hover:-translate-y-1 hover:shadow-xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="mb-6 text-3xl md:text-4xl font-bold bg-gradient-to-r from-gray-800 to-red-500 bg-clip-text text-transparent">
                Our Story
              </h2>
              <p className="leading-relaxed text-lg text-gray-600 mb-6">
                Founded in 2024, TasteBite emerged from a simple passion for bringing people 
                together through exceptional food. What started as a small family dream has 
                blossomed into a culinary destination known for its innovative dishes and 
                warm, welcoming atmosphere.
              </p>
              <p className="leading-relaxed text-lg text-gray-600 mb-8">
                Our mission is to create memorable dining experiences that go beyond just 
                a meal. We believe in the power of food to connect people, create joy, 
                and build lasting memories in an atmosphere that feels like home.
              </p>
              <div className="flex gap-4 flex-wrap">
                <span className="bg-red-500 text-white px-4 py-2 rounded-full text-sm font-bold">
                  Fresh Ingredients
                </span>
                <span className="bg-blue-500 text-white px-4 py-2 rounded-full text-sm font-bold">
                  Local Sourcing
                </span>
                <span className="bg-green-500 text-white px-4 py-2 rounded-full text-sm font-bold">
                  Sustainable
                </span>
              </div>
            </div>
            <div className="text-center text-8xl opacity-80">
              🍽️
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="bg-white p-12 rounded-2xl shadow-lg mb-12 border border-gray-100">
          <h2 className="text-center mb-12 text-3xl md:text-4xl text-gray-800">
            By The Numbers
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 my-12">
            <div className="text-center p-8 bg-white rounded-2xl shadow-sm border border-gray-200">
              <div className="text-5xl mb-4">🎯</div>
              <h3 className="text-4xl my-2 text-red-500">5000+</h3>
              <p className="text-gray-600 m-0">Happy Customers</p>
            </div>
            <div className="text-center p-8 bg-white rounded-2xl shadow-sm border border-gray-200">
              <div className="text-5xl mb-4">👨‍🍳</div>
              <h3 className="text-4xl my-2 text-blue-500">15+</h3>
              <p className="text-gray-600 m-0">Expert Chefs</p>
            </div>
            <div className="text-center p-8 bg-white rounded-2xl shadow-sm border border-gray-200">
              <div className="text-5xl mb-4">🍛</div>
              <h3 className="text-4xl my-2 text-green-500">50+</h3>
              <p className="text-gray-600 m-0">Menu Items</p>
            </div>
            <div className="text-center p-8 bg-white rounded-2xl shadow-sm border border-gray-200">
              <div className="text-5xl mb-4">⭐</div>
              <h3 className="text-4xl my-2 text-yellow-500">4.9</h3>
              <p className="text-gray-600 m-0">Average Rating</p>
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="bg-white p-12 rounded-2xl shadow-lg mb-12 border border-gray-100">
          <h2 className="text-center mb-4 text-3xl md:text-4xl text-gray-800">
            Meet Our Team
          </h2>
          <p className="text-center text-xl text-gray-600 mb-12 max-w-2xl mx-auto">
            Passionate professionals dedicated to creating unforgettable dining experiences
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mt-12">
            {[
              { 
                name: 'Chef Marco Rossi', 
                role: 'Head Chef & Founder', 
                bio: 'With over 15 years of experience in Italian and Mediterranean cuisine, Chef Marco brings creativity and tradition to every dish.',
                emoji: '👨‍🍳',
                specialty: 'Italian Cuisine'
              },
              { 
                name: 'Sarah Johnson', 
                role: 'Restaurant Manager', 
                bio: 'Ensuring every guest receives exceptional service and creating memorable experiences for all our visitors.',
                emoji: '💼',
                specialty: 'Guest Experience'
              },
              { 
                name: 'David Chen', 
                role: 'Sous Chef', 
                bio: 'Specializing in Asian fusion and contemporary dishes, David brings innovative flavors and techniques to our kitchen.',
                emoji: '🥢',
                specialty: 'Asian Fusion'
              },
              { 
                name: 'Maria Rodriguez', 
                role: 'Pastry Chef', 
                bio: 'Creating delightful desserts and baked goods that perfectly complement our main courses with sweet perfection.',
                emoji: '🍰',
                specialty: 'Desserts & Baking'
              }
            ].map((member, index) => (
              <div 
                key={index}
                className="text-center p-10 bg-white rounded-2xl shadow-lg transition-all duration-300 ease-in-out border border-gray-50 relative hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="text-6xl mb-6">
                  {member.emoji}
                </div>
                <h3 className="m-0 mb-2 text-xl text-gray-800 font-bold">
                  {member.name}
                </h3>
                <p className="text-red-500 font-bold m-0 mb-2 text-base">
                  {member.role}
                </p>
                <p className="text-blue-500 text-sm font-bold m-0 mb-4">
                  {member.specialty}
                </p>
                <p className="text-gray-600 leading-relaxed m-0">
                  {member.bio}
                </p>
                <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-12 h-1 bg-red-500 rounded" />
              </div>
            ))}
          </div>
        </section>

        {/* Values Section */}
        <section className="bg-white p-12 rounded-2xl shadow-lg mb-12 border border-gray-100">
          <h2 className="text-center mb-12 text-3xl md:text-4xl text-gray-800">
            Our Values
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: '🌱', title: 'Quality', desc: 'We source only the finest ingredients and maintain the highest standards in every dish.' },
              { icon: '❤️', title: 'Passion', desc: 'Our love for food and service drives everything we do, from kitchen to table.' },
              { icon: '🤝', title: 'Community', desc: 'We believe in building strong relationships with our guests and local community.' },
              { icon: '✨', title: 'Innovation', desc: 'Constantly evolving our menu and techniques to deliver exceptional experiences.' }
            ].map((value, index) => (
              <div key={index} className="text-center p-8 bg-gray-50 rounded-2xl border-2 border-gray-200 transition-all duration-300 ease-in-out">
                <div className="text-5xl mb-4">
                  {value.icon}
                </div>
                <h4 className="m-0 mb-4 text-gray-800 text-xl">
                  {value.title}
                </h4>
                <p className="text-gray-600 leading-relaxed m-0">
                  {value.desc}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}

export default About