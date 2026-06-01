import { useState, useEffect } from "react";
import CustomerModal from "./CustomerModal";
import API from "../../api/axios";

export default function CustomerTable() {
  const [customers, setCustomers] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [openModal, setOpenModal] = useState(false);
  const [editingCustomer, setEditingCustomer] = useState(null);

  const fetchCustomers = async () => {
    try {
      const res = await API.get("/customers");
      setCustomers(res.data);
    } catch (error) {
      console.error("Error fetching customers:", error);
    }
  };

  useEffect(() => {
    fetchCustomers();
  }, []);

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this customer?");
    if (!confirmDelete) return;
    try {
      await API.delete(`/customers/${id}`);
      await fetchCustomers();
    } catch (error) {
      console.error("Error deleting customer:", error);
      alert(error.response?.data?.detail || "Failed to delete customer");
    }
  };

  const filteredCustomers = customers.filter((customer) =>
    customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    customer.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    customer.phone.includes(searchTerm)
  );

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '24px' }}>
        <input
          type="text"
          placeholder="Search customers..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{ width: '300px' }}
        />
        <button
          className="btn-primary"
          onClick={() => {
            setEditingCustomer(null);
            setOpenModal(true);
          }}
        >
          Create Customer
        </button>
      </div>

      <div className="table-responsive">
        <table style={{ background: 'var(--bg-surface)' }}>
          <thead>
            <tr>
              <th>CUSTOMER ID</th>
              <th>NAME</th>
              <th>EMAIL</th>
              <th>PHONE</th>
              <th>ACTIONS</th>
            </tr>
          </thead>
          <tbody>
            {filteredCustomers.length > 0 ? (
              filteredCustomers.map((customer) => (
                <tr key={customer.id}>
                  <td>{customer.id}</td>
                  <td>{customer.name}</td>
                  <td className="text-muted">{customer.email}</td>
                  <td>{customer.phone}</td>
                  <td>
                    <div style={{ display: 'flex', gap: '16px' }}>
                      <button
                        style={{ padding: 0, border: 'none', background: 'transparent', color: 'var(--text-primary)' }}
                        onClick={() => {
                          setEditingCustomer(customer);
                          setOpenModal(true);
                        }}
                      >
                        Edit
                      </button>
                      <button
                        style={{ padding: 0, border: 'none', background: 'transparent', color: 'var(--danger)' }}
                        onClick={() => handleDelete(customer.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" style={{ textAlign: 'center' }} className="text-muted">No customers found</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <CustomerModal
        isOpen={openModal}
        onClose={() => {
          setOpenModal(false);
          setEditingCustomer(null);
        }}
        fetchCustomers={fetchCustomers}
        editingCustomer={editingCustomer}
      />
    </div>
  );
}