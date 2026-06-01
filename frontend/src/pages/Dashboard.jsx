import { useEffect, useState } from "react";
import API from "../api/axios";

export default function Dashboard() {
  const [stats, setStats] = useState({
    products: 0,
    customers: 0,
    orders: 0,
    lowStock: 0,
  });

  const [lowStockProducts, setLowStockProducts] = useState([]);
  const [recentOrders, setRecentOrders] = useState([]);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [productsRes, customersRes, ordersRes] = await Promise.all([
        API.get("/products"),
        API.get("/customers"),
        API.get("/orders"),
      ]);

      const products = productsRes.data;
      const customers = customersRes.data;
      const orders = ordersRes.data;

      const lowStock = products.filter((product) => product.quantity <= 5);

      setStats({
        products: products.length,
        customers: customers.length,
        orders: orders.length,
        lowStock: lowStock.length,
      });

      setLowStockProducts(lowStock);
      setRecentOrders(orders.slice(0, 5));
    } catch (error) {
      console.error("Dashboard Error:", error);
    }
  };

  return (
    <div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', marginBottom: '32px' }}>
        <div className="stat-card">
          <div className="stat-label">PRODUCTS</div>
          <div className="stat-value">{stats.products.toLocaleString()}</div>
          <div className="stat-status text-muted">Total inventory count</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">CUSTOMERS</div>
          <div className="stat-value">{stats.customers.toLocaleString()}</div>
          <div className="stat-status text-muted">Registered clients</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">ORDERS</div>
          <div className="stat-value">{stats.orders.toLocaleString()}</div>
          <div className="stat-status text-muted">Total processed</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">LOW STOCK</div>
          <div className="stat-value text-warning">{stats.lowStock.toLocaleString()}</div>
          <div className="stat-status text-muted">Requires attention</div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '32px' }}>
        <div>
          <h3 style={{ fontSize: '18px', marginBottom: '16px', borderBottom: '1px solid var(--border)', paddingBottom: '8px' }}>
            Low Stock Products
          </h3>
          {lowStockProducts.length > 0 ? (
            <div className="table-responsive">
              <table style={{ background: 'var(--bg-surface)' }}>
                <tbody>
                  {lowStockProducts.map((product) => (
                    <tr key={product.id}>
                      <td>{product.name}</td>
                      <td className="text-warning" style={{ textAlign: 'right' }}>{product.quantity} left</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="text-muted">No low stock products</p>
          )}
        </div>

        <div>
          <h3 style={{ fontSize: '18px', marginBottom: '16px', borderBottom: '1px solid var(--border)', paddingBottom: '8px' }}>
            Recent Orders
          </h3>
          {recentOrders.length > 0 ? (
            <div className="table-responsive">
              <table style={{ background: 'var(--bg-surface)' }}>
                <tbody>
                  {recentOrders.map((order) => (
                    <tr key={order.id}>
                      <td>#{order.id} - {order.customer_name}</td>
                      <td style={{ textAlign: 'right' }}>₹{order.total_amount}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="text-muted">No recent orders</p>
          )}
        </div>
      </div>
    </div>
  );
}