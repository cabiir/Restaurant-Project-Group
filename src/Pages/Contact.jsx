import Footer from "../Components/Footer"
import Header from "../Components/Header"
import { useState, useEffect } from "react"

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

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

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Add submission animation
    const submitButton = e.target.querySelector('button[type="submit"]');
    if (submitButton) {
      submitButton.classList.add('submitting');
      setTimeout(() => {
        submitButton.classList.remove('submitting');
        
        // Handle form submission here
        console.log('Form submitted:', formData);
        alert('Thank you for your message! We will get back to you soon.');
        setFormData({
          name: '',
          email: '',
          phone: '',
          subject: '',
          message: ''
        });
      }, 1500);
    }
  };

  return (
    <>
      <Header />
      
      {/* Hero Section */}
      <div className={`bg-primary-dark text-white py-20 transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Get In Touch</h1>
          <p className="text-xl max-w-3xl mx-auto">
            We'd love to hear from you. Reach out to us with questions, feedback, or reservation requests.
          </p>
        </div>
      </div>
      
      {/* Contact Information Section */}
      <section className="py-16 bg-white overflow-hidden">
        <div className="container mx-auto px-4">
          <div className={`text-center mb-12 transform transition-all duration-1000 delay-300 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            <h2 className="text-3xl md:text-4xl font-bold text-[#2c3e50] mb-6">Contact Information</h2>
            <div className="w-20 h-1 bg-[#e74c3c] mx-auto"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Phone */}
            <div className="reveal-animation bg-[#f9f9f9] p-8 rounded-lg shadow-md text-center hover:shadow-lg transition-all duration-500 hover:-translate-y-2">
              <div className="w-16 h-16 bg-[#e74c3c] rounded-full flex items-center justify-center mx-auto mb-6 transform transition-all duration-500 hover:scale-110">
                              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-[#2c3e50] mb-4">Phone</h3>
              <p className="text-[#7f8c8d] mb-2 transition-all duration-300 hover:text-[#e74c3c]">+252 61 123 4567</p>
              <p className="text-[#7f8c8d] transition-all duration-300 hover:text-[#e74c3c]">+252 61 987 6543</p>
            </div>
            
            {/* Email */}
            <div className="reveal-animation bg-[#f9f9f9] p-8 rounded-lg shadow-md text-center hover:shadow-lg transition-all duration-500 delay-100 hover:-translate-y-2">
              <div className="w-16 h-16 bg-[#e74c3c] rounded-full flex items-center justify-center mx-auto mb-6 transform transition-all duration-500 hover:scale-110">
                              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-[#2c3e50] mb-4">Email</h3>
              <p className="text-[#7f8c8d] mb-2 transition-all duration-300 hover:text-[#e74c3c]">info@maqaaximacaan.com</p>
              <p className="text-[#7f8c8d] transition-all duration-300 hover:text-[#e74c3c]">reservations@maqaaximacaan.com</p>
            </div>
            
            {/* Address */}
            <div className="reveal-animation bg-[#f9f9f9] p-8 rounded-lg shadow-md text-center hover:shadow-lg transition-all duration-500 delay-200 hover:-translate-y-2">
              <div className="w-16 h-16 bg-[#e74c3c] rounded-full flex items-center justify-center mx-auto mb-6 transform transition-all duration-500 hover:scale-110">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-[#2c3e50] mb-4">Address</h3>
              <p className="text-[#7f8c8d] transition-all duration-300 hover:text-[#e74c3c]">123 Somali Street</p>
              <p className="text-[#7f8c8d] transition-all duration-300 hover:text-[#e74c3c]">Mogadishu, Somalia</p>
            </div>
          </div>
        </div>
      </section>
      
      {/* Contact Form & Map Section */}
      <section className="py-16 bg-[#f9f9f9] overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="reveal-animation">
              <h2 className="text-3xl font-bold text-[#2c3e50] mb-6">Send Us a Message</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="form-group">
                    <label htmlFor="name" className="block text-[#2c3e50] font-medium mb-2">Your Name</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#e74c3c] transition-all duration-300"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="email" className="block text-[#2c3e50] font-medium mb-2">Email Address</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#e74c3c] transition-all duration-300"
                      required
                    />
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="form-group">
                    <label htmlFor="phone" className="block text-[#2c3e50] font-medium mb-2">Phone Number</label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#e74c3c] transition-all duration-300"
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="subject" className="block text-[#2c3e50] font-medium mb-2">Subject</label>
                    <select
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#e74c3c] transition-all duration-300"
                      required
                    >
                      <option value="">Select a subject</option>
                      <option value="reservation">Reservation</option>
                      <option value="catering">Catering Inquiry</option>
                      <option value="feedback">Feedback</option>
                      <option value="complaint">Complaint</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </div>
                
                <div className="form-group">
                  <label htmlFor="message" className="block text-[#2c3e50] font-medium mb-2">Your Message</label>
                  <textarea
                    id="message"
                    name="message"
                    rows="5"
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#e74c3c] transition-all duration-300"
                    required
                  ></textarea>
                </div>
                
                <button
                  type="submit"
                  className="bg-[#e74c3c] hover:bg-[#c0392b] text-white font-semibold py-3 px-8 rounded-lg transition-all duration-300 transform hover:scale-105"
                >
                  <span className="button-text">Send Message</span>
                  <span className="button-loading hidden">Sending...</span>
                </button>
              </form>
            </div>
            
            {/* Map & Hours */}
            <div>
              <div className="reveal-animation bg-white p-6 rounded-lg shadow-md mb-8 transform transition-all duration-500 hover:shadow-lg">
                <h3 className="text-2xl font-semibold text-[#2c3e50] mb-4">Find Us</h3>
                <div className="bg-gray-200 h-64 rounded-lg flex items-center justify-center overflow-hidden">
                  <div className="text-center text-[#7f8c8d]">
                    <svg className="w-12 h-12 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="极" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                    </svg>
                   
                    <p className="text-sm mt-2">123 Somali Street, Mogadishu, Somalia</p>
                  </div>
                </div>
              </div>
              
              <div className="reveal-animation bg-white p-6 rounded-lg shadow-md transform transition-all duration-500 delay-100 hover:shadow-lg">
                <h3 className="text-2xl font-semibold text-[#2c3e50] mb-4">Opening Hours</h3>
                <ul className="space-y-3">
                  <li className="flex justify-between text-[#7f8c8d] transition-all duration-300 hover:text-[#e74c3c]">
                    <span>Monday - Thursday</span>
                    <span>9:00 AM - 10:00 PM</span>
                  </li>
                  <li className="flex justify-between text-[#7f8c8d] transition-all duration-300 hover:text-[#e74c3c]">
                    <span>Friday - Saturday</span>
                    <span>9:00 AM - 11:00 PM</span>
                  </li>
                  <li className="flex justify-between text-[#7f8c8d] transition-all duration-300 hover:text-[#e74c3c]">
                    <span>Sunday</span>
                    <span>10:00 AM - 9:00 PM</span>
                  </li>
                </ul>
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
        
        .form-group {
          opacity: 0;
          animation: fadeInUp 0.6s ease forwards;
        }
        
        .form-group:nth-child(1) { animation-delay: 0.1s; }
        .form-group:nth-child(2) { animation-delay: 0.2s; }
        .form-group:nth-child(3) { animation-delay: 0.3s; }
        .form-group:nth-child(4) { animation-delay: 0.4s; }
        .form-group:nth-child(5) { animation-delay: 0.5s; }
        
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
        
        button[type="submit"].submitting {
          pointer-events: none;
          background-color: #c0392b;
        }
        
        button[type="submit"].submitting .button-text {
          display: none;
        }
        
        button[type="submit"].submitting .button-loading {
          display: inline;
        }
        
        input:focus, textarea:focus, select:focus {
          transform: translateY(-2px);
          box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1);
        }
      `}</style>
    </>
  )
}

export default Contact;