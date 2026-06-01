import { useEffect, useState } from "react";
import API from "../../api/axios";

export default function OrderModal({ isOpen, onClose, fetchOrders }) {
  const [customers, setCustomers] = useState([]);
  const [products, setProducts] = useState([]);
  const [customerId, setCustomerId] = useState("");
  const [error, setError] = useState("");
  const [items, setItems] = useState([{ product_id: "", quantity: 1 }]);

  useEffect(() => {
    if (isOpen) {
      const fetchData = async () => {
        try {
          const [customerRes, productRes] = await Promise.all([
            API.get("/customers"),
            API.get("/products"),
          ]);
          setCustomers(customerRes.data);
          setProducts(productRes.data);
        } catch (error) {
          console.error(error);
        }
      };
      fetchData();
    }
  }, [isOpen]);

  const addItem = () => {
    setError("");
    setItems([...items, { product_id: "", quantity: 1 }]);
  };

  const removeItem = (index) => {
    const updated = [...items];
    updated.splice(index, 1);
    setItems(updated);
    setError("");
  };

  const handleItemChange = (index, field, value) => {
    if (field === "product_id") {
      const duplicate = items.some(
        (item, i) => i !== index && Number(item.product_id) === Number(value)
      );
      if (duplicate) {
        setError("This product is already added. Increase its quantity instead.");
        return;
      }
      setError("");
    }
    const updated = [...items];
    updated[index] = { ...updated[index], [field]: value };
    setItems(updated);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.post("/orders", {
        customer_id: Number(customerId),
        items: items.map((item) => ({
          product_id: Number(item.product_id),
          quantity: Number(item.quantity),
        })),
      });
      setCustomerId("");
      setError("");
      setItems([{ product_id: "", quantity: 1 }]);
      await fetchOrders();
      onClose();
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.detail || "Failed to create order");
    }
  };

  if (!isOpen) return null;

  return (
    <div className="modal-backdrop">
      <div className="modal-content" style={{ maxWidth: '600px' }}>
        <h2 style={{ fontSize: '24px', marginBottom: '24px' }}>Create Order</h2>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px' }}>Customer</label>
            <select
              required
              value={customerId}
              onChange={(e) => setCustomerId(e.target.value)}
              style={{ width: '100%' }}
            >
              <option value="">Select Customer</option>
              {customers.map((c) => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
          </div>

          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <h3 style={{ fontSize: '16px', margin: 0 }}>Products</h3>
              <button type="button" className="btn-secondary" onClick={addItem} style={{ padding: '4px 8px' }}>
                Add Product
              </button>
            </div>
            
            {error && <p className="text-danger" style={{ marginBottom: '16px', fontSize: '14px' }}>{error}</p>}
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {items.map((item, index) => (
                <div key={index} style={{ display: 'flex', gap: '16px', alignItems: 'flex-end', border: '1px solid var(--border)', padding: '16px', borderRadius: '3px' }}>
                  <div style={{ flex: 1 }}>
                    <label style={{ display: 'block', marginBottom: '8px', fontSize: '12px' }}>Product</label>
                    <select
                      required
                      value={item.product_id}
                      onChange={(e) => handleItemChange(index, "product_id", e.target.value)}
                      style={{ width: '100%' }}
                    >
                      <option value="">Select Product</option>
                      {products.map((p) => (
                        <option key={p.id} value={p.id}>{p.name} (Stock: {p.quantity})</option>
                      ))}
                    </select>
                  </div>
                  <div style={{ width: '100px' }}>
                    <label style={{ display: 'block', marginBottom: '8px', fontSize: '12px' }}>Quantity</label>
                    <input
                      type="number"
                      min="1"
                      required
                      value={item.quantity}
                      onChange={(e) => handleItemChange(index, "quantity", e.target.value)}
                      style={{ width: '100%' }}
                    />
                  </div>
                  {items.length > 1 && (
                    <button type="button" className="btn-danger" onClick={() => removeItem(index)} style={{ height: '42px' }}>
                      Delete
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '16px' }}>
            <button type="button" className="btn-secondary" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn-primary">Create Order</button>
          </div>
        </form>
      </div>
    </div>
  );
}