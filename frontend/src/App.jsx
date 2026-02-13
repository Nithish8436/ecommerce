import { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import HomePage from './pages/HomePage'
import ProductPage from './pages/ProductPage'
import CartPage from './pages/CartPage'
import LoginPage from './pages/LoginPage'
import CheckoutPage from './pages/CheckoutPage'
import AdminPage from './pages/AdminPage'

function App() {
  const [cartItems, setCartItems] = useState([])
  const [user, setUser] = useState(null)

  // Load from localStorage on start
  useEffect(() => {
    const savedCart = localStorage.getItem('cart')
    const savedUser = localStorage.getItem('user')
    
    if (savedCart) setCartItems(JSON.parse(savedCart))
    if (savedUser) setUser(JSON.parse(savedUser))
  }, [])

  // Save cart to localStorage
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cartItems))
  }, [cartItems])

  // Cart functions
  const addToCart = (product, quantity) => {
    const exists = cartItems.find(item => item._id === product._id)
    
    if (exists) {
      setCartItems(
        cartItems.map(item =>
          item._id === product._id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        )
      )
    } else {
      setCartItems([...cartItems, { ...product, quantity }])
    }
  }

  const removeFromCart = (id) => {
    setCartItems(cartItems.filter(item => item._id !== id))
  }

  const updateQuantity = (id, quantity) => {
    if (quantity <= 0) {
      removeFromCart(id)
    } else {
      setCartItems(
        cartItems.map(item =>
          item._id === id ? { ...item, quantity } : item
        )
      )
    }
  }

  const clearCart = () => {
    setCartItems([])
    localStorage.removeItem('cart')
  }

  const getTotal = () => {
    return cartItems.reduce((total, item) => total + item.price * item.quantity, 0)
  }

  // User functions
  const login = (userData) => {
    setUser(userData)
    localStorage.setItem('user', JSON.stringify(userData))
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('user')
  }

  return (
    <Router>
      <Header user={user} logout={logout} cartItems={cartItems} />
      
      <Routes>
        <Route path="/" element={<HomePage />} />
        
        <Route 
          path="/product/:id" 
          element={<ProductPage addToCart={addToCart} />} 
        />
        
        <Route 
          path="/cart" 
          element={
            <CartPage 
              cartItems={cartItems}
              removeFromCart={removeFromCart}
              updateQuantity={updateQuantity}
              getTotal={getTotal}
              user={user}
            />
          } 
        />
        
        <Route 
          path="/login" 
          element={<LoginPage login={login} />} 
        />
        
        <Route 
          path="/checkout" 
          element={
            <CheckoutPage 
              cartItems={cartItems}
              getTotal={getTotal}
              clearCart={clearCart}
              user={user}
            />
          } 
        />
        
        <Route 
          path="/admin" 
          element={<AdminPage user={user} />} 
        />
      </Routes>
    </Router>
  )
}

export default App