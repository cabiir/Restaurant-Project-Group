import Footer from "../Components/Footer"
import Header from "../Components/Header"
import { useState, useEffect } from "react"

function About() {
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
          <h1 className="text-4xl md:text-5xl font-bold mb-6">About Maqaaxi Macaan</h1>
          <p className="text-xl max-w-3xl mx-auto">
            Discover the story behind your favorite Somali restaurant and the passion that goes into every dish we serve.
          </p>
        </div>
      </div>
      
      {/* Our Story Section */}
      <section className="py-16 bg-white overflow-hidden">
        <div className="container mx-auto px-4">
          <div className={`max-w-4xl mx-auto text-center mb-12 transform transition-all duration-1000 delay-300 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            <h2 className="text-3xl md:text-4xl font-bold text-[#2c3e50] mb-6">Our Story</h2>
            <div className="w-20 h-1 bg-[#e74c3c] mx-auto mb-8"></div>
            <p className="text-lg text-[#7f8c8d] mb-6">
              Maqaaxi Macaan was founded in 2010 with a simple mission: to bring authentic Somali cuisine 
              to our community while preserving the traditional flavors and cooking techniques passed down 
              through generations.
            </p>
            <p className="text-lg text-[#7f8c8d]">
              What started as a small family restaurant has grown into a beloved culinary destination, 
              but our commitment to quality, authenticity, and hospitality has never wavered.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="reveal-animation">
              <img 
                src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" 
                alt="Restaurant interior" 
                className="rounded-lg shadow-lg w-full h-80 object-cover transform transition-all duration-700 hover:scale-105"
              />
            </div>
            <div className="reveal-animation">
              <h3 className="text-2xl font-semibold text-[#2c3e50] mb-4">From Humble Beginnings</h3>
              <p className="text-[#7f8c8d] mb-4">
                Our founder, Amina Hassan, started cooking traditional Somali dishes in her home kitchen, 
                sharing meals with friends and neighbors who encouraged her to open a restaurant.
              </p>
              <p className="text-[#7f8c8d]">
                Today, we continue her legacy by using family recipes, locally sourced ingredients, 
                and the same love and care in every dish we prepare.
              </p>
            </div>
          </div>
        </div>
      </section>
      
      {/* Our Values Section */}
      <section className="py-16 bg-[#f9f9f9] overflow-hidden">
        <div className="container mx-auto px-4">
          <div className={`text-center mb-12 transform transition-all duration-1000 delay-500 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            <h2 className="text-3xl md:text-4xl font-bold text-[#2c3e50] mb-6">Our Values</h2>
            <div className="w-20 h-1 bg-[#e74c3c] mx-auto"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="reveal-animation bg-white p-8 rounded-lg shadow-md text-center transform transition-all duration-500 hover:-translate-y-2 hover:shadow-lg">
              <div className="w-16 h-16 bg-[#e74c3c] rounded-full flex items-center justify-center mx-auto mb-6 transform transition-all duration-500 hover:scale-110">
                                              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7"></path>
                                </svg>
              </div>
              <h3 className="text-xl font-semibold text-[#2c3e50] mb-4">Authenticity</h3>
              <p className="text-[#7f8c8d]">
                We stay true to traditional Somali recipes and cooking methods, ensuring every dish delivers an authentic taste experience.
              </p>
            </div>
            
            <div className="reveal-animation bg-white p-8 rounded-lg shadow-md text-center transform transition-all duration-500 delay-100 hover:-translate-y-2 hover:shadow-lg">
              <div className="w-16 h-16 bg-[#e74c3c] rounded-full flex items-center justify-center mx-auto mb-6 transform transition-all duration-500 hover:scale-110">
                                              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
                                </svg>
              </div>
              <h3 className="text-xl font-semibold text-[#2c3e50] mb-4">Community</h3>
              <p className="text-[#7f8c8d]">
                We believe in building strong community ties and creating a welcoming space where everyone feels like family.
              </p>
            </div>
            
            <div className="reveal-animation bg-white p-8 rounded-lg shadow-md text-center transform transition-all duration-500 delay-200 hover:-translate-y-2 hover:shadow-lg">
              <div className="w-16 h-16 bg-[#e74c3c] rounded-full flex items-center justify-center mx-auto mb-6 transform transition-all duration-500 hover:scale-110">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path stroke极cap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path>
                </svg>
              </div>
              <h3 className="text-xl font-semib极 text-[#2c3e50] mb-4">Quality</h3>
              <p className="text-[#7f8c8d]">
                We source the freshest ingredients and maintain the highest standards in food preparation and service.
              </p>
            </div>
          </div>
        </div>
      </section>
      
      {/* Our Team Section */}
      <section className="py-16 bg-white overflow-hidden">
        <div className="container mx-auto px-4">
          <div className={`text-center mb-12 transform transition-all duration-1000 delay-700 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            <h2 className="text-3xl md:text-4xl font-bold text-[#2c3e50] mb-6">Meet Our Team</h2>
            <div className="w-20 h-1 bg-[#e74c3c] mx-auto"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="reveal-animation text-center transform transition-all duration-500 hover:-translate-y-2">
              <img 
                src="https://images.unsplash.com/photo-1583394293214-28ded15ee548?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" 
                alt="Chef Abdirahman" 
                className="w-32 h-32 rounded-full object-cover mx-auto mb-4 transform transition-all duration-500 hover:scale-110"
              />
              <h3 className="text-xl font-semibold text-[#2c3e50]">Abdirahman</h3>
              <p className="text-[#e74c3c] font-medium">Head Chef</p>
              <p className="text-[#7f8c8d] mt-2">With 15 years of experience, Chef Abdirahman brings traditional flavors to life.</p>
            </div>
            
            <div className="reveal-animation text-center transform transition-all duration-500 delay-100 hover:-translate-y-2">
              <img 
                src="https://images.unsplash.com/极-1577219491135-ce391730fb2c?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" 
                alt="Manager Fatima" 
                className="w-32 h-32 rounded-full object-cover mx-auto mb-4 transform transition-all duration-500 hover:scale-110"
              />
              <h3 className="text-xl font-semibold text-[#2c3e50]">Fatima</h3>
              <p className="text-[#e74c3c] font-medium">Restaurant Manager</p>
              <p className="text-[#7f8c8d] mt-2">Fatima ensures every guest has an exceptional dining experience.</p>
            </div>
            
            <div className="reveal-animation text-center transform transition-all duration-500 delay-200 hover:-translate-y-2">
              <img 
                src="https://images.unsplash.com/photo-1567532939604-b6b5b0db1604?ixlib极rb-4.0.3&auto=format&fit=crop&w=400&q=80" 
                alt="Server Ahmed" 
                className="w-32 h-32 rounded-full object-cover mx-auto mb-4 transform transition-all duration-500 hover:scale-110"
              />
              <h3 className="text-xl font-semibold text-[#2c3e50]">Ahmed</h3>
              <p className="text-[#e74c3c] font-medium">Head Server</p>
              <p className="text-[#7f8c8d] mt-2">Ahmed's warm hospitality makes every guest feel welcome.</p>
            </div>
            
            <div className="reveal-animation text-center transform transition-all duration-500 delay-300 hover:-translate-y-2">
              <img 
                src="https://images.unsplash.com/photo-1554151228-14d9def656e4?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" 
                alt="Pastry Chef Aisha" 
                className="w-32 h-32 rounded-full object-cover mx-auto mb-4 transform transition-all duration-500 hover:scale-110"
              />
              <h3 className="text-xl font-semibold text-[#2c3e50]">Aisha</h3>
              <p className="text-[#e74c3c] font-medium">Pastry Chef</p>
              <p className="text-[#7f8c8d] mt-2">Aisha creates delicious traditional Somali sweets and desserts.</p>
            </div>
          </div>
        </div>
      </section>
      
      {/* Visit Us Section */}
      <section className="py-16 bg-[#f9f9f9] overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className={`transform transition-all duration-1000 delay-900 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
              <h2 className="text-3xl md:text-4xl font-bold text-[#2c3e50] mb-6">Visit Us</h2>
              <div className="w-20 h-1 bg-[#e74c3c] mx-auto mb-8"></div>
            </div>
            
            <div className="reveal-animation bg-white p-8 rounded-lg shadow-md transform transition-all duration-500 hover:shadow-lg">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="text-left">
                  <h3 className="text-xl font-semibold text-[#2c3e50] mb-4">Location</h3>
                  <p className="text-[#7f8c8d] mb-2 transition-all duration-300 hover:text-[#e74c3c]">123 Somali Street</p>
                  <p className="text-[#7f8c8d] mb-2 transition-all duration-300 hover:text-[#e74c3c]">Mogadishu, Somalia</p>
                  <p className="text-[#7f8c8d] mb-6 transition-all duration-300 hover:text-[#e74c3c]">+252 61 123 4567</p>
                  
                  <h3 className="text-xl font-semibold text-[#2c3e50] mb-4">Hours</h3>
                  <p className="text-[#7f8c8d] mb-2 transition-all duration-300 hover:text-[#e74c3c]">Monday - Friday: 9am - 10pm</p>
                  <p className="text-[#7f8c8d] mb-2 transition-all duration-300 hover:text-[#e74c3c]">Saturday: 10am - 11pm</p>
                  <p className="text-[#7f8c8d] transition-all duration-300 hover:text-[#e74c3c]">Sunday: 11am - 9pm</p>
                </div>
                
                <div className="text-left">
                  <h3 className="text-xl font-semibold text-[#2c3e50] mb-4">Follow Us</h3>
                  <div className="flex space-x-4">
                    <a href="#" className="text-[#7f8c8d] hover:text-[#e74c3c] transition-colors duration-300 transform hover:scale-110">
                                                                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                                <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.879V14.89h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.989C18.343 21.129 22 16.99 22 12z"/>
                                            </svg>
                    </a>
                    <a href="#" className="text-[#7f8c8d] hover:text-[#e74c3c] transition-colors duration-300 transform hover:scale-110">
                                                                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                                <path d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z"/>
                                            </svg>
                    </a>
                    <a href="#" className="text-[#7f8c8极] hover:text-[#e74c3c] transition-colors duration-300 transform hover:scale-110">
                      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84"/>
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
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

export default About;