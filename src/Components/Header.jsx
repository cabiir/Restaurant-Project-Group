import { Link } from "react-router-dom";
import { useState } from "react";

function Header({ cartCount = 0 }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      <div className="bg-primary-dark flex justify-between items-center p-4 px-4 md:px-8 shadow-md">
        <div className="flex items-center">
          <h1 className="text-white text-xl md:text-2xl font-bold">
            Maqaaxi<span className="text-primary-accent">Macaan</span>
          </h1>
        </div>

        {/* Desktop Navigation */}
        <ul className="hidden md:flex gap-6">
          <Link to="/">
            <li className="text-white hover:text-primary-accent transition-colors duration-300 font-medium">Home</li>
          </Link>
          <Link to="/about">
            <li className="text-white hover:text-primary-accent transition-colors duration-300 font-medium">About</li>
          </Link>
          <Link to="/service">
            <li className="text-white hover:text-primary-accent transition-colors duration-300 font-medium">Service</li>
          </Link>
          <Link to="/menu">
            <li className="text-white hover:text-primary-accent transition-colors duration-300 font-medium">Menu</li>
          </Link>
          <Link to="/contact">
            <li className="text-white hover:text-primary-accent transition-colors duration-300 font-medium">Contact</li>
          </Link>
        </ul>

        <div className="flex items-center gap-4">
          {/* Desktop Cart Button */}
          <Link to="/cartView" className="hidden md:block">
            <button className="bg-primary-accent hover:bg-[#c0392b] text-white px-4 py-2 rounded-lg font-semibold transition-colors duration-300 relative">
              Cart ({cartCount})
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
          </Link>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden text-white focus:outline-none"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path>
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      <div className={`md:hidden bg-primary-dark transition-all duration-300 ease-in-out ${isMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0 overflow-hidden'}`}>
        <div className="px-4 pt-2 pb-4 space-y-3">
          <Link to="/" className="block text-white hover:text-primary-accent py-2 transition-colors duration-300" onClick={() => setIsMenuOpen(false)}>
            Home
          </Link>
          <Link to="/about" className="block text-white hover:text-primary-accent py-2 transition-colors duration-300" onClick={() => setIsMenuOpen(false)}>
            About
          </Link>
          <Link to="/service" className="block text-white hover:text-primary-accent py-2 transition-colors duration-300" onClick={() => setIsMenuOpen(false)}>
            Service
          </Link>
          <Link to="/menu" className="block text-white hover:text-primary-accent py-2 transition-colors duration-300" onClick={() => setIsMenuOpen(false)}>
            Menu
          </Link>
          <Link to="/contact" className="block text-white hover:text-primary-accent py-2 transition-colors duration-300" onClick={() => setIsMenuOpen(false)}>
            Contact
          </Link>
     <Link 
  to="/cartView" 
  state={{ cartItems: [] }} 
  className="hidden md:block"
>
  <button className="bg-primary-accent hover:bg-[#c0392b] text-white px-4 py-2 rounded-lg font-semibold transition-colors duration-300 relative">
    Cart ({cartCount})
    {cartCount > 0 && (
      <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
        {cartCount}
      </span>
    )}
  </button>
</Link>
        </div>
      </div>
    </>
  );
}

export default Header;