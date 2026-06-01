import { useState, useEffect } from "react";
import API from "../../api/axios";

export default function CustomerModal({ isOpen, onClose, fetchCustomers, editingCustomer }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
  });

  useEffect(() => {
    if (editingCustomer) {
      setFormData({
        name: editingCustomer.name,
        email: editingCustomer.email,
        phone: editingCustomer.phone,
      });
    } else {
      setFormData({ name: "", email: "", phone: "" });
    }
  }, [editingCustomer, isOpen]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingCustomer) {
        await API.put(`/customers/${editingCustomer.id}`, formData);
      } else {
        await API.post("/customers", formData);
      }
      await fetchCustomers();
      setFormData({ name: "", email: "", phone: "" });
      onClose();
    } catch (error) {
      console.error(error);
      alert(editingCustomer ? "Failed to update customer" : "Failed to create customer");
    }
  };

  return (
    <div className="modal-backdrop">
      <div className="modal-content">
        <h2 style={{ fontSize: '24px', marginBottom: '24px' }}>
          {editingCustomer ? "Edit Customer" : "Create Customer"}
        </h2>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px' }}>Name</label>
            <input type="text" name="name" required value={formData.name} onChange={handleChange} style={{ width: '100%' }} />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px' }}>Email</label>
            <input type="email" name="email" required value={formData.email} onChange={handleChange} style={{ width: '100%' }} />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px' }}>Phone</label>
            <input type="text" name="phone" required value={formData.phone} onChange={handleChange} style={{ width: '100%' }} />
          </div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '16px' }}>
            <button type="button" className="btn-secondary" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn-primary">{editingCustomer ? "Update" : "Save"}</button>
          </div>
        </form>
      </div>
    </div>
  );
}