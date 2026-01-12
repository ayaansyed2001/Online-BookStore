import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import api from '../services/api'

// Orders page - shows user's order history
function Orders() {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchOrders()
  }, [])

  const fetchOrders = async () => {
    try {
      const response = await api.get('/orders/')
      setOrders(response.data)
    } catch (error) {
      console.error('Error:', error)
    } finally {
      setLoading(false)
    }
  }

  // Get color based on order status
  const getStatusColor = (status) => {
    if (status === 'pending') return 'status-yellow'
    if (status === 'shipped') return 'status-blue'
    if (status === 'delivered') return 'status-green'
    if (status === 'cancelled') return 'status-red'
    return 'status-gray'
  }

  if (loading) {
    return <div className="loading">Loading orders...</div>
  }

  return (
    <div className="container">
      <h1 className="page-title">My Orders</h1>

      {orders.length === 0 ? (
        <div className="empty-cart">
          <p>You have no orders yet</p>
          <Link to="/books" className="btn-primary">
            Browse Books
          </Link>
        </div>
      ) : (
        <div className="orders-list">
          {orders.map((order) => (
            <div key={order.id} className="order-card">
              <div className="order-header">
                <div>
                  <h2>Order #{order.id}</h2>
                  <p className="order-date">
                    {new Date(order.created_at).toLocaleDateString()}
                  </p>
                </div>
                <div className="order-status">
                  <span className={getStatusColor(order.status)}>
                    {order.status}
                  </span>
                  <p className="order-total">${order.total_price}</p>
                </div>
              </div>
              
              <div className="order-items">
                <h3>Items:</h3>
                <ul>
                  {order.items.map((item, index) => (
                    <li key={index}>
                      {item.book_title} - Qty: {item.quantity} - ${item.price} each
                    </li>
                  ))}
                </ul>
              </div>
              
              <Link to={`/orders/${order.id}`} className="view-details-link">
                View Details →
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Orders

