import { useState, useEffect } from "react";
import API from "../../api/axios";
import OrderModal from "./OrderModal";
import OrderDetailsModal from "./OrderDetailsModal";

export default function OrderTable() {
  const [orders, setOrders] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [openModal, setOpenModal] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [openDetails, setOpenDetails] = useState(false);

  const fetchOrders = async () => {
    try {
      const res = await API.get("/orders");
      setOrders(res.data);
    } catch (error) {
      console.error("Error fetching orders:", error);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Delete this order?");
    if (!confirmDelete) return;
    try {
      await API.delete(`/orders/${id}`);
      await fetchOrders();
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.detail || "Failed to delete order");
    }
  };

  const filteredOrders = orders.filter((order) =>
    order.id.toString().includes(searchTerm)
  );

  const sortedOrders = [...filteredOrders].sort((a, b) => new Date(b.created_at) - new Date(a.created_at));

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '24px' }}>
        <input
          type="text"
          placeholder="Search order ID..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{ width: '300px' }}
        />
        <button className="btn-primary" onClick={() => setOpenModal(true)}>
          Create Order
        </button>
      </div>

      <div className="table-responsive">
        <table style={{ background: 'var(--bg-surface)' }}>
          <thead>
            <tr>
              <th>ORDER ID</th>
              <th>CUSTOMER</th>
              <th>AMOUNT</th>
              <th>DATE</th>
              <th>TIME</th>
              <th>PRODUCTS</th>
              <th>ACTIONS</th>
            </tr>
          </thead>
          <tbody>
            {sortedOrders.length > 0 ? (
              sortedOrders.map((order) => (
                <tr key={order.id}>
                  <td>{order.id}</td>
                  <td>{order.customer_name}</td>
                  <td>₹{Number(order.total_amount).toLocaleString()}</td>
                  <td>{new Date(order.created_at).toLocaleDateString()}</td>
                  <td className="text-muted">
                    {new Date(order.created_at).toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" })}
                  </td>
                  <td>{order.order_items?.length || 0}</td>
                  <td>
                    <div style={{ display: 'flex', gap: '16px' }}>
                      <button
                        style={{ padding: 0, border: 'none', background: 'transparent', color: 'var(--text-primary)' }}
                        onClick={() => {
                          setSelectedOrder(order);
                          setOpenDetails(true);
                        }}
                      >
                        View
                      </button>
                      <button
                        style={{ padding: 0, border: 'none', background: 'transparent', color: 'var(--danger)' }}
                        onClick={() => handleDelete(order.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" style={{ textAlign: 'center' }} className="text-muted">No orders found</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <OrderModal
        isOpen={openModal}
        onClose={() => setOpenModal(false)}
        fetchOrders={fetchOrders}
      />

      <OrderDetailsModal
        isOpen={openDetails}
        onClose={() => {
          setOpenDetails(false);
          setSelectedOrder(null);
        }}
        order={selectedOrder}
      />
    </div>
  );
}