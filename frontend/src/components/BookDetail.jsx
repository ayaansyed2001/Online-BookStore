import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import api from '../services/api'
import { useAuth } from '../context/AuthContext'

function BookDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { isAuthenticated } = useAuth()

  const [book, setBook] = useState(null)
  const [loading, setLoading] = useState(true)
  const [quantity, setQuantity] = useState(1)
  const [message, setMessage] = useState('')
  const [adding, setAdding] = useState(false)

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

  const handleAddToCart = async () => {
    if (!isAuthenticated) {
      navigate('/login')
      return
    }

    try {
      setAdding(true)
      await api.post('/cart/add/', {
        book_id: id,
        quantity: quantity
      })
      setMessage('Added to cart')
      setTimeout(() => setMessage(''), 3000)
    } catch (error) {
      setMessage('Failed to add to cart')
      setTimeout(() => setMessage(''), 3000)
    } finally {
      setAdding(false)
    }
  }

  if (loading) {
    return (
      <main className="container">
        <div className="book-detail skeleton-detail">
          <div className="skeleton image tall" />
          <div className="book-detail-info">
            <div className="skeleton line wide" />
            <div className="skeleton line" />
            <div className="skeleton line short" />
          </div>
        </div>
      </main>
    )
  }

  if (!book) {
    return <div className="error">Book not found</div>
  }

  return (
    <main className="container">
      <Link to="/books" className="back-link">Back to books</Link>

      <motion.section
        className="book-detail"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
      >
        <motion.div
          className="book-detail-image"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.08, duration: 0.45 }}
        >
          {book.image ? (
            <img loading="lazy" src={book.image} alt={book.title} />
          ) : (
            <div className="book-placeholder-large" aria-hidden="true">BOOK</div>
          )}
        </motion.div>

        <div className="book-detail-info">
          <span className="product-badge inline">Reader favorite</span>
          <h1>{book.title}</h1>
          <p className="book-author-large">by {book.author}</p>
          <div className="rating-row large" aria-label="4.7 out of 5 stars">
            <span aria-hidden="true">&#9733;&#9733;&#9733;&#9733;&#9733;</span>
            <strong>4.7</strong>
            <small>Verified reader rating</small>
          </div>
          <span className="book-category">{book.category}</span>
          <p className="book-price-large">₹{book.price}</p>

          <div className="delivery-strip">
            <strong>Free delivery</strong>
            <span>Available on eligible orders</span>
          </div>

          <div className="book-description">
            <h2>Description</h2>
            <p>{book.description}</p>
          </div>

          <p className="book-isbn">ISBN: {book.isbn}</p>

          {message && (
            <div className={message.includes('Added') ? 'success-message' : 'error-message'} role="status">
              {message}
            </div>
          )}

          <div className="add-to-cart-section">
            <label htmlFor="quantity">Quantity</label>
            <div className="quantity-stepper">
              <motion.button
                type="button"
                onClick={() => setQuantity((value) => Math.max(1, value - 1))}
                disabled={quantity <= 1}
                aria-label="Decrease quantity"
                whileTap={{ scale: 0.9 }}
              >
                -
              </motion.button>
              <input
                id="quantity"
                type="number"
                min="1"
                value={quantity}
                onChange={(event) => setQuantity(Number(event.target.value) || 1)}
                className="quantity-input"
              />
              <motion.button
                type="button"
                onClick={() => setQuantity((value) => value + 1)}
                aria-label="Increase quantity"
                whileTap={{ scale: 0.9 }}
              >
                +
              </motion.button>
            </div>
            <motion.button
              onClick={handleAddToCart}
              className="btn-primary buy-button"
              disabled={adding}
              whileTap={{ scale: 0.96 }}
            >
              {adding ? 'Adding...' : 'Add to Cart'}
            </motion.button>
          </div>
        </div>
      </motion.section>
    </main>
  )
}

export default BookDetail
