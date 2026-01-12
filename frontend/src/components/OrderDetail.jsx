import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import api from '../services/api'

// Order detail page - shows single order information
function OrderDetail() {
  const { id } = useParams()
  const [order, setOrder] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchOrder()
  }, [id])

  const fetchOrder = async () => {
    try {
      const response = await api.get(`/orders/${id}/`)
      setOrder(response.data)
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
    return <div className="loading">Loading order...</div>
  }

  if (!order) {
    return <div className="error">Order not found</div>
  }

  return (
    <div className="container">
      <h1 className="page-title">Order Details</h1>

      <div className="order-detail-card">
        <div className="order-detail-header">
          <div>
            <h2>Order #{order.id}</h2>
            <p className="order-date">
              Placed on {new Date(order.created_at).toLocaleString()}
            </p>
          </div>
          <div className="order-detail-status">
            <span className={getStatusColor(order.status)}>
              {order.status}
            </span>
            <p className="order-total-large">Total: ${order.total_price}</p>
          </div>
        </div>

        <div className="order-detail-items">
          <h3>Order Items</h3>
          {order.items.map((item, index) => {
            const itemTotal = item.quantity * parseFloat(item.price)
            return (
              <div key={index} className="order-detail-item">
                <div>
                  <p className="item-name">{item.book_title}</p>
                  <p className="item-quantity">Quantity: {item.quantity}</p>
                </div>
                <div className="item-price-info">
                  <p>${item.price} each</p>
                  <p className="item-total">${itemTotal.toFixed(2)}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default OrderDetail

