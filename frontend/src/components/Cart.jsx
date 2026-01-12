import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../services/api'

// Cart page - shows items in shopping cart
function Cart() {
  const navigate = useNavigate()
  const [cartItems, setCartItems] = useState([])
  const [total, setTotal] = useState(0)
  const [loading, setLoading] = useState(true)

  // Fetch cart items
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

  // Update item quantity
  const updateQuantity = async (itemId, newQuantity) => {
    if (newQuantity < 1) return

    try {
      await api.put(`/cart/update/${itemId}/`, { quantity: newQuantity })
      fetchCart()
    } catch (error) {
      console.error('Error:', error)
    }
  }

  // Remove item from cart
  const removeItem = async (itemId) => {
    try {
      await api.delete(`/cart/delete/${itemId}/`)
      fetchCart()
    } catch (error) {
      console.error('Error:', error)
    }
  }

  // Place order
  const placeOrder = async () => {
    try {
      const response = await api.post('/orders/place/')
      navigate(`/orders/${response.data.id}`)
    } catch (error) {
      alert('Failed to place order')
    }
  }

  if (loading) {
    return <div className="loading">Loading cart...</div>
  }

  return (
    <div className="container">
      <h1 className="page-title">Shopping Cart</h1>

      {cartItems.length === 0 ? (
        <div className="empty-cart">
          <p>Your cart is empty</p>
          <button onClick={() => navigate('/books')} className="btn-primary">
            Browse Books
          </button>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="cart-items">
            {cartItems.map((item) => (
              <div key={item.id} className="cart-item">
                <div className="cart-item-info">
                  <h3>{item.book_title}</h3>
                  <p>${item.book_price} each</p>
                </div>
                
                <div className="quantity-controls">
                  <button 
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    disabled={item.quantity <= 1}
                    className="qty-btn"
                  >
                    -
                  </button>
                  <span className="qty-value">{item.quantity}</span>
                  <button 
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    className="qty-btn"
                  >
                    +
                  </button>
                </div>
                
                <div className="cart-item-total">
                  <p className="item-total-price">${item.total_price}</p>
                  <button 
                    onClick={() => removeItem(item.id)}
                    className="remove-btn"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <h2>Order Summary</h2>
            <div className="summary-row">
              <span>Total:</span>
              <span className="total-price">${total}</span>
            </div>
            <button onClick={placeOrder} className="btn-primary btn-full">
              Place Order
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default Cart

