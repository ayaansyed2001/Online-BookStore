import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useAuth } from '../context/AuthContext'

const Navbar = () => {
  const { isAuthenticated, logout } = useAuth()
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const [menuOpen, setMenuOpen] = useState(false)

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  const handleSearch = (event) => {
    event.preventDefault()
    const value = query.trim()
    navigate(value ? `/books?search=${encodeURIComponent(value)}` : '/books')
    setMenuOpen(false)
  }

  return (
    <motion.header
      className="site-header"
      initial={{ y: -18, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
    >
      <div className="nav-top">
        <Link to="/" className="brand" aria-label="Book Store home">
          <span className="brand-mark" aria-hidden="true">B</span>
          <span className="brand-copy">
            <strong>Book Store</strong>
            <small>Read more. Spend less.</small>
          </span>
        </Link>

        <form className="nav-search" onSubmit={handleSearch} role="search">
          <label className="sr-only" htmlFor="global-search">Search books</label>
          <span className="nav-search-icon" aria-hidden="true">Search</span>
          <select aria-label="Search category" className="search-select">
            <option>All</option>
            <option>Fiction</option>
            <option>Non-fiction</option>
            <option>Academic</option>
          </select>
          <input
            id="global-search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search by title, author, or ISBN"
            autoComplete="off"
          />
          <motion.button type="submit" aria-label="Search" whileTap={{ scale: 0.96 }}>Search</motion.button>
        </form>

        <div className="nav-actions">
          {isAuthenticated ? (
            <>
              <Link to="/orders" className="nav-account">
                <span>Hello, reader</span>
                <strong>Orders</strong>
              </Link>
              <Link to="/cart" className="cart-link" aria-label="Open cart">
                <span className="cart-icon" aria-hidden="true">Cart</span>
              </Link>
              <motion.button onClick={handleLogout} className="nav-button danger" whileTap={{ scale: 0.96 }}>
                Logout
              </motion.button>
            </>
          ) : (
            <>
              <Link to="/login" className="nav-account">
                <span>Hello, sign in</span>
                <strong>Account</strong>
              </Link>
              <Link to="/signup" className="nav-button">
                Sign Up
              </Link>
            </>
          )}

          <button
            className="mobile-menu-button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-label="Toggle menu"
          >
            Menu
          </button>
        </div>
      </div>

      <nav className={`nav-bottom ${menuOpen ? 'open' : ''}`} aria-label="Primary">
        <NavLink to="/books" onClick={() => setMenuOpen(false)}>Books</NavLink>
        <NavLink to="/books?category=fiction" onClick={() => setMenuOpen(false)}>Fiction</NavLink>
        <NavLink to="/books?category=non-fiction" onClick={() => setMenuOpen(false)}>Non-Fiction</NavLink>
        <NavLink to="/books?category=academic" onClick={() => setMenuOpen(false)}>Academic</NavLink>
        {isAuthenticated && (
          <>
            <NavLink to="/cart" onClick={() => setMenuOpen(false)}>Cart</NavLink>
            <NavLink to="/orders" onClick={() => setMenuOpen(false)}>My Orders</NavLink>
          </>
        )}
      </nav>
    </motion.header>
  )
}

export default Navbar
