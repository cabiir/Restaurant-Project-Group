import { useState, useEffect } from "react";

function Footer() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Trigger animations when component mounts
    setIsVisible(true);
  }, []);

  return (
    <footer className="bg-primary-dark text-white pt-12 pb-8 px-4 md:px-8">
      <div className="container mx-auto max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          
          {/* Brand Column */}
          <div className="lg:col-span-1 transform transition-all duration-1000 delay-100">
            <h2 className="text-2xl font-bold mb-4">Maqaaxi<span className="text-primary-accent">Macaan</span></h2>
            <p className="text-gray-300 mb-4">
              Serving authentic Somali cuisine with love and tradition since 2010.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-300 hover:text-primary-accent transition-all duration-300 transform hover:scale-110">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M22 12c极-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.879V14.89h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.极 2.238.195v2.46h-1.26c-1.243 0-1.极.771-1.63 1.562V12h2.773l-.443 2.89极-2.33v6.989C18.343 21.129 22 16.99 22 12z"/>
                </svg>
              </a>
              <a href="#" className="text-gray-300 hover:text-primary-accent transition-all duration-300 transform hover:scale-110">
                            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.879V14.89h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.989C18.343 21.129 22 16.99 22 12z"/>
                </svg>
              </a>
              <a href="#" className="text-gray-300 hover:text-primary-accent transition-all duration-300 transform hover:scale-110">
<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
  <path stroke-linecap="round" stroke-linejoin="round" d="M2.25 18.75a60.07 60.07 0 0 1 15.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 0 1 3 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 0 0-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 0 1-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 0 0 3 15h-.75M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm3 0h.008v.008H18V10.5Zm-12 0h.008v.008H6V10.5Z" />
</svg>

              </a>
              <a href="#" className="text-gray-300 hover:text-primary-accent transition-all duration-300 transform hover:scale-110">
            
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84"/>
                </svg>

              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="transform transition-all duration-1000 delay-200">
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><a href="/" className="text-gray-300 hover:text-primary-accent transition-all duration-300 transform hover:translate-x-1 block">Home</a></li>
              <li><a href="about" className="text-gray-300 hover:text-primary-accent transition-all duration-300 transform hover:translate-x-1 block">About Us</a></li>
              <li><a href="service" className="text-gray-300 hover:text-primary-accent transition-all duration-300 transform hover:translate-x-1 block">Services</a></li>
              <li><a href="menu" className="text-gray-300 hover:text-primary-accent transition-all duration-300 transform hover:translate-x-1 block">Menu</a></li>
              <li><a href="contact" className="text-gray-300 hover:text-primary-accent transition-all duration-300 transform hover:translate-x-1 block">Contact</a></li>
            </ul>
          </div>

          {/* Opening Hours */}
          <div className="transform transition-all duration-1000 delay-300">
            <h3 className="text-lg font-semibold mb-4">Opening Hours</h3>
            <ul className="space-y-2 text-gray-300">
              <li className="flex justify-between transition-all duration-300 hover:text-primary-accent">
                <span>Monday - Friday</span>
                <span>9:00 AM - 10:00 PM</span>
              </li>
              <li className="flex justify-between transition-all duration-300 hover:text-primary-accent">
                <span>Saturday</span>
                <span>10:00 AM - 11:00 PM</span>
              </li>
              <li className="flex justify-between transition-all duration-300 hover:text-primary-accent">
                <span>Sunday</span>
                <span>11:00 AM - 9:00 PM</span>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="transform transition-all duration-1000 delay-400">
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-3 text-gray-300">
              <li className="flex items-start transition-all duration-300 hover:text-primary-accent">
               <svg  xmlns="http://www.w3.org/2000/svg" className="w-8 h-10 mr-6 text-primary-accent" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
  <path stroke-linecap="round" stroke-linejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
</svg>
                <span>123 Restaurant Street, Mogadishu, Somalia</span>
              </li>
              <li className="flex items-center transition-all duration-300 hover:text-primary-accent">
                         <svg className="w-5 h-5 mr-3 text-primary-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
                </svg>
                <span>+252 61 123 4567</span>
              </li>
              <li className="flex items-center transition-all duration-300 hover:text-primary-accent">
                <svg className="w-5 h-5 mr-3 text-primary-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                </svg>
                <span>info@maqaaximacaan.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Newsletter Subscription */}
        <div className="border-t border-gray-700 pt-8 mb-8 transform transition-all duration-1000 delay-500">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-4 md:mb-0">
              <h3 className="text-lg font-semibold mb-2">Subscribe to Our Newsletter</h3>
              <p className="text-gray-300">Get updates on special offers and events</p>
            </div>
            <div className="flex w-full md:w-auto">
              <input 
                type="email" 
                placeholder="Your email address" 
                className="px-4 py-2 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-primary-accent w-full md:w-64 text-gray-800 transition-all duration-300 focus:scale-105"
              />
              <button className="bg-primary-accent hover:bg-[#c0392b] px-4 py-2 rounded-r-lg font-semibold transition-all duration-300 transform hover:scale-105">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-700 pt-6 text-center text-gray-400 transform transition-all duration-1000 delay-600">
          <p>&copy; {new Date().getFullYear()} MaqaaxiMacaan Restaurant. All rights reserved.</p>
        </div>
      </div>

      <style jsx>{`
        .transform {
          transition: transform 0.8s ease, opacity 0.8s ease;
        }
        
        .delay-100 {
          transition-delay: 0.1s;
        }
        
        .delay-200 {
          transition-delay: 0.2s;
        }
        
        .delay-300 {
          transition-delay: 0.3s;
        }
        
        .delay-400 {
          transition-delay: 0.4s;
        }
        
        .delay-500 {
          transition-delay: 0.5s;
        }
        
        .delay-600 {
          transition-delay: 0.6s;
        }
      `}</style>
    </footer>
  );
}

export default Footer;