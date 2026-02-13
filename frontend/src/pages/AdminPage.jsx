import { useState } from 'react'
import axios from 'axios'

const AdminPage = ({ user }) => {
  const [productData, setProductData] = useState({
    name: '',
    price: '',
    description: '',
    image: '',
    category: '',
    stock: ''
  })
  const [success, setSuccess] = useState('')
  const [error, setError] = useState('')

  if (!user || !user.isAdmin) {
    return (
      <div style={styles.container}>
        <p style={styles.errorMsg}>You are not authorized to access this page</p>
      </div>
    )
  }

  const handleChange = (e) => {
    setProductData({
      ...productData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSuccess('')
    setError('')
    
    try {
      await axios.post('/api/products', productData)
      setSuccess('Product added successfully!')
      setProductData({
        name: '',
        price: '',
        description: '',
        image: '',
        category: '',
        stock: ''
      })
    } catch (err) {
      setError('Failed to add product')
    }
  }

  return (
    <div style={styles.container}>
      <h2>Admin Panel - Add Product</h2>
      
      <div style={styles.card}>
        {error && <div style={styles.errorMsg}>{error}</div>}
        {success && <div style={styles.successMsg}>{success}</div>}
        
        <form onSubmit={handleSubmit}>
          <div style={styles.formGroup}>
            <label>Product Name</label>
            <input
              type="text"
              name="name"
              value={productData.name}
              onChange={handleChange}
              style={styles.input}
              required
            />
          </div>
          
          <div style={styles.formGroup}>
            <label>Price</label>
            <input
              type="number"
              name="price"
              step="0.01"
              value={productData.price}
              onChange={handleChange}
              style={styles.input}
              required
            />
          </div>
          
          <div style={styles.formGroup}>
            <label>Description</label>
            <textarea
              name="description"
              value={productData.description}
              onChange={handleChange}
              style={styles.textarea}
              rows="4"
              required
            />
          </div>
          
          <div style={styles.formGroup}>
            <label>Image URL</label>
            <input
              type="text"
              name="image"
              value={productData.image}
              onChange={handleChange}
              style={styles.input}
              placeholder="https://example.com/image.jpg"
              required
            />
          </div>
          
          <div style={styles.formGroup}>
            <label>Category</label>
            <input
              type="text"
              name="category"
              value={productData.category}
              onChange={handleChange}
              style={styles.input}
              placeholder="e.g., Electronics, Clothing"
              required
            />
          </div>
          
          <div style={styles.formGroup}>
            <label>Stock</label>
            <input
              type="number"
              name="stock"
              value={productData.stock}
              onChange={handleChange}
              style={styles.input}
              required
            />
          </div>
          
          <button type="submit" style={styles.button}>
            Add Product
          </button>
        </form>
      </div>
    </div>
  )
}

const styles = {
  container: {
    padding: '20px',
    maxWidth: '800px',
    margin: '0 auto'
  },
  card: {
    backgroundColor: 'white',
    padding: '30px',
    borderRadius: '8px',
    marginTop: '20px',
    border: '1px solid #ddd'
  },
  errorMsg: {
    backgroundColor: '#f8d7da',
    color: '#721c24',
    padding: '12px',
    borderRadius: '4px',
    marginBottom: '20px'
  },
  successMsg: {
    backgroundColor: '#d4edda',
    color: '#155724',
    padding: '12px',
    borderRadius: '4px',
    marginBottom: '20px'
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
  textarea: {
    width: '100%',
    padding: '12px',
    border: '1px solid #ddd',
    borderRadius: '4px',
    fontSize: '16px',
    fontFamily: 'inherit',
    boxSizing: 'border-box'
  },
  button: {
    width: '100%',
    backgroundColor: '#007bff',
    color: 'white',
    border: 'none',
    padding: '15px',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '16px',
    fontWeight: 'bold'
  }
}

export default AdminPage