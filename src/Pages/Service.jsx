import Footer from "../Components/Footer"
import Header from "../Components/Header"
import { useState, useEffect } from "react"

function Service() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Trigger animations when component mounts
    setIsVisible(true);
    
    // Add scroll event listener for reveal animations
    const handleScroll = () => {
      const elements = document.querySelectorAll('.reveal-animation');
      elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementBottom = element.getBoundingClientRect().bottom;
        const isVisible = elementTop < window.innerHeight - 100 && elementBottom > 0;
        
        if (isVisible) {
          element.classList.add('active');
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Check on initial load

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <>
      <Header />
      
      {/* Hero Section */}
      <div className={`bg-primary-dark text-white py-20 transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Exceptional Services</h1>
          <p className="text-xl max-w-3xl mx-auto">
            Discover what sets Maqaaxi Macaan apart from other restaurants and experience our unique offerings.
          </p>
        </div>
      </div>
      
      {/* Section 1: Authentic Somali Cuisine */}
      <section className="py-16 bg-white overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="reveal-animation">
              <img 
                src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" 
                alt="Authentic Somali Cuisine" 
                className="rounded-lg shadow-lg w-full h-80 object-cover transform transition-all duration-700 hover:scale-105"
              />
            </div>
            <div className="reveal-animation">
              <h2 className="text-3xl md:text-4xl font-bold text-[#2c3e50] mb-6">Authentic Somali Cuisine</h2>
              <div className="w-20 h-1 bg-[#e74c3c] mb-8"></div>
              <p className="text-[#7f8c8d] mb-6">
                Unlike other restaurants that modify traditional recipes, we stay true to authentic Somali cooking 
                techniques and flavors passed down through generations. Our chefs use traditional spices and methods 
                to create dishes that taste just like homemade Somali meals.
              </p>
              <ul className="space-y-3">
                <li className="flex items-start transform transition-all duration-300 hover:translate-x-2">
                  <svg className="w-5 h-5 text-[#e74c3c] mr-3 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                  </svg>
                  <span className="text-[#7f8c8d]">Traditional spice blends imported directly from Somalia</span>
                </li>
                <li className="flex items-start transform transition-all duration-300 hover:translate-x-2">
                  <svg className="w-5 h-5 text-[#e74c3c] mr-3 mt-1" fill="none" stroke极="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                  </svg>
                  <span className="text-[#7极8c8d]">Family recipes that have been perfected over decades</span>
                </li>
                <li className="flex items-start transform transition-all duration-300 hover:translate-x-2">
                  <svg className="w-5 h-5 text-[#e74c3c] mr-3 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                  </svg>
                  <span className="text-[#7f8c8d]">Cooking methods that preserve authentic flavors and textures</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
      
      {/* Section 2: Premium Catering Services */}
      <section className="py-16 bg-[#f9f9f9] overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="reveal-animation md:order-2">
              <img 
                src="https://images.unsplash.com/photo-1467003909585-2f8a72700288?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" 
                alt="Premium Catering Services" 
                className="rounded-lg shadow-lg w-full h-80 object-cover transform transition-all duration-700 hover:scale-105"
              />
            </div>
            <div className="reveal-animation md:order-1">
              <h2 className="text-3xl md:text-4xl font-bold text-[#2c3e50] mb-6">Premium Catering Services</h2>
              <div className="w-20 h-1 bg-[#e74c3c] mb-8"></div>
              <p className="text-[#7f8c8d] mb-6">
                Our catering service brings the authentic taste of Somalia to your events. We offer customized menus 
                for weddings, corporate events, and private gatherings, with attention to detail that sets us apart 
                from typical restaurant catering.
              </p>
              <ul className="space-y-3">
                <li className="flex items-start transform transition-all duration-300 hover:translate-x-2">
                  <svg className="w-5 h-5 text-[#e74c3c] mr-3 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                  </svg>
                  <span className="text-[#7f8c8d]">Customized menus tailored to your event's theme and needs</span>
                </li>
                <li className="flex items-start transform transition-all duration-300 hover:translate-x-2">
                   <svg className="w-5 h-5 text-[#e74c3c] mr-3 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                  </svg>
                  <span className="text-[#7f8c8d]">Professional staff trained in Somali hospitality traditions</span>
                </li>
                <li className="flex items-start transform transition-all duration-300 hover:translate-x-2">
                  <svg className="w-5 h-5 text-[#e74c3c] mr-3 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/s极">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                  </svg>
                  <span className="text-[#7f8c8d]">Traditional Somali decor and presentation options available</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
      
      {/* Section 3: Cultural Dining Experience */}
      <section className="py-16 bg-white overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="reveal-animation">
              <img 
                src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" 
                alt="Cultural Dining Experience" 
                className="rounded-lg shadow-lg w-full h-80 object-cover transform transition-all duration-700 hover:scale-105"
              />
            </div>
            <div className="reveal-animation">
              <h2 className="极ext-3xl md:text-4xl font-bold text-[#2c3e50] mb-6">Cultural Dining Experience</h2>
              <div className="w-20 h-1 bg-[#e74c3c] mb-8"></div>
              <p className="text-[#7f8c8d] mb-6">
                We don't just serve food; we offer an immersive cultural experience. From traditional Somali music 
                and decor to storytelling evenings, we provide a unique dining experience that educates and entertains 
                our guests while they enjoy our cuisine.
              </p>
              <ul className="space-y-3">
                <li className="flex items-start transform transition-all duration-300 hover:translate-x-2">
                  <svg className="w-5 h-5 text-[#e74c3c] mr-3 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                  </svg>
                  <span className="text-[#7f8c8d]">Live traditional Somali music on weekends</span>
                </li>
                <li className="flex items-start transform transition-all duration-300 hover:translate-x-2">
                  <svg className="w-5 h-5 text-[#e74c3c] mr-3 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                  </svg>
                  <span className="text-[#7f8c8d]">Cultural storytelling nights featuring Somali folklore</span>
                </li>
                <li className="flex items-start transform transition-all duration-300 hover:translate-x-2">
                  <svg className="w-5 h-5 text-[#e74c3c] mr-3 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 极4" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                  </svg>
                  <span className="text-[#7f8c8d]">Traditional seating areas for an authentic experience</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
      
      {/* Section 4: Cooking Classes & Workshops */}
      <section className="py-16 bg-[#f9f9f9] overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="reveal-animation md:order-2">
              <img 
                src="https://images.unsplash.com/photo-1507041957456-9c397ce39c97?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" 
                alt="Cooking Classes & Workshops" 
                className="rounded-lg shadow-lg w-full h-极0 object-cover transform transition-all duration-700 hover:scale-105"
              />
            </div>
            <div className="reveal-animation md:order-1">
              <h2 className="text-3xl md:text-4xl font-bold text-[#2c3e50] mb-6">Cooking Classes & Workshops</h2>
              <div className="w-20 h-1 bg-[#e74c3c] mb-8"></div>
              <p className="text-[#7f8c8d] mb-6">
                Learn the art of Somali cooking from our master chefs. Our hands-on classes teach you how to prepare 
                traditional dishes, understand Somali spices, and master cooking techniques that have been perfected 
                over generations.
              </p>
              <ul className="space-y-3">
                <li className="flex items-start transform transition-all duration-300 hover:translate-x-2">
                  <svg className="w-5 h-5 text-[#e74c3c] mr-3 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                  </svg>
                  <span className="text-[#7f8c8d]">Small class sizes for personalized instruction</span>
                </li>
                <li className="flex items-start transform transition-all duration-300 hover:translate-x-2">
                  <svg className="w-5 h-5 text-[#e74c3c] mr-3 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                  </svg>
                  <span className="text-[#7f8c8d]">Learn to make traditional dishes like canjeero, suqaar, and bajiya</span>
                </li>
                <li className="flex items-start transform transition-all duration-300 hover:translate-x-2">
                  <svg className="w-5 h-5 text-[#e74c3c] mr-3 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                  </svg>
                  <span className="text-[#7f8c8d]">Take home recipe books and spice blends</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
      
      {/* Section 5: Private Dining & Events */}
      <section className="py-16 bg-white overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="reveal-animation">
              <img 
                src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" 
                alt="Private Dining & Events" 
                className="rounded-lg shadow-lg w-full h-80 object-cover transform transition-all duration-700 hover:scale-105"
              />
            </div>
            <div className="reveal-animation">
              <h2 className="text-3xl md:text-4xl font-bold text-[#2c3e50] mb-6">Private Dining & Events</h2>
              <div className="w-20 h-1 bg-[#e74c3c] mb-8"></div>
              <p className="text-[#7f8c8d] mb-6">
                Our exclusive private dining room offers an intimate setting for special occasions, business meetings, 
                or family gatherings. We provide personalized menus and dedicated service to make your event memorable.
              </p>
              <ul className="space-y-3">
                <li className="flex items-start transform transition-all duration-300 hover:translate-x-2">
                  <svg className="w-5 h-5 text-[#e74c3c] mr-3 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                  </svg>
                  <span className="text-[#7f8c8d]">Elegant private room accommodating up to 30 guests</span>
                </li>
                <li className="flex items-start transform transition-all duration-300 hover:translate-x-2">
                  <svg className="w-5 h-5 text-[#e74c3c] mr-3 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                  </svg>
                  <span className="text-[#7f8c8d]">Customized menus for your specific event and preferences</span>
                </li>
                <li className="flex items-start transform transition-all duration-300 hover:translate-x-2">
                  <svg className="w-5 h-5 text-[#e74c3c] mr-3 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                  </svg>
                  <span className="text-[#7f8c8d]">Dedicated staff to ensure seamless service throughout your event</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
      
      <Footer />
      
      <style jsx>{`
        .reveal-animation {
          opacity: 0;
          transform: translateY(30px);
          transition: opacity 0.8s ease, transform 0.8s ease;
        }
        
        .reveal-animation.active {
          opacity: 1;
          transform: translateY(0);
        }
        
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </>
  )
}

export default Service;