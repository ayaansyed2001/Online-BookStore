import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import api from '../services/api'

function Cart() {
  const navigate = useNavigate()
  const [cartItems, setCartItems] = useState([])
  const [total, setTotal] = useState(0)
  const [loading, setLoading] = useState(true)
  const [drawerOpen, setDrawerOpen] = useState(true)

  useEffect(() => {
    fetchCart()
  }, [])

  const fetchCart = async () => {
    try {
      const response = await api.get('/cart/')
      setCartItems(response.data.items)
      setTotal(response.data.cart_total)
    } catch (error) {
      console.error('Error:', error)
    } finally {
      setLoading(false)
    }
  }

  const updateQuantity = async (itemId, newQuantity) => {
    if (newQuantity < 1) return

    try {
      await api.put(`/cart/update/${itemId}/`, { quantity: newQuantity })
      fetchCart()
    } catch (error) {
      console.error('Error:', error)
    }
  }

  const removeItem = async (itemId) => {
    try {
      await api.delete(`/cart/delete/${itemId}/`)
      fetchCart()
    } catch (error) {
      console.error('Error:', error)
    }
  }

  const placeOrder = async () => {
    try {
      const response = await api.post('/orders/place/')
      navigate(`/orders/${response.data.id}`)
    } catch (error) {
      alert('Failed to place order')
    }
  }

  const itemCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + Number(item.quantity || 0), 0),
    [cartItems]
  )

  if (loading) {
    return (
      <main className="container">
        <div className="cart-layout">
          <div className="cart-items">
            {Array.from({ length: 3 }).map((_, index) => (
              <div className="cart-item skeleton-cart-item" key={index}>
                <div className="cart-thumb skeleton" />
                <div className="cart-item-info">
                  <div className="skeleton line wide" />
                  <div className="skeleton line" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    )
  }

  return (
    <main className="container">
      <div className="cart-page-header">
        <div>
          <p className="eyebrow">Your cart</p>
          <h1 className="page-title">Shopping Cart</h1>
        </div>
        {cartItems.length > 0 && (
          <motion.button
            className="btn-secondary mobile-summary-toggle"
            onClick={() => setDrawerOpen(true)}
            whileTap={{ scale: 0.96 }}
          >
            Order Summary
          </motion.button>
        )}
      </div>

      {cartItems.length === 0 ? (
        <div className="empty-cart">
          <h2>Your cart is empty</h2>
          <p>Books you add will appear here with quantity controls and a checkout summary.</p>
          <motion.button onClick={() => navigate('/books')} className="btn-primary" whileTap={{ scale: 0.96 }}>
            Browse Books
          </motion.button>
        </div>
      ) : (
        <div className="cart-layout">
          <section className="cart-items" aria-label="Cart items">
            {cartItems.map((item, index) => (
              <motion.article
                key={item.id}
                className="cart-item"
                layout
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.04, duration: 0.32 }}
              >
                <div className="cart-thumb" aria-hidden="true">BOOK</div>

                <div className="cart-item-info">
                  <h3>{item.book_title}</h3>
                  <p>₹{item.book_price} each</p>
                  <motion.button
                    onClick={() => removeItem(item.id)}
                    className="remove-btn"
                    type="button"
                    whileTap={{ scale: 0.95 }}
                  >
                    Remove
                  </motion.button>
                </div>

                <div className="quantity-controls" aria-label={`Quantity for ${item.book_title}`}>
                  <motion.button
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    disabled={item.quantity <= 1}
                    className="qty-btn"
                    aria-label="Decrease quantity"
                    whileTap={{ scale: 0.9 }}
                  >
                    -
                  </motion.button>
                  <span className="qty-value">{item.quantity}</span>
                  <motion.button
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    className="qty-btn"
                    aria-label="Increase quantity"
                    whileTap={{ scale: 0.9 }}
                  >
                    +
                  </motion.button>
                </div>

                <div className="cart-item-total">
                  <span>Item total</span>
                  <p className="item-total-price">₹{item.total_price}</p>
                </div>
              </motion.article>
            ))}
          </section>

          <AnimatePresence>
            {drawerOpen && (
              <motion.button
                className="drawer-scrim"
                aria-label="Close summary"
                onClick={() => setDrawerOpen(false)}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              />
            )}
          </AnimatePresence>

          <motion.aside
            className={`cart-summary cart-drawer ${drawerOpen ? 'open' : ''}`}
            aria-label="Order summary"
            initial={{ opacity: 0, x: 18 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.35 }}
          >
            <div className="drawer-handle">
              <h2>Order Summary</h2>
              <button type="button" onClick={() => setDrawerOpen(false)} aria-label="Close order summary">
                Close
              </button>
            </div>
            <div className="summary-row">
              <span>Items</span>
              <span>{itemCount}</span>
            </div>
            <div className="summary-row">
              <span>Delivery</span>
              <span>Calculated later</span>
            </div>
            <div className="summary-row total-row">
              <span>Total</span>
              <span className="total-price">₹{total}</span>
            </div>
            <motion.button onClick={placeOrder} className="btn-primary btn-full" whileTap={{ scale: 0.96 }}>
              Place Order
            </motion.button>
            <p className="summary-note">You can review order details before completion.</p>
          </motion.aside>
        </div>
      )}
    </main>
  )
}

export default Cart
