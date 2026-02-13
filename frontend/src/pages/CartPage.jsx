import { Link, useNavigate } from 'react-router-dom'

const CartPage = ({ cartItems, removeFromCart, updateQuantity, getTotal, user }) => {
  const navigate = useNavigate()

  const handleCheckout = () => {
    if (!user) {
      navigate('/login')
    } else {
      navigate('/checkout')
    }
  }

  if (cartItems.length === 0) {
    return (
      <div style={styles.container}>
        <h2>Shopping Cart</h2>
        <p style={styles.empty}>Your cart is empty</p>
        <Link to="/" style={styles.continueLink}>Continue Shopping</Link>
      </div>
    )
  }

  return (
    <div style={styles.container}>
      <h2>Shopping Cart</h2>
      
      <div style={styles.content}>
        <div style={styles.items}>
          {cartItems.map(item => (
            <div key={item._id} style={styles.item}>
              <img src={item.image} alt={item.name} style={styles.image} />
              
              <div style={styles.details}>
                <h3>{item.name}</h3>
                <p style={styles.price}>${item.price}</p>
              </div>
              
              <div style={styles.quantitySection}>
                <label>Qty: </label>
                <input
                  type="number"
                  min="1"
                  max={item.stock}
                  value={item.quantity}
                  onChange={(e) => updateQuantity(item._id, Number(e.target.value))}
                  style={styles.input}
                />
              </div>
              
              <div style={styles.total}>
                ${(item.price * item.quantity).toFixed(2)}
              </div>
              
              <button 
                onClick={() => removeFromCart(item._id)} 
                style={styles.removeBtn}
              >
                Remove
              </button>
            </div>
          ))}
        </div>
        
        <div style={styles.summary}>
          <h3>Order Summary</h3>
          
          <div style={styles.summaryRow}>
            <span>Subtotal ({cartItems.reduce((acc, item) => acc + item.quantity, 0)} items):</span>
            <span>${getTotal().toFixed(2)}</span>
          </div>
          
          <div style={styles.summaryTotal}>
            <span>Total:</span>
            <span>${getTotal().toFixed(2)}</span>
          </div>
          
          <button onClick={handleCheckout} style={styles.checkoutBtn}>
            Proceed to Checkout
          </button>
          
          <Link to="/" style={styles.continueLink}>Continue Shopping</Link>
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
  empty: {
    textAlign: 'center',
    padding: '40px',
    fontSize: '18px',
    color: '#666'
  },
  content: {
    display: 'grid',
    gridTemplateColumns: '2fr 1fr',
    gap: '30px',
    marginTop: '20px'
  },
  items: {
    display: 'flex',
    flexDirection: 'column',
    gap: '15px'
  },
  item: {
    display: 'flex',
    alignItems: 'center',
    gap: '20px',
    padding: '20px',
    backgroundColor: 'white',
    borderRadius: '8px',
    border: '1px solid #ddd'
  },
  image: {
    width: '100px',
    height: '100px',
    objectFit: 'cover',
    borderRadius: '4px'
  },
  details: {
    flex: 1
  },
  price: {
    color: '#28a745',
    fontWeight: 'bold',
    fontSize: '18px',
    margin: '5px 0'
  },
  quantitySection: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px'
  },
  input: {
    width: '60px',
    padding: '8px',
    border: '1px solid #ddd',
    borderRadius: '4px'
  },
  total: {
    fontSize: '18px',
    fontWeight: 'bold',
    minWidth: '100px',
    textAlign: 'right'
  },
  removeBtn: {
    backgroundColor: '#dc3545',
    color: 'white',
    border: 'none',
    padding: '8px 16px',
    borderRadius: '4px',
    cursor: 'pointer'
  },
  summary: {
    backgroundColor: 'white',
    padding: '20px',
    borderRadius: '8px',
    height: 'fit-content',
    border: '1px solid #ddd'
  },
  summaryRow: {
    display: 'flex',
    justifyContent: 'space-between',
    margin: '15px 0',
    fontSize: '16px'
  },
  summaryTotal: {
    display: 'flex',
    justifyContent: 'space-between',
    margin: '20px 0',
    paddingTop: '15px',
    borderTop: '2px solid #ddd',
    fontSize: '20px',
    fontWeight: 'bold'
  },
  checkoutBtn: {
    width: '100%',
    backgroundColor: '#28a745',
    color: 'white',
    border: 'none',
    padding: '15px',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '16px',
    fontWeight: 'bold',
    marginBottom: '15px'
  },
  continueLink: {
    display: 'block',
    textAlign: 'center',
    color: '#007bff',
    textDecoration: 'none',
    marginTop: '10px'
  }
}

export default CartPage