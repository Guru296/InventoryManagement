export default function OrderDetailsModal({ isOpen, onClose, order }) {
  if (!isOpen || !order) return null;

  return (
    <div className="modal-backdrop">
      <div className="modal-content" style={{ maxWidth: '600px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '24px' }}>
          <div>
            <h2 style={{ fontSize: '24px', margin: 0 }}>Order #{order.id}</h2>
            <p className="text-muted" style={{ fontSize: '14px', marginTop: '4px' }}>
              {new Date(order.created_at).toLocaleString("en-IN", {
                day: "2-digit",
                month: "short",
                year: "numeric",
                hour: "2-digit",
                minute: "2-digit",
              })}
            </p>
          </div>
          <button onClick={onClose} style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', fontSize: '24px', cursor: 'pointer' }}>
            ✕
          </button>
        </div>

        <div style={{ marginBottom: '24px' }}>
          <h3 style={{ fontSize: '16px', marginBottom: '8px' }}>Customer</h3>
          <div style={{ background: 'var(--bg-raised)', padding: '16px', borderRadius: '3px' }}>
            <p style={{ margin: 0, fontWeight: 500 }}>{order.customer_name}</p>
            <p className="text-muted" style={{ margin: '4px 0 0', fontSize: '14px' }}>Customer ID: {order.customer_id}</p>
          </div>
        </div>

        <div>
          <h3 style={{ fontSize: '16px', marginBottom: '8px' }}>Products</h3>
          <div className="table-responsive" style={{ border: '1px solid var(--border)', borderRadius: '3px', overflow: 'hidden' }}>
            <table style={{ margin: 0 }}>
              <thead>
                <tr>
                  <th>Product ID</th>
                  <th>Product</th>
                  <th>Qty</th>
                  <th>Unit Price</th>
                  <th>Total</th>
                </tr>
              </thead>
              <tbody>
                {order.order_items.map((item) => (
                  <tr key={item.product_id}>
                    <td>{item.product_id}</td>
                    <td>{item.product_name}</td>
                    <td>{item.quantity}</td>
                    <td>₹{item.unit_price}</td>
                    <td style={{ fontWeight: 500 }}>₹{(item.quantity * item.unit_price).toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div style={{ marginTop: '24px', borderTop: '1px solid var(--border)', paddingTop: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: '16px' }}>Total Amount</span>
          <span style={{ fontSize: '24px', color: 'var(--accent)', fontFamily: 'DM Serif Display, serif' }}>₹{order.total_amount.toLocaleString()}</span>
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '24px' }}>
          <button className="btn-secondary" onClick={onClose}>Close</button>
        </div>
      </div>
    </div>
  );
}