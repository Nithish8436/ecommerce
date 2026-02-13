import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'

const HomePage = () => {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data } = await axios.get('/api/products')
        setProducts(data)
        setLoading(false)
      } catch (error) {
        console.log(error)
        setLoading(false)
      }
    }
    fetchProducts()
  }, [])

  if (loading) {
    return <div style={styles.container}><p>Loading...</p></div>
  }

  return (
    <div style={styles.container}>
      <h2>Latest Products</h2>
      
      <div style={styles.grid}>
        {products.map(product => (
          <div key={product._id} style={styles.card}>
            <Link to={`/product/${product._id}`}>
              <img 
                src={product.image} 
                alt={product.name} 
                style={styles.image} 
              />
            </Link>
            
            <h3>{product.name}</h3>
            <p style={styles.price}>${product.price}</p>
            <p style={styles.category}>{product.category}</p>
          </div>
        ))}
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
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
    gap: '20px',
    marginTop: '20px'
  },
  card: {
    border: '1px solid #ddd',
    padding: '15px',
    borderRadius: '8px',
    backgroundColor: 'white'
  },
  image: {
    width: '100%',
    height: '200px',
    objectFit: 'cover',
    borderRadius: '4px'
  },
  price: {
    fontSize: '20px',
    color: '#28a745',
    fontWeight: 'bold',
    margin: '10px 0'
  },
  category: {
    color: '#666',
    fontSize: '14px'
  }
}

export default HomePage