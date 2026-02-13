import { Link } from 'react-router-dom'

const Header = ({ user, logout, cartItems }) => {
  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0)

  return (
    <header style={styles.header}>
      <Link to="/" style={styles.logo}>
        <h1>E-Shop</h1>
      </Link>
      
      <nav style={styles.nav}>
        <Link to="/" style={styles.link}>Products</Link>
        
        <Link to="/cart" style={styles.link}>
          Cart ({cartCount})
        </Link>
        
        {user ? (
          <>
            <span style={styles.link}>Hi, {user.name}</span>
            {user.isAdmin && <Link to="/admin" style={styles.link}>Admin</Link>}
            <button onClick={logout} style={styles.button}>Logout</button>
          </>
        ) : (
          <Link to="/login" style={styles.link}>Login</Link>
        )}
      </nav>
    </header>
  )
}

const styles = {
  header: {
    backgroundColor: '#333',
    color: 'white',
    padding: '1rem 2rem',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  logo: {
    color: 'white',
    textDecoration: 'none'
  },
  nav: {
    display: 'flex',
    gap: '20px',
    alignItems: 'center'
  },
  link: {
    color: 'white',
    textDecoration: 'none'
  },
  button: {
    backgroundColor: '#dc3545',
    color: 'white',
    border: 'none',
    padding: '8px 16px',
    borderRadius: '4px',
    cursor: 'pointer'
  }
}

export default Header