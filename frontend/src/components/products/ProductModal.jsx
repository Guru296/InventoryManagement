import { useState, useEffect } from "react";
import API from "../../api/axios";

export default function ProductModal({ isOpen, onClose, fetchProducts, editingProduct }) {
  const [formData, setFormData] = useState({
    name: "",
    sku: "",
    price: "",
    quantity: "",
    image_url: "",
  });

  useEffect(() => {
    if (editingProduct) {
      setFormData({
        name: editingProduct.name,
        sku: editingProduct.sku,
        price: editingProduct.price,
        quantity: editingProduct.quantity,
        image_url: editingProduct.image_url || "",
      });
    } else {
      setFormData({ name: "", sku: "", price: "", quantity: "", image_url: "" });
    }
  }, [editingProduct, isOpen]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingProduct) {
        await API.put(`/products/${editingProduct.id}`, {
          name: formData.name,
          price: Number(formData.price),
          quantity: Number(formData.quantity),
          image_url: formData.image_url || null,
        });
      } else {
        await API.post("/products", {
          name: formData.name,
          sku: formData.sku,
          price: Number(formData.price),
          quantity: Number(formData.quantity),
          image_url: formData.image_url || null,
        });
      }
      await fetchProducts();
      setFormData({ name: "", sku: "", price: "", quantity: "", image_url: "" });
      onClose();
    } catch (error) {
      console.error(error);
      alert(editingProduct ? "Failed to update product" : "Failed to create product");
    }
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData((prev) => ({ ...prev, image_url: reader.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="modal-backdrop">
      <div className="modal-content">
        <h2 style={{ fontSize: '24px', marginBottom: '24px' }}>
          {editingProduct ? "Edit Product" : "Create Product"}
        </h2>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px' }}>Product Name</label>
            <input type="text" name="name" required value={formData.name} onChange={handleChange} style={{ width: '100%' }} />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px' }}>SKU</label>
            <input type="text" name="sku" required disabled={!!editingProduct} value={formData.sku} onChange={handleChange} style={{ width: '100%' }} />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px' }}>Price</label>
            <input type="number" name="price" min="0" required value={formData.price} onChange={handleChange} style={{ width: '100%' }} />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px' }}>Quantity</label>
            <input type="number" name="quantity" min="0" required value={formData.quantity} onChange={handleChange} style={{ width: '100%' }} />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px' }}>Product Image</label>
            <input 
              type="file" 
              accept="image/*" 
              onChange={handleImageUpload} 
              style={{ width: '100%', padding: '8px', border: '1px solid var(--border)', borderRadius: '4px', background: 'var(--bg-raised)' }} 
            />
            {formData.image_url && (
              <div style={{ marginTop: '12px', width: '80px', height: '80px', borderRadius: '4px', overflow: 'hidden', border: '1px solid var(--border)' }}>
                <img src={formData.image_url} alt="Preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
            )}
          </div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '16px' }}>
            <button type="button" className="btn-secondary" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn-primary">{editingProduct ? "Update" : "Save"}</button>
          </div>
        </form>
      </div>
    </div>
  );
}