import { useState, useEffect } from "react";
import ProductModal from "./ProductModal";
import API from "../../api/axios";

export default function ProductTable() {
  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [openModal, setOpenModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  const fetchProducts = async () => {
    try {
      const res = await API.get("/products");
      setProducts(res.data);
    } catch (error) {
      console.error("Error fetching products:", error);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this product?");
    if (!confirmDelete) return;
    try {
      await API.delete(`/products/${id}`);
      await fetchProducts();
    } catch (error) {
      console.error("Error deleting product:", error);
      alert(error.response?.data?.detail || "Failed to delete product");
    }
  };

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.sku.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStockStatus = (quantity) => {
    if (quantity <= 0) return { label: 'Out of stock', className: 'text-danger' };
    if (quantity <= 5) return { label: 'Low stock', className: 'text-warning' };
    return { label: 'Healthy', className: 'text-success' };
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '24px' }}>
        <input
          type="text"
          placeholder="Search products..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{ width: '300px' }}
        />
        <button
          className="btn-primary"
          onClick={() => {
            setEditingProduct(null);
            setOpenModal(true);
          }}
        >
          Create Product
        </button>
      </div>

      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', 
        gap: '24px' 
      }}>
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => {
            const status = getStockStatus(product.quantity);
            return (
              <div key={product.id} style={{
                background: 'var(--bg-surface)',
                border: '1px solid var(--border)',
                borderRadius: '3px',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column'
              }}>
                {/* Image Section */}
                <div style={{
                  aspectRatio: '1 / 1',
                  borderBottom: '1px solid var(--border)',
                  background: 'var(--bg)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  overflow: 'hidden',
                  padding: '16px'
                }}>
                  {product.image_url ? (
                    <img 
                      src={product.image_url} 
                      alt={product.name}
                      style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                    />
                  ) : (
                    <div className="text-muted" style={{ fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                      No Image
                    </div>
                  )}
                </div>

                {/* Content Section */}
                <div style={{ padding: '16px', flex: 1, display: 'flex', flexDirection: 'column' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
                    <h3 style={{ fontSize: '16px', margin: 0, fontWeight: 500, lineHeight: 1.3 }}>{product.name}</h3>
                    <div style={{ fontSize: '16px', fontFamily: 'DM Serif Display, serif' }}>
                      ₹{Number(product.price).toLocaleString()}
                    </div>
                  </div>
                  
                  <div className="text-muted" style={{ fontSize: '12px', marginBottom: '16px' }}>
                    SKU: {product.sku}
                  </div>
                  
                  <div style={{ marginTop: 'auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--border)', paddingTop: '16px' }}>
                    <div>
                      <div style={{ fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.08em' }} className="text-muted">Stock</div>
                      <div className={status.className} style={{ fontSize: '14px', fontWeight: 500 }}>
                        {product.quantity} ({status.label})
                      </div>
                    </div>
                    
                    <div style={{ display: 'flex', gap: '12px' }}>
                      <button
                        style={{ padding: 0, border: 'none', background: 'transparent', color: 'var(--text-primary)', fontSize: '14px' }}
                        onClick={() => {
                          setEditingProduct(product);
                          setOpenModal(true);
                        }}
                      >
                        Edit
                      </button>
                      <button
                        style={{ padding: 0, border: 'none', background: 'transparent', color: 'var(--danger)', fontSize: '14px' }}
                        onClick={() => handleDelete(product.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })
        ) : (
          <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '48px', border: '1px solid var(--border)', borderRadius: '3px' }} className="text-muted">
            No products found
          </div>
        )}
      </div>

      <ProductModal
        isOpen={openModal}
        onClose={() => {
          setOpenModal(false);
          setEditingProduct(null);
        }}
        fetchProducts={fetchProducts}
        editingProduct={editingProduct}
      />
    </div>
  );
}