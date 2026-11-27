import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchOrders } from "../features/portfolio/portfolioSlice";
import "./Orders.css"; // Ensure this CSS is imported

const Orders = () => {
  const dispatch = useDispatch();
  const { orders, status, errors } = useSelector((state) => state.portfolio);

  useEffect(() => {
    dispatch(fetchOrders());
  }, [dispatch]);

  if (status.orders === "loading" || status.orders === "idle") {
    return <p>Loading orders...</p>;
  }

  if (status.orders === "failed") {
    return <p role="alert">{errors.orders}</p>;
  }

  if (orders.length === 0) {
    return (
      <div className="orders-container">
        <div className="no-orders">
          <p>You haven’t placed any orders today.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="orders-container">
      <h2 className="title">Your Orders</h2>
      <div className="orders-grid">
        {orders.map((order) => (
          <div key={order._id} className={`order-card ${order.mode.toLowerCase()}`}>
            <div className="order-top">
              <span className="stock-name">{order.name}</span>
              <span className="order-type">{order.mode}</span>
            </div>
            <div className="order-middle">
              <p>
                Qty: <strong>{order.qty}</strong>
              </p>
              <p>
                Price: <strong>₹{order.price}</strong>
              </p>
            </div>
            <div className="order-bottom">
              <span>{new Date(order.date).toLocaleString()}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Orders;
