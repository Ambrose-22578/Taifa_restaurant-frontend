import React, { useState } from 'react'

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Form submitted:', formData)
    alert('Thank you for your message! We will get back to you soon.')
    setFormData({ name: '', email: '', message: '' })
  }

  return (
    <div className="w-full min-h-screen m-0 py-16 px-5 bg-gray-50 overflow-x-hidden">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        {/* Contact Information */}
        <div className="bg-white p-10 rounded-2xl shadow-lg border border-gray-100">
          <h1 className="mb-2 text-3xl md:text-4xl text-gray-800 font-bold">
            Get In Touch
          </h1>
          <p className="text-gray-600 text-lg mb-8">
            We'd love to hear from you. Send us a message and we'll respond as soon as possible.
          </p>

          <div className="mb-8 p-6 bg-gray-50 rounded-xl border-l-4 border-red-500">
            <h3 className="m-0 mb-4 text-gray-800 flex items-center gap-2">
              <span className="text-2xl">📍</span> Visit Us
            </h3>
            <p className="m-0.5 text-gray-700 text-base">
              <strong>Address:</strong><br />
              123 Restaurant Street<br />
              Food City, FC 12345
            </p>
          </div>

          <div className="mb-8 p-6 bg-gray-50 rounded-xl border-l-4 border-red-500">
            <h3 className="m-0 mb-4 text-gray-800 flex items-center gap-2">
              <span className="text-2xl">📞</span> Call Us
            </h3>
            <p className="m-0.5 text-gray-700 text-base">
              <strong>Phone:</strong><br />
              (555) 123-4567
            </p>
          </div>

          <div className="mb-8 p-6 bg-gray-50 rounded-xl border-l-4 border-red-500">
            <h3 className="m-0 mb-4 text-gray-800 flex items-center gap-2">
              <span className="text-2xl">✉️</span> Email Us
            </h3>
            <p className="m-0.5 text-gray-700 text-base">
              <strong>Email:</strong><br />
              info@tastebite.com
            </p>
          </div>

          <div className="mb-0 p-6 bg-gray-50 rounded-xl border-l-4 border-red-500">
            <h3 className="m-0 mb-4 text-gray-800 flex items-center gap-2">
              <span className="text-2xl">🕒</span> Hours
            </h3>
            <p className="m-0.5 text-gray-700 text-base">
              <strong>Operating Hours:</strong><br />
              Mon-Thu: 11am-10pm<br />
              Fri-Sat: 11am-11pm<br />
              Sunday: 12pm-9pm
            </p>
          </div>
        </div>

        {/* Contact Form */}
        <form 
          className="bg-white p-10 rounded-2xl shadow-lg border border-gray-100 transition-all duration-300 ease-in-out hover:-translate-y-1 hover:shadow-xl"
          onSubmit={handleSubmit}
        >
          <h3 className="mb-8 text-3xl text-gray-800 text-center">
            Send us a Message
          </h3>
          
          <input
            type="text"
            name="name"
            placeholder="Your Full Name"
            value={formData.name}
            onChange={handleChange}
            className="w-full px-4 py-4 mb-6 border-2 border-gray-200 rounded-xl text-base transition-all duration-300 ease-in-out bg-gray-50 focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-200"
            required
          />
          
          <input
            type="email"
            name="email"
            placeholder="Your Email Address"
            value={formData.email}
            onChange={handleChange}
            className="w-full px-4 py-4 mb-6 border-2 border-gray-200 rounded-xl text-base transition-all duration-300 ease-in-out bg-gray-50 focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-200"
            required
          />
          
          <textarea
            name="message"
            placeholder="Your message here... Tell us how we can help you!"
            value={formData.message}
            onChange={handleChange}
            className="w-full px-4 py-4 mb-6 border-2 border-gray-200 rounded-xl text-base transition-all duration-300 ease-in-out bg-gray-50 focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-200 min-h-36 resize-y font-sans"
            required
          />
          
          <button 
            type="submit" 
            className="w-full bg-red-500 text-white py-4 px-8 border-none rounded-xl text-lg font-bold cursor-pointer transition-all duration-300 ease-in-out hover:bg-red-600 hover:-translate-y-0.5 mt-4"
          >
            Send Message 🚀
          </button>
          
          <p className="text-center text-gray-600 mt-6 text-sm">
            We typically respond within 24 hours
          </p>
        </form>
      </div>
    </div>
  )
}

export default Contact