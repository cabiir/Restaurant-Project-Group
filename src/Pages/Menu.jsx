import Header from "../Components/Header";
import Footer from "../Components/Footer";
import { useState } from "react";
import { Link } from "react-router-dom";

function Menu() {
  // State for active category and search term
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [cartItems, setCartItems] = useState([]);
  const [showAnimation, setShowAnimation] = useState(false);
  const [animationPosition, setAnimationPosition] = useState({ x: 0, y: 0 });
  const [recentlyOrdered, setRecentlyOrdered] = useState(null);

  // Sample menu data
  const menuItems = [
    {
      id: 1,
      name: "Pancakes with Berries",
      description: "Fluffy pancakes topped with fresh berries and maple syrup",
      price: 12.99,
      category: "breakfast",
      image: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=480&q=80"
    },
    {
      id: 2,
      name: "Classic Burger",
      description: "Juicy beef patty with lettuce, tomato, and special sauce",
      price: 16.99,
      category: "lunch",
      image: "https://images.unsplash.com/photo-1553979459-d2229ba7433b?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=480&q=80"
    },
    {
      id: 3,
      name: "Grilled Salmon",
      description: "Fresh salmon fillet grilled to perfection with herbs",
      price: 22.99,
      category: "dinner",
      image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=480&q=80"
    },
    {
      id: 4,
      name: "Fresh Orange Juice",
      description: "Freshly squeezed orange juice, served chilled",
      price: 5.99,
      category: "drinks",
      image: "https://images.unsplash.com/photo-1613478223719-2ab802602423?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=480&q=80"
    },
    {
      id: 5,
      name: "Avocado Toast",
      description: "Sourdough toast topped with mashed avocado, cherry tomatoes, and microgreens",
      price: 10.99,
      category: "breakfast",
      image: "https://images.unsplash.com/photo-1541519227354-08fa5d50c44d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=480&q=80"
    },
    {
      id: 6,
      name: "Caesar Salad",
      description: "Crisp romaine lettuce with Caesar dressing, croutons, and parmesan",
      price: 14.99,
      category: "lunch",
      image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=480&q=80"
    },
    {
      id: 7,
      name: "Pasta Carbonara",
      description: "Classic pasta with creamy sauce, pancetta, and parmesan cheese",
      price: 18.99,
      category: "dinner",
      image: "https://images.unsplash.com/photo-1621996346565-e3dbc353d2e5?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=480&q=80"
    },
    {
      id: 8,
      name: "Iced Coffee",
      description: "Chilled coffee with milk and choice of sweetener",
      price: 4.99,
      category: "drinks",
      image: "https://images.unsplash.com/photo-1442512595331-e89e73853f31?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=480&q=80"
    }
  ];

  // Filter menu items based on category and search term
  const filteredItems = menuItems.filter(item => {
    const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          item.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Handle order now button click with animation
  const handleOrderNow = (item, e) => {
    // Get button position for animation
    const buttonRect = e.currentTarget.getBoundingClientRect();
    setAnimationPosition({
      x: buttonRect.left + buttonRect.width / 2,
      y: buttonRect.top + buttonRect.height / 2
    });
    
    // Show animation
    setShowAnimation(true);
    setRecentlyOrdered(item);
    
    // Check if item already exists in cart
    const existingItem = cartItems.find(cartItem => cartItem.id === item.id);
    
    if (existingItem) {
      // If exists, increase quantity
      setCartItems(cartItems.map(cartItem => 
        cartItem.id === item.id 
          ? { ...cartItem, quantity: cartItem.quantity + 1 } 
          : cartItem
      ));
    } else {
      // If new, add to cart with quantity 1
      setCartItems([...cartItems, { ...item, quantity: 1 }]);
    }
    
    // Hide animation after delay
    setTimeout(() => {
      setShowAnimation(false);
    }, 1000);
  };

  // Calculate total cart count
  const cartCount = cartItems.reduce((count, item) => count + item.quantity, 0);

  return (
    <>
      <Header cartCount={cartCount} />
      
      {/* Order Confirmation Toast */}
      {recentlyOrdered && (
        <div className="fixed top-4 right-4 bg-green-500 text-white px-4 py-2 rounded-lg shadow-lg z-50 animate-fade-in-down">
          <div className="flex items-center">
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
            </svg>
            Added {recentlyOrdered.name} to cart!
          </div>
        </div>
      )}
      
      {/* Flying Item Animation */}
      {showAnimation && (
        <div className="fixed z-50 pointer-events-none">
          <div 
            className="animate-fly-to-cart"
            style={{
              left: `${animationPosition.x}px`,
              top: `${animationPosition.y}px`,
            }}
          >
            <svg className="w-6 h-6 text-primary-accent" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
              <path d="M3 1a1 1 0 000 2h1.22l.305 1.222a.997.997 0 00.01.042l1.358 5.43A2 2 0 008.07 11h4.86a2 2 0 001.985-1.782l1.358-5.43a.995.995 0 00.01-.042L16.78 3H17a1 1 0 000-2H3z"></path>
              <path d="M13 16a2 2 0 11-4 0 2 2 0 014 0zM3 16a2 2 0 11-4 0 2 2 0 014 0z"></path>
            </svg>
          </div>
        </div>
      )}
      
      {/* Menu Header Section */}
      <div className="bg-primary-dark text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Menu</h1>
          <p className="text-xl max-w-2xl mx-auto">Discover our delicious selection of dishes made with the freshest ingredients</p>
        </div>
      </div>
      
      {/* Search and Categories Section */}
      <div className="bg-white py-8">
        <div className="container mx-auto px-4">
          {/* Search Bar */}
          <div className="max-w-md mx-auto mb-8">
            <div className="relative">
              <input
                type="text"
                placeholder="Search for dishes..."
                className="w-full py-3 px-6 pr-12 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary-accent"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <svg className="w-5 h-5 absolute right-4 top-3.5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
              </svg>
            </div>
          </div>
          
          {/* Categories */}
          <div className="flex flex-wrap justify-center gap-4">
            <button
              className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${activeCategory === 'all' ? 'bg-primary-accent text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
              onClick={() => setActiveCategory('all')}
            >
              All Items
            </button>
            <button
              className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${activeCategory === 'breakfast' ? 'bg-primary-accent text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
              onClick={() => setActiveCategory('breakfast')}
            >
              Breakfast
            </button>
            <button
              className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${activeCategory === 'lunch' ? 'bg-primary-accent text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
              onClick={() => setActiveCategory('lunch')}
            >
              Lunch
            </button>
            <button
              className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${activeCategory === 'dinner' ? 'bg-primary-accent text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
              onClick={() => setActiveCategory('dinner')}
            >
              Dinner
            </button>
            <button
              className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${activeCategory === 'drinks' ? 'bg-primary-accent text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
              onClick={() => setActiveCategory('drinks')}
            >
              Drinks
            </button>
          </div>
        </div>
      </div>
      
      {/* Menu Items Grid */}
      <div className="container mx-auto px-4 py-12">
        {filteredItems.length === 0 ? (
          <div className="text-center py-12">
            <svg className="w-16 h-16 mx-auto text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
            </svg>
            <h3 className="text-xl font-semibold text-gray-700">No items found</h3>
            <p className="text-gray-500 mt-2">Try a different search term or category</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredItems.map(item => (
              <div key={item.id} className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="relative group">
                  <img 
                    src={item.image} 
                    alt={item.name}
                    className="w-full h-56 object-cover transition-all duration-300 group-hover:grayscale group-hover:brightness-75" 
                  />
                  <div className="absolute top-4 right-4">
                    <span className="bg-primary-accent text-white text-xs font-semibold px-3 py-1 rounded-full uppercase">
                      {item.category}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="text-xl font-semibold text-gray-800">{item.name}</h3>
                    <span className="text-primary-accent font-bold">${item.price.toFixed(2)}</span>
                  </div>
                  <p className="text-gray-600 mb-6">{item.description}</p>
                  <button 
                    onClick={(e) => handleOrderNow(item, e)}
                    className="w-full bg-primary-accent hover:bg-[#c0392b] text-white font-semibold py-3 rounded-lg transition-colors duration-300 transform hover:scale-105 active:scale-95"
                  >
                    Order Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      
      {/* View Cart Button (floating) */}
      {cartCount > 0 && (
        <div className="fixed bottom-6 right-6 z-50 animate-bounce">
          <Link 
            to="/cartView" 
            state={{ cartItems }}
            className="bg-primary-accent hover:bg-[#c0392b] text-white font-semibold py-3 px-6 rounded-full shadow-lg transition-colors duration-300 flex items-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path>
            </svg>
            View Cart ({cartCount})
          </Link>
        </div>
      )}
      
      <Footer />
      
      {/* Add CSS animations */}
      <style>{`
        @keyframes fly-to-cart {
          0% {
            transform: translate(0, 0) scale(1);
            opacity: 1;
          }
          50% {
            opacity: 0.8;
          }
          80% {
            opacity: 0.5;
          }
          100% {
            transform: translate(calc(100vw - 100px), -100px) scale(0.2);
            opacity: 0;
          }
        }
        
        @keyframes fade-in-down {
          0% {
            opacity: 0;
            transform: translateY(-20px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes bounce {
          0%, 20%, 50%, 80%, 100% {
            transform: translateY(0);
          }
          40% {
            transform: translateY(-10px);
          }
          60% {
            transform: translateY(-5px);
          }
        }
        
        .animate-fly-to-cart {
          animation: fly-to-cart 1s forwards;
        }
        
        .animate-fade-in-down {
          animation: fade-in-down 0.5s forwards;
        }
        
        .animate-bounce {
          animation: bounce 2s infinite;
        }
      `}</style>
    </>
  );
}

export default Menu;