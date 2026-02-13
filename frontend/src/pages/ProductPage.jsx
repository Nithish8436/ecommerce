import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import axios from 'axios'

const ProductPage = ({ addToCart }) => {
  const { id } = useParams()
  const navigate = useNavigate()
  
  const [product, setProduct] = useState(null)
  const [quantity, setQuantity] = useState(1)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const { data } = await axios.get(`/api/products/${id}`)
        setProduct(data)
        setLoading(false)
      } catch (error) {
        console.log(error)
        setLoading(false)
      }
    }
    fetchProduct()
  }, [id])

  const handleAddToCart = () => {
    addToCart(product, quantity)
    alert('Product added to cart!')
  }

  if (loading) return <div style={styles.container}><p>Loading...</p></div>
  if (!product) return <div style={styles.container}><p>Product not found</p></div>

  return (
    <div style={styles.container}>
      <button onClick={() => navigate(-1)} style={styles.backBtn}>
        ← Back
      </button>
      
      <div style={styles.productDetails}>
        <img src={product.image} alt={product.name} style={styles.image} />
        
        <div style={styles.info}>
          <h1>{product.name}</h1>
          <p style={styles.price}>${product.price}</p>
          <p style={styles.category}>Category: {product.category}</p>
          
          <div style={styles.description}>
            <h3>Description</h3>
            <p>{product.description}</p>
          </div>
          
          <p style={styles.stock}>
            {product.stock > 0 ? (
              <span style={styles.inStock}>In Stock ({product.stock} available)</span>
            ) : (
              <span style={styles.outStock}>Out of Stock</span>
            )}
          </p>
          
          {product.stock > 0 && (
            <div style={styles.addSection}>
              <label>Quantity: </label>
              <input
                type="number"
                min="1"
                max={product.stock}
                value={quantity}
                onChange={(e) => setQuantity(Number(e.target.value))}
                style={styles.input}
              />
              
              <button onClick={handleAddToCart} style={styles.addBtn}>
                Add to Cart
              </button>
            </div>
          )}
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
  backBtn: {
    backgroundColor: '#6c757d',
    color: 'white',
    border: 'none',
    padding: '10px 20px',
    borderRadius: '4px',
    cursor: 'pointer',
    marginBottom: '20px'
  },
  productDetails: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '40px',
    backgroundColor: 'white',
    padding: '30px',
    borderRadius: '8px'
  },
  image: {
    width: '100%',
    borderRadius: '8px'
  },
  info: {
    display: 'flex',
    flexDirection: 'column',
    gap: '15px'
  },
  price: {
    fontSize: '28px',
    color: '#28a745',
    fontWeight: 'bold'
  },
  category: {
    color: '#666',
    fontSize: '16px'
  },
  description: {
    marginTop: '20px'
  },
  stock: {
    marginTop: '10px'
  },
  inStock: {
    color: '#28a745',
    fontWeight: 'bold'
  },
  outStock: {
    color: '#dc3545',
    fontWeight: 'bold'
  },
  addSection: {
    marginTop: '20px',
    display: 'flex',
    flexDirection: 'column',
    gap: '10px'
  },
  input: {
    width: '80px',
    padding: '8px',
    border: '1px solid #ddd',
    borderRadius: '4px',
    fontSize: '16px'
  },
  addBtn: {
    backgroundColor: '#007bff',
    color: 'white',
    border: 'none',
    padding: '12px 24px',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '16px',
    fontWeight: 'bold'
  }
}

export default ProductPage