import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import api from '../services/api'
import { useAuth } from '../context/AuthContext'

const getRating = (book) => {
  const seed = Number(book.id || 1)
  return Math.min(5, 4 + ((seed % 10) / 10))
}

const getBadge = (book) => {
  const price = Number(book.price)
  if (price < 250) return 'Deal'
  if ((book.id || 0) % 3 === 0) return 'Best Seller'
  if ((book.id || 0) % 2 === 0) return 'New'
  return 'Top Pick'
}

function Books() {
  const navigate = useNavigate()
  const { isAuthenticated } = useAuth()
  const [searchParams, setSearchParams] = useSearchParams()

  const [books, setBooks] = useState([])
  const [loading, setLoading] = useState(true)
  const [addingId, setAddingId] = useState(null)
  const [toast, setToast] = useState('')

  const [category, setCategory] = useState(searchParams.get('category') || '')
  const [minPrice, setMinPrice] = useState('')
  const [maxPrice, setMaxPrice] = useState('')
  const [rating, setRating] = useState('')
  const [search, setSearch] = useState(searchParams.get('search') || '')

  useEffect(() => {
    const nextCategory = searchParams.get('category') || ''
    const nextSearch = searchParams.get('search') || ''
    setCategory(nextCategory)
    setSearch(nextSearch)
  }, [searchParams])

  useEffect(() => {
    fetchBooks()
  }, [category, minPrice, maxPrice])

  const fetchBooks = async () => {
    try {
      setLoading(true)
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

  const filteredBooks = useMemo(() => {
    const term = search.trim().toLowerCase()
    return books.filter((book) => {
      const matchesSearch = !term || [book.title, book.author, book.isbn]
        .filter(Boolean)
        .some((value) => value.toLowerCase().includes(term))
      const matchesRating = !rating || getRating(book) >= Number(rating)
      return matchesSearch && matchesRating
    })
  }, [books, search, rating])

  const suggestions = useMemo(() => {
    const term = search.trim().toLowerCase()
    if (!term) return []
    return books
      .filter((book) => book.title.toLowerCase().includes(term) || book.author.toLowerCase().includes(term))
      .slice(0, 5)
  }, [books, search])

  const updateUrlFilters = (nextCategory, nextSearch = search) => {
    const params = {}
    if (nextCategory) params.category = nextCategory
    if (nextSearch.trim()) params.search = nextSearch.trim()
    setSearchParams(params)
  }

  const handleSearchSubmit = (event) => {
    event.preventDefault()
    updateUrlFilters(category, search)
  }

  const handleAddToCart = async (event, bookId) => {
    event.preventDefault()
    event.stopPropagation()

    if (!isAuthenticated) {
      navigate('/login')
      return
    }

    try {
      setAddingId(bookId)
      await api.post('/cart/add/', {
        book_id: bookId,
        quantity: 1
      })
      setToast('Added to cart')
      setTimeout(() => setToast(''), 2200)
    } catch (error) {
      setToast('Could not add to cart')
      setTimeout(() => setToast(''), 2200)
    } finally {
      setAddingId(null)
    }
  }

  return (
    <main className="market-page">
      <AnimatePresence>
        {toast && (
          <motion.div
            className="floating-toast"
            role="status"
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>

      <motion.section
        className="store-banner"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
      >
        <div>
          <p className="eyebrow">Premium bookstore</p>
          <h1>Find books worth staying up for.</h1>
          <p>Fresh picks, student essentials, and reader favorites in one fast shelf.</p>
        </div>
        <motion.div whileTap={{ scale: 0.96 }}>
          <Link to="/cart" className="banner-cta">View Cart</Link>
        </motion.div>
      </motion.section>

      <form className="mobile-book-search" onSubmit={handleSearchSubmit} role="search">
        <label className="sr-only" htmlFor="book-search">Search catalog</label>
        <span className="search-icon" aria-hidden="true">Search</span>
        <input
          id="book-search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search books, authors, ISBN"
          className="input"
        />
        <motion.button className="btn-primary" type="submit" whileTap={{ scale: 0.96 }}>
          Search
        </motion.button>
        <AnimatePresence>
          {suggestions.length > 0 && (
            <motion.div
              className="suggestions"
              role="listbox"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
            >
              {suggestions.map((book) => (
                <button
                  key={book.id}
                  type="button"
                  onClick={() => {
                    setSearch(book.title)
                    updateUrlFilters(category, book.title)
                  }}
                >
                  <span>{book.title}</span>
                  <small>{book.author}</small>
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </form>

      <div className="catalog-layout">
        <motion.aside
          className="filter-box"
          aria-label="Book filters"
          initial={{ opacity: 0, x: -14 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div className="filter-header">
            <h2>Filters</h2>
            <button
              type="button"
              onClick={() => {
                setCategory('')
                setMinPrice('')
                setMaxPrice('')
                setRating('')
                setSearch('')
                setSearchParams({})
              }}
            >
              Clear
            </button>
          </div>

          <div className="filter-group">
            <label>Category</label>
            <select
              value={category}
              onChange={(event) => {
                setCategory(event.target.value)
                updateUrlFilters(event.target.value)
              }}
              className="input"
            >
              <option value="">All books</option>
              <option value="fiction">Fiction</option>
              <option value="non-fiction">Non-Fiction</option>
              <option value="academic">Academic</option>
            </select>
          </div>

          <div className="filter-group split">
            <div>
              <label>Min price</label>
              <input
                type="number"
                value={minPrice}
                onChange={(event) => setMinPrice(event.target.value)}
                placeholder="0"
                className="input"
              />
            </div>
            <div>
              <label>Max price</label>
              <input
                type="number"
                value={maxPrice}
                onChange={(event) => setMaxPrice(event.target.value)}
                placeholder="1000"
                className="input"
              />
            </div>
          </div>

          <div className="filter-group">
            <label>Customer rating</label>
            <div className="rating-filters">
              {[4.5, 4, 3.5].map((value) => (
                <motion.button
                  key={value}
                  type="button"
                  className={rating === String(value) ? 'active' : ''}
                  onClick={() => setRating(rating === String(value) ? '' : String(value))}
                  whileTap={{ scale: 0.96 }}
                >
                  {value}+ stars
                </motion.button>
              ))}
            </div>
          </div>
        </motion.aside>

        <section className="catalog-results">
          <div className="results-header">
            <div>
              <p className="eyebrow">Results</p>
              <h2>{filteredBooks.length} books found</h2>
            </div>
            <span>Fast browsing, smooth checkout</span>
          </div>

          {loading ? (
            <div className="books-grid">
              {Array.from({ length: 8 }).map((_, index) => (
                <div className="book-card skeleton-card" key={index}>
                  <div className="skeleton image" />
                  <div className="book-info">
                    <div className="skeleton line wide" />
                    <div className="skeleton line" />
                    <div className="skeleton line short" />
                  </div>
                </div>
              ))}
            </div>
          ) : filteredBooks.length === 0 ? (
            <div className="empty-state">
              <h3>No books found</h3>
              <p>Try a different search, category, or price range.</p>
            </div>
          ) : (
            <div className="books-grid">
              {filteredBooks.map((book) => {
                const ratingValue = getRating(book).toFixed(1)
                return (
                  <motion.div
                    key={book.id}
                    layout
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35 }}
                    whileHover={{ y: -8 }}
                  >
                    <Link to={`/books/${book.id}`} className="book-card">
                      <div className="book-media">
                        <span className="product-badge">{getBadge(book)}</span>
                        {book.image ? (
                          <img loading="lazy" src={book.image} alt={book.title} className="book-image" />
                        ) : (
                          <div className="book-placeholder" aria-hidden="true">BOOK</div>
                        )}
                      </div>
                      <div className="book-info">
                        <span className="book-category">{book.category}</span>
                        <h3>{book.title}</h3>
                        <p className="book-author">by {book.author}</p>
                        <div className="rating-row" aria-label={`${ratingValue} out of 5 stars`}>
                          <span aria-hidden="true">&#9733;&#9733;&#9733;&#9733;&#9733;</span>
                          <strong>{ratingValue}</strong>
                        </div>
                        <p className="book-price">₹{book.price}</p>
                        <motion.button
                          className={`add-cart-btn ${addingId === book.id ? 'is-adding' : ''}`}
                          onClick={(event) => handleAddToCart(event, book.id)}
                          disabled={addingId === book.id}
                          whileTap={{ scale: 0.96 }}
                        >
                          {addingId === book.id ? 'Adding...' : 'Add to Cart'}
                        </motion.button>
                      </div>
                    </Link>
                  </motion.div>
                )
              })}
            </div>
          )}
        </section>
      </div>
    </main>
  )
}

export default Books
