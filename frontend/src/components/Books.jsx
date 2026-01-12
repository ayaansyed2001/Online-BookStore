import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import api from '../services/api'

// Books page - shows all books with filters
function Books() {
  // State to store books list
  const [books, setBooks] = useState([])
  const [loading, setLoading] = useState(true)
  
  // State for filters
  const [category, setCategory] = useState('')
  const [minPrice, setMinPrice] = useState('')
  const [maxPrice, setMaxPrice] = useState('')

  // Fetch books when component loads or filters change
  useEffect(() => {
    fetchBooks()
  }, [category, minPrice, maxPrice])

  // Function to get books from API
  const fetchBooks = async () => {
    try {
      setLoading(true)
      // Build URL with filters
      let url = '/books/?'
      if (category) url += `category=${category}&`
      if (minPrice) url += `min=${minPrice}&`
      if (maxPrice) url += `max=${maxPrice}&`
      
      const response = await api.get(url)
      setBooks(response.data)
    } catch (error) {
      console.error('Error:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container">
      <h1 className="page-title">Browse Books</h1>

      {/* Filter section */}
      <div className="filter-box">
        <h2>Filters</h2>
        <div className="filters">
          <div>
            <label>Category</label>
            <select 
              value={category} 
              onChange={(e) => setCategory(e.target.value)}
              className="input"
            >
              <option value="">All</option>
              <option value="fiction">Fiction</option>
              <option value="non-fiction">Non-Fiction</option>
              <option value="academic">Academic</option>
            </select>
          </div>
          
          <div>
            <label>Min Price</label>
            <input
              type="number"
              value={minPrice}
              onChange={(e) => setMinPrice(e.target.value)}
              placeholder="0"
              className="input"
            />
          </div>
          
          <div>
            <label>Max Price</label>
            <input
              type="number"
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
              placeholder="1000"
              className="input"
            />
          </div>
        </div>
      </div>

      {/* Books list */}
      {loading ? (
        <div className="loading">Loading books...</div>
      ) : books.length === 0 ? (
        <div className="loading">No books found</div>
      ) : (
        <div className="books-grid">
          {books.map((book) => (
            <Link key={book.id} to={`/books/${book.id}`} className="book-card">
              {book.image ? (
                <img src={book.image} alt={book.title} className="book-image" />
              ) : (
                <div className="book-placeholder">📖</div>
              )}
              <div className="book-info">
                <h3>{book.title}</h3>
                <p className="book-author">by {book.author}</p>
                <span className="book-category">{book.category}</span>
                <p className="book-price">${book.price}</p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}

export default Books

