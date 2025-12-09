import React from 'react'

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-800 text-white text-center py-8 mt-auto w-full italic">
      <div className="max-w-6xl mx-auto px-5">
        <h3 className="m-0 mb-4 italic">TasteBite Restaurant</h3>
        <p className="m-0 mb-4 opacity-80 italic">
          Delicious food served with love since 2024
        </p>
        <div className="flex justify-center gap-4 my-4">
          <a href="#" className="text-white no-underline italic hover:opacity-80 transition-opacity">
            Facebook
          </a>
          <a href="#" className="text-white no-underline italic hover:opacity-80 transition-opacity">
            Instagram
          </a>
          <a href="#" className="text-white no-underline italic hover:opacity-80 transition-opacity">
            Twitter
          </a>
        </div>
        <p className="m-0 mt-4 opacity-60 text-sm italic">
          © 2024 TasteBite. All rights reserved.
        </p>
      </div>
    </footer>
  )
}

export default Footer