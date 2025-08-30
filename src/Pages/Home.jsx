import Footer from "../Components/Footer";
import Header from "../Components/Header";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";

function Home() {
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
    <div className="relative min-h-screen">
      <Header />
      
      {/* Hero Section with Background Image */}
      <div 
        className={`relative h-screen flex items-center justify-center bg-cover bg-center bg-no-repeat transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1920&q=80')`
        }}
      >
        <div className="text-center px-4 md:px-8 max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 transform transition-all duration-1000 delay-300">
            Welcome to <span className="text-[#e74c3c]">MaqaaxiMacaan</span>
          </h1>
          <p className="text-xl md:text-2xl text-white mb-10 max-w-2xl mx-auto transform transition-all duration-1000 delay-500">
            Experience the finest cuisine in a cozy atmosphere that feels like home
          </p>
          
          {/* Explore More Button in the Middle */}
          <div className="mb-12 transform transition-all duration-1000 delay-700">
            <Link 
              to="/menu" 
              className="inline-block bg-[#e74c3c] hover:bg-[#c0392b] text-white text-lg font-semibold py-3 px-8 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              Explore More
            </Link>
          </div>
        </div>
      </div>
      
      {/* Section 1: Our Services (3 Cards) */}
      <section className="py-16 bg-white px-4 overflow-hidden">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-[#2c3e50] mb-12 transform transition-all duration-1000">
            Our Services
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="reveal-animation text-center p-6 bg-[#f9f9f9] rounded-lg shadow-md hover:shadow-lg transition-all duration-500 hover:-translate-y-2">
              <div className="w-16 h-16 bg-[#e74c3c] rounded-full flex items-center justify-center mx-auto mb-4 transform transition-all duration-500 hover:scale-110">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7"></path>
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-[#2c3e50] mb-2">Catering Service</h3>
              <p className="text-[#7f8c8d]">We provide exceptional catering for events, parties, and special occasions with customized menus.</p>
            </div>
            
            <div className="reveal-animation text-center p-6 bg-[#f9极9f9] rounded-lg shadow-md hover:shadow-lg transition-all duration-500 delay-100 hover:-translate-y-2">
              <div className="w-16 h-16 bg-[#e74c3c] rounded-full flex items-center justify-center mx-auto mb-4 transform transition-all duration-500 hover:scale-110">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path>
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-[#2c3e50] mb-2">Takeaway & Delivery</h3>
              <p className="text-[#7f8c8d]">Enjoy our delicious meals at home with our fast and reliable takeaway and delivery service.</p>
            </div>
            
            <div className="reveal-animation text-center p-6 bg-[#f9f9f9] rounded-lg shadow-md hover:shadow-lg transition-all duration-500 delay-200 hover:-translate-y-2">
              <div className="w-16 h-16 bg-[#e74c3c] rounded-full flex items-center justify-center mx-auto mb-4 transform transition-all duration-500 hover:scale-110">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z"></path>
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-[#2c3e50] mb-2">Private Dining</h3>
              <p className="text-[#7f8c8d]">Experience exclusive private dining with personalized menus and dedicated service for special events.</p>
            </div>
          </div>
        </div>
      </section>
      
      {/* Section 2: Our Blog (1 Blog) */}
      <section className="py-16 bg-[#f9f9f9] px-4 overflow-hidden">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-[#2c3e50] mb-12 transform transition-all duration-1000">
            From Our Blog
          </h2>
          
          <div className="reveal-animation bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-500 hover:-translate-y-2">
            <div className="md:flex">
              <div className="md:flex-shrink-0">
                <img className="h-64 w-full md:w-64 object-cover transform transition-all duration-700 hover:scale-105" src="https://images.unsplash.com/photo-1547592180-85f173990554?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&q=80" alt="Blog" />
              </div>
              <div className="p-8">
                <div className="uppercase tracking-wide text-sm text-[#e74c3c] font-semibold">Culinary Tips</div>
                <h3 className="mt-2 text-xl font-semibold text-[#2c3e50]">The Art of Somali Spice Blending</h3>
                <p className="mt-3 text-[#极f8c8d]">Discover the secrets behind our signature spice blends that have been passed down through generations...</p>
                <div className="mt-4">
                  <Link to="/blog/somali-spice-blending" className="text-[#e74c3c] hover:text-[#c0392b] font-medium flex items-center transition-all duration-300 transform hover:translate-x-1">
                    Read more
                    <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7极7-7H3"></path>
                    </svg>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Section 3: Testimonials (4 People) */}
      <section className="py-16 bg-white px-4 overflow-hidden">
        <div className="max-w-6极 mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-[#2c3e50] mb-12 transform transition-all duration-1000">
            What Our Customers Say
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Testimonial 1 */}
            <div className="reveal-animation bg-[#f9f9f9] p-6 rounded-lg shadow-md transform transition-all duration-500 hover:-translate-y-2">
              <div className="flex items-center mb-4">
                <img className="h-12 w-12 rounded-full object-cover transform transition-all duration-500 hover:scale-110" src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8极Hx8&auto=format&fit=crop&w=400&q=80" alt="Customer" />
                <div className="ml-4">
                  <h4 className="font-semibold text-[#2c3e50]">Ahmed Hassan</h4>
                  <p className="text-[#7f8c8d] text-sm">Regular Customer</p>
                </div>
              </div>
              <p className="text-[#7f8c8d]">"The flavors at MaqaaxiMacaan are incredible! I've been coming here for years and the quality never disappoints."</p>
            </div>
            
            {/* Testimonial 2 */}
            <div className="reveal-animation bg-[#f9f9f9] p-6 rounded-lg shadow-md transform transition-all duration-500 delay-100 hover:-translate-y-2">
              <div className="flex items-center mb-4">
                <img className="h-12 w-12 rounded-full object-cover transform transition-all duration-500 hover:scale-110" src="https://images.unsplash.com/photo-1554151228-14d9def656e4?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&q=80" alt="Customer" />
                <div className="ml-4">
                  <h4 className="font-semibold text-[#2c3e50]">Fatima Ali</h4>
                  <p className="text-[#7f8c8d]极ext-sm">Food Blogger</p>
                </div>
              </div>
              <p className="text-[#7f8c8d]">"I've visited restaurants all over the city, but MaqaaxiMacaan stands out for its authentic flavors and warm hospitality."</p>
            </div>
            
            {/* Testimonial 3 */}
            <div className="reveal-animation bg-[#f9f9f9] p-6 rounded-lg shadow-md transform transition-all duration-500 delay-200 hover:-translate-y-2">
              <div className="flex items-center mb-4">
                <img className="h-12 w-12 rounded-full object-cover transform transition-all duration-500 hover:scale-110" src="https://images.unsplash.com/photo-1567532939604-b6b5b0db1604?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwa极90by1wYWdlfHx8fGVufDB8fHx8&auto=format&极crop&w=400&q=80" alt="Customer" />
                <div className="ml-4">
                  <h4 className="font-semibold text-[#2c3e50]">Jamal Mohamed</h4>
                  <p className="text-[#7f8c8d] text-sm">Local Business Owner</p>
                </div>
              </div>
              <p className="text-[#7f8c8极]">"The best Somali restaurant in town! Their suqaar and canjeero are exactly like my grandmother used to make."</p>
            </div>
            
            {/* Testimonial 4 */}
            <div className="reveal-animation bg-[#f9f9f9] p-6 rounded-lg shadow-md transform transition-all duration-500 delay-300 hover:-translate-y-2">
              <div className="flex items-center mb-4">
                <img className="h-12 w-12 rounded-full object-cover transform transition-all duration-500 hover:scale-110" src="https://images.unsplash.com/photo-1614289371518-722f2615943d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&q=80" alt="Customer" />
                <div className="ml-4">
                  <h4 className="font-semibold text-[#2c3e50]">Aisha Omar</h4>
                  <p className="text-[#7f8c8d] text-sm">First-time Visitor</p>
                </div>
              </div>
              <p className="text-[#7f8c8d]">"I was blown away by the delicious food and excellent service. Will definitely be back with my family soon!"</p>
            </div>
          </div>
        </div>
      </section>
      
      {/* Section 4: Our Chefs (3 People) */}
      <section className="py-16 bg-[#f9f9f9] px-4 overflow-hidden">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-[#2c3e50] mb-12 transform transition-all duration-1000">
            Meet Our Chefs
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Chef 1 */}
            <div className="reveal-animation text-center bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-all duration-500 hover:-translate-y-2">
              <img className="w-32 h-32 rounded-full mx-auto object-cover mb-4 transform transition-all duration-500 hover:scale-110" src="https://images.unsplash.com/photo-1583394293214-28ded15ee548?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&q=80" alt="Chef" />
              <h3 className="text-xl font-semibold text-[#2c3e50] mb-2">Chef Abdirahman</h3>
              <p className="text-[#e74c3c] font-medium mb-2">Head Chef</p>
              <p className="text-[#7f8c8d]">With over 20 years of experience, Chef Abdirahman brings traditional Somali recipes to life with a modern twist.</p>
            </div>
            
            {/* Chef 2 */}
            <div className="reveal-animation text-center bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-all duration-500 delay-100 hover:-translate-y-2">
              <img className="w-32 h-32 rounded-full mx-auto object-cover mb-4 transform transition-all duration-500 hover:scale-110" src="极ttps://images.unsplash.com/photo-1577219491135-ce391730fb2c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&q=80" alt="Chef" />
              <h3 className="text-xl font-semibold text-[#2c3e50] mb-2">Chef Khadija</h3>
              <p className="text-[#e74c3c] font-medium mb-2">Pastry Chef</p>
              <p className="text-[#7f8c8d]">Chef Khadija specializes in traditional Somali sweets and desserts that will transport you to Mogadishu.</p>
            </div>
            
            {/* Chef 3 */}
            <div className="reveal-animation text-center bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-all duration-500 delay-200 hover:-translate-y-2">
              <img className="w-32 h-32 rounded-full mx-auto object-cover mb-4 transform transition-all duration-500 hover:scale-110" src="https://images.unsplash.com/photo-1607631568261-37ce7a46c8f2?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&q=80" alt="Chef" />
              <h3 className="text-xl font-semibold text-[#2c3e50] mb-2">Chef Mohamed</h3>
              <p className="text-[#e74c3c] font-medium mb-2">Grill Master</p>
              <p className="text-[#7f8c8d]">Chef Mohamed's expertise with the grill is unmatched. His marinated meats are a customer favorite.</p>
            </div>
          </div>
        </div>
      </section>
      
      {/* Section 5: Modern Kitchen Gallery */}
      <section className="py-16 bg-white px-4 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 transform transition-all duration-1000">
            <h2 className="text-4xl md:text-5xl font-bold text-[#2c3e50] mb-4">
              Our Kitchen Gallery
            </h2>
            <p className="text-xl text-[#7f8c8d] max-w-3xl mx-auto">
              Discover the heart of our restaurant where culinary magic happens
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8">
            {/* Featured Large Image */}
            <div className="reveal-animation md:col-span-8 relative group overflow-hidden rounded-2xl shadow-lg">
              <img 
                className="w-full h-80 md:h-full object-cover transition-all duration-700 group-hover:scale-110" 
                src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80" 
                alt="Main Kitchen Area" 
              />
              <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-500 flex items-end">
                <div className="p-6 transform translate-y-8 group-hover:translate-y-0 transition-transform duration-500">
                  <h3 className="text-white text-2xl font-bold">Main Kitchen</h3>
                  <p className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-200">
                    Where our chefs create culinary masterpieces
                  </p>
                </div>
              </div>
            </div>
            
            {/* Secondary Images Grid */}
            <div className="md:col-span-4 grid grid-cols-2 md:grid-cols-1 gap-6 md:gap-8">
              {/* Image 1 */}
              <div className="reveal-animation relative group overflow-hidden rounded-2xl shadow-lg">
                <img 
                  className="w-full h-80 object-cover transition-all duration-700 group-hover:scale-105" 
                  src="https://i.pinimg.com/originals/da/8b/ab/da8bab518f309e6533ac079b113c2c14.jpg" 
                  alt="Preparation Station" 
                />
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-500 flex items-end">
                  <div className="p-4 transform translate-y-8 group-hover:translate-y-0 transition-transform duration-500">
                    <h3 className="text-white font-semibold">Prep Station</h3>
                  </div>
                </div>
              </div>
              
              {/* Image 2 */}
              <div className="reveal-animation relative group overflow-hidden rounded-2xl shadow-lg">
                <img 
                  className="w-full h-80 object-cover transition-all duration-700 group-hover:scale-110" 
                  src="https://tse4.mm.bing.net/th/id/OIP.gDXKwRJg1lTvJ7eK6cBhwQHaE8?r=0&rs=1&pid=ImgDetMain&o=7&rm=3" 
                  alt="Baking Area" 
                />
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-500 flex items-end">
                  <div className="p-4 transform translate-y-8 group-hover:translate-y-0 transition-transform duration-500">
                    <h3 className="text-white font-semibold">Baking Area</h3>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Additional Images Row */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-8">
            {/* Image 1 */}
              <div className="reveal-animation relative group overflow-hidden rounded-xl shadow-md">
              <img 
                className="w-full h-56 object-cover transition-all duration-700 group-hover:scale-110" 
                src="https://tse2.mm.bing.net/th/id/OIP.ItRDHQHXilUsdK-n4G3I6gHaE8?r=0&rs=1&pid=ImgDetMain&o=7&rm=3" 
                alt="Cooking Station" 
              />
              <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-500 flex items-center justify-center">
                <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <svg className="w-10 h-10 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
                  </svg>
                </div>
              </div>
            </div>
            
            {/* Image 2 */}
            <div className="reveal-animation relative group overflow-hidden rounded-xl shadow-md">
              <img 
                className="w-full h-56 object-cover transition-all duration-700 group-hover:scale-110" 
                src="https://images.unsplash.com/photo-1600891964092-4316c288032e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1074&q=80" 
                alt="Cooking Station" 
              />
              <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-500 flex items-center justify-center">
                <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <svg className="w-10 h-10 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
                  </svg>
                </div>
              </div>
            </div>
            
            {/* Image 3 */}
            <div className="reveal-animation relative group overflow-hidden rounded-xl shadow-md">
              <img 
                className="w-full h-56 object-cover transition-all duration-700 group-hover:scale-110" 
                src="https://farmfreshtherapy.com/wp-content/uploads/2020/10/rest-haven-camp-pearson-design-group-img_bdb1a6040b9990a5_9-5638-1-beea3df-600x400.jpg" 
                alt="Dish Presentation" 
              />
              <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-500 flex items-center justify-center">
                <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <svg className="w-10 h-10 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
                  </svg>
                </div>
              </div>
            </div>
            
            {/* Image 4 */}
            <div className="reveal-animation relative group overflow-hidden rounded-xl shadow-md">
              <img 
                className="w-full h-56 object-cover transition-all duration-700 group-hover:scale-110" 
                src="https://th.bing.com/th/id/R.ca598fa12c18d739433fa7fa1ce18ece?rik=rAT05dhPt5oBJw&pid=ImgRaw&r=0" 
                alt="Ingredients Selection" 
              />
              <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-500 flex items-center justify-center">
                <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <svg className="w-10 h-10 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
                  </svg>
                </div>
              </div>
            </div>
          </div>
          
          {/* Call to Action */}
          <div className="text-center mt-16 transform transition-all duration-1000">
            <button className="bg-[#e74c3c] hover:bg-[#c0392b] text-white font-semibold py-3 px-8 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg">
              Take a Virtual Tour
            </button>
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
    </div>
  );
}

export default Home;