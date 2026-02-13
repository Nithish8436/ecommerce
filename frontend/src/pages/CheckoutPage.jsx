import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

const CheckoutPage = ({ cartItems, getTotal, clearCart, user }) => {
  const navigate = useNavigate()
  const [shippingAddress, setShippingAddress] = useState({
    address: '',
    city: '',
    postalCode: '',
    country: ''
  })
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    setShippingAddress({
      ...shippingAddress,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    
    try {
      const orderItems = cartItems.map(item => ({
        name: item.name,
        quantity: item.quantity,
        price: item.price,
        product: item._id
      }))
      
      await axios.post('/api/orders', {
        userId: user._id,
        orderItems,
        shippingAddress,
        totalPrice: getTotal()
      })
      
      clearCart()
      alert('Order placed successfully!')
      navigate('/')
    } catch (error) {
      alert('Failed to place order')
      setLoading(false)
    }
  }

  if (cartItems.length === 0) {
    return (
      <div style={styles.container}>
        <p>Your cart is empty</p>
      </div>
    )
  }

  return (
    <div style={styles.container}>
      <h2>Checkout</h2>
      
      <div style={styles.content}>
        <div style={styles.formSection}>
          <h3>Shipping Address</h3>
          
          <form onSubmit={handleSubmit}>
            <div style={styles.formGroup}>
              <label>Address</label>
              <input
                type="text"
                name="address"
                value={shippingAddress.address}
                onChange={handleChange}
                style={styles.input}
                required
              />
            </div>
            
            <div style={styles.formGroup}>
              <label>City</label>
              <input
                type="text"
                name="city"
                value={shippingAddress.city}
                onChange={handleChange}
                style={styles.input}
                required
              />
            </div>
            
            <div style={styles.formGroup}>
              <label>Postal Code</label>
              <input
                type="text"
                name="postalCode"
                value={shippingAddress.postalCode}
                onChange={handleChange}
                style={styles.input}
                required
              />
            </div>
            
            <div style={styles.formGroup}>
              <label>Country</label>
              <input
                type="text"
                name="country"
                value={shippingAddress.country}
                onChange={handleChange}
                style={styles.input}
                required
              />
            </div>
            
            <button type="submit" style={styles.button} disabled={loading}>
              {loading ? 'Placing Order...' : 'Place Order'}
            </button>
          </form>
        </div>
        
        <div style={styles.summary}>
          <h3>Order Summary</h3>
          
          <div style={styles.items}>
            {cartItems.map(item => (
              <div key={item._id} style={styles.summaryItem}>
                <span>{item.name} x {item.quantity}</span>
                <span>${(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>
          
          <div style={styles.total}>
            <span>Total:</span>
            <span>${getTotal().toFixed(2)}</span>
          </div>
        </div>
      </div>
    </div>
  )
}

const styles = {
  container: {
    padding: '20px',
    maxWidth: '1200px',
    margin: '0 auto'
  },
  content: {
    display: 'grid',
    gridTemplateColumns: '2fr 1fr',
    gap: '30px',
    marginTop: '20px'
  },
  formSection: {
    backgroundColor: 'white',
    padding: '30px',
    borderRadius: '8px',
    border: '1px solid #ddd'
  },
  formGroup: {
    marginBottom: '20px'
  },
  input: {
    width: '100%',
    padding: '12px',
    border: '1px solid #ddd',
    borderRadius: '4px',
    fontSize: '16px',
    boxSizing: 'border-box'
  },
  button: {
    width: '100%',
    backgroundColor: '#28a745',
    color: 'white',
    border: 'none',
    padding: '15px',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '16px',
    fontWeight: 'bold'
  },
  summary: {
    backgroundColor: 'white',
    padding: '30px',
    borderRadius: '8px',
    border: '1px solid #ddd',
    height: 'fit-content'
  },
  items: {
    marginTop: '20px'
  },
  summaryItem: {
    display: 'flex',
    justifyContent: 'space-between',
    marginBottom: '15px',
    fontSize: '16px'
  },
  total: {
    display: 'flex',
    justifyContent: 'space-between',
    marginTop: '20px',
    paddingTop: '20px',
    borderTop: '2px solid #ddd',
    fontSize: '20px',
    fontWeight: 'bold'
  }
}

export default CheckoutPage