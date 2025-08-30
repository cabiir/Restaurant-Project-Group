import Header from "../Components/Header";
import Footer from "../Components/Footer";
import { useState } from "react";
import { useLocation } from "react-router-dom";

function CartView() {
  const location = useLocation();
  // Get cart items from navigation state or use sample data as fallback
  const [cartItems, setCartItems] = useState(location.state?.cartItems || []);
  
  // Function to remove item from cart
  const removeFromCart = (id) => {
    setCartItems(cartItems.filter(item => item.id !== id));
  };

  // Function to update quantity
  const updateQuantity = (id, newQuantity) => {
    if (newQuantity < 1) {
      removeFromCart(id);
      return;
    }
    
    setCartItems(cartItems.map(item => 
      item.id === id ? { ...item, quantity: newQuantity } : item
    ));
  };

  // Calculate total price
  const totalPrice = cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);

  return (
    <>
      <Header cartCount={cartItems.reduce((count, item) => count + item.quantity, 0)} />
      
      {/* Cart Header */}
      <div className="bg-primary-dark text-white py-12">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Your Cart</h1>
          <p className="text-xl">Review your order before checkout</p>
        </div>
      </div>
      
      {/* Cart Content */}
      <div className="container mx-auto px-4 py-12">
        {cartItems.length === 0 ? (
          // Empty Cart State
          <div className="text-center py-16">
            <div className="w-24 h-24 mx-auto mb-6 bg-gray-100 rounded-full flex items-center justify-center">
              <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path>
              </svg>
            </div>
            <h2 className="text-2xl font-semibold text-gray-700 mb-4">Your cart is empty</h2>
            <p className="text-gray-500 mb-8">Looks like you haven't added any items to your cart yet.</p>
            <a href="/menu" className="bg-primary-accent hover:bg-[#c0392b] text-white font-semibold py-3 px-8 rounded-lg transition-colors duration-300">
              Browse Menu
            </a>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-xl shadow-md p-6">
                <h2 className="text-2xl font-semibold text-gray-800 mb-6">
                  Your Ordered Items ({cartItems.reduce((count, item) => count + item.quantity, 0)})
                </h2>
                
                <div className="divide-y divide-gray-100">
                  {cartItems.map(item => (
                    <div key={item.id} className="py-6 flex flex-col md:flex-row gap-4">
                      <div className="flex-shrink-0">
                        <img 
                          src={item.image} 
                          alt={item.name}
                          className="w-24 h-24 md:w-32 md:h-32 object-cover rounded-lg" 
                        />
                      </div>
                      
                      <div className="flex-grow">
                        <div className="flex justify-between items-start">
                          <h3 className="text-lg font-semibold text-gray-800">{item.name}</h3>
                          <button 
                            onClick={() => removeFromCart(item.id)}
                            className="text-gray-400 hover:text-red-500 transition-colors duration-300"
                            aria-label={`Remove ${item.name} from cart`}
                          >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
                            </svg>
                          </button>
                        </div>
                        
                        <p className="text-gray-600 mt-1 mb-4">{item.description}</p>
                        
                        <div className="flex justify-between items-center">
                          <div className="flex items-center border border-gray-300 rounded-lg">
                            <button 
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              className="px-3 py-1 text-gray-600 hover:text-primary-accent transition-colors duration-300"
                              aria-label="Decrease quantity"
                            >
                              -
                            </button>
                            <span className="px-3 py-1 border-l border-r border-gray-300 min-w-[2rem] text-center">
                              {item.quantity}
                            </span>
                            <button 
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              className="px-3 py-1 text-gray-600 hover:text-primary-accent transition-colors duration-300"
                              aria-label="Increase quantity"
                            >
                              +
                            </button>
                          </div>
                          
                          <div className="text-right">
                            <p className="text-gray-500 text-sm">${item.price.toFixed(2)} each</p>
                            <p className="text-lg font-semibold text-primary-accent">
                              ${(item.price * item.quantity).toFixed(2)}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            
            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-xl shadow-md p-6 sticky top-24">
                <h2 className="text-2xl font-semibold text-gray-800 mb-6">Order Summary</h2>
                
                <div className="space-y-3 mb-6">
                  {cartItems.map(item => (
                    <div key={item.id} className="flex justify-between text-gray-600">
                      <span className="text-sm">{item.name} × {item.quantity}</span>
                      <span className="text-sm">${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                </div>
                
                <div className="border-t border-gray-200 pt-4 mb-6">
                  <div className="flex justify-between text-lg font-semibold text-gray-800">
                    <span>Total</span>
                    <span>${totalPrice.toFixed(2)}</span>
                  </div>
                  <p className="text-gray-500 text-sm mt-1">Inclusive of all taxes</p>
                </div>
                
                <button className="w-full bg-primary-accent hover:bg-[#c0392b] text-white font-semibold py-3 rounded-lg transition-colors duration-300 mb-4">
                  Proceed to Checkout
                </button>
                
                <a 
                  href="/menu" 
                  className="block text-center text-primary-accent hover:text-[#c0392b] font-medium transition-colors duration-300"
                >
                  Continue Shopping
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
      
      <Footer />
    </>
  );
}

export default CartView;