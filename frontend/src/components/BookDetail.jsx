import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import api from '../services/api'
import { useAuth } from '../context/AuthContext'

// Book detail page - shows single book information
function BookDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { isAuthenticated } = useAuth()
  
  const [book, setBook] = useState(null)
  const [loading, setLoading] = useState(true)
  const [quantity, setQuantity] = useState(1)
  const [message, setMessage] = useState('')

  // Fetch book details
  useEffect(() => {
    fetchBook()
  }, [id])

  const fetchBook = async () => {
    try {
      const response = await api.get(`/books/${id}/`)
      setBook(response.data)
    } catch (error) {
      console.error('Error:', error)
    } finally {
      setLoading(false)
    }
  }

  // Add book to cart
  const handleAddToCart = async () => {
    if (!isAuthenticated) {
      navigate('/login')
      return
    }

    try {
      await api.post('/cart/add/', {
        book_id: id,
        quantity: quantity
      })
      setMessage('Added to cart!')
      setTimeout(() => setMessage(''), 3000)
    } catch (error) {
      setMessage('Failed to add to cart')
      setTimeout(() => setMessage(''), 3000)
    }
  }

  if (loading) {
    return <div className="loading">Loading...</div>
  }

  if (!book) {
    return <div className="error">Book not found</div>
  }

  return (
    <div className="container">
      <div className="book-detail">
        <div className="book-detail-image">
          {book.image ? (
            <img src={book.image} alt={book.title} />
          ) : (
            <div className="book-placeholder-large">📖</div>
          )}
        </div>
        
        <div className="book-detail-info">
          <h1>{book.title}</h1>
          <p className="book-author-large">by {book.author}</p>
          <span className="book-category">{book.category}</span>
          <p className="book-price-large">${book.price}</p>
          
          <div className="book-description">
            <h2>Description</h2>
            <p>{book.description}</p>
          </div>
          
          <p className="book-isbn">ISBN: {book.isbn}</p>
          
          {message && (
            <div className={message.includes('Added') ? 'success-message' : 'error-message'}>
              {message}
            </div>
          )}
          
          <div className="add-to-cart-section">
            <label>Quantity: </label>
            <input
              type="number"
              min="1"
              value={quantity}
              onChange={(e) => setQuantity(Number(e.target.value) || 1)}
              className="quantity-input"
            />
            <button onClick={handleAddToCart} className="btn-primary">
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default BookDetail

