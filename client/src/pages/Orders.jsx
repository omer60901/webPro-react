import { useEffect, useState } from 'react';
import { api } from '../api.js';
import '../styles/orders.css';

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    api.get('/orders/all')
      .then((res) => setOrders(res.data))
      .catch((err) => {
        console.error('Error fetching orders:', err);
        setError('Could not load orders.');
      });
  }, []);

  return (
    <div className="orders-page">
      <h1>Orders</h1>
      {error && <p>{error}</p>}
      <ul id="orderList">
        {orders.map((order) => (
          <li key={order._id}>
            <strong>Order ID:</strong> {order._id}<br />
            <strong>Total:</strong> {order.total}<br />
            <strong>Items:</strong><br />
            <ul>
              {order.items.map((item, i) => (
                <li key={i}>
                  <strong>Title:</strong> {item.title}<br />
                  <strong>Price:</strong> {item.price}<br />
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </div>
  );
}
