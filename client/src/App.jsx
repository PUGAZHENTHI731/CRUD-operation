import React, { useState, useEffect } from "react";
import axios from "axios";
import { Send, Pencil, Trash2, X, AlertCircle } from 'lucide-react';

function App() {
  const [items, setItems] = useState([]);
  const [formData, setFormData] = useState({ title: '', description: '', price: '', imageUrl: '' });
  const [editId, setEditId] = useState(null);
  const [loading, setLoading] = useState(false);

  // Fetch Items
  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = async () => {
    setLoading(true);
    try {
      const response = await axios.get("http://localhost:5000/api/items");
      setItems(response.data);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };

  // Handle Input Change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Create or Update
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editId) {
        await axios.put(`http://localhost:5000/api/items/${editId}`, formData);
      } else {
        await axios.post("http://localhost:5000/api/items", formData);
      }

      // Reset Form
      setFormData({ title: '', description: '', price: '', imageUrl: '' });
      setEditId(null);
      fetchItems();
    } catch (error) {
      console.error("Error saving:", error);
    }
  };

  // Delete
  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this item?")) {
      try {
        await axios.delete(`http://localhost:5000/api/items/${id}`);
        fetchItems();
      } catch (error) {
        console.error("Error deleting:", error);
      }
    }
  };

  // Edit Mode
  const handleEdit = (item) => {
    setEditId(item._id);
    setFormData({
      title: item.title,
      description: item.description,
      price: item.price || '',
      imageUrl: item.imageUrl || ''
    });
    // Scroll to top on mobile to see form
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const cancelEdit = () => {
    setEditId(null);
    setFormData({ title: '', description: '', price: '', imageUrl: '' });
  };

  return (
    <div className="app-container">
      <header className="header">
        <h1>📦 Inventory Manager</h1>
        <p style={{ color: 'var(--text-muted)' }}>Professional CRUD System</p>
      </header>

      <div className="main-content">

        {/* Left Side: Form */}
        <div className="form-section">
          <div className="form-card">
            <h2 style={{ marginTop: 0, marginBottom: '1.5rem', color: 'var(--primary)' }}>
              {editId ? '✨ Edit Item' : '🚀 Add New Item'}
            </h2>

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Item Name</label>
                <input
                  type="text"
                  name="title"
                  className="input"
                  value={formData.title}
                  onChange={handleChange}
                  required
                  placeholder="e.g. Premium Headphones"
                />
              </div>

              <div className="form-group">
                <label>Price ($)</label>
                <input
                  type="number"
                  name="price"
                  className="input"
                  value={formData.price}
                  onChange={handleChange}
                  placeholder="0.00"
                />
              </div>

              <div className="form-group">
                <label>Image URL</label>
                <input
                  type="text"
                  name="imageUrl"
                  className="input"
                  value={formData.imageUrl}
                  onChange={handleChange}
                  placeholder="https://..."
                />
              </div>

              <div className="form-group">
                <label>Description</label>
                <textarea
                  name="description"
                  className="input"
                  value={formData.description}
                  onChange={handleChange}
                  required
                  placeholder="Describe the item details..."
                />
              </div>

              <button type="submit" className="btn btn-primary">
                {editId ? <Send size={18} /> : <Send size={18} />}
                {editId ? "Update Item" : "Create Item"}
              </button>

              {editId && (
                <button type="button" onClick={cancelEdit} className="btn btn-secondary" style={{ marginTop: '0.5rem' }}>
                  <X size={18} /> Cancel
                </button>
              )}
            </form>
          </div>
        </div>

        {/* Right Side: List */}
        <div className="list-section">
          {loading ? (
            <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)' }}>Loading items...</div>
          ) : (
            <div className="items-grid">
              {items.map((item) => (
                <div key={item._id} className="item-card">
                  <div className="item-image">
                    <img
                      src={item.imageUrl || `https://ui-avatars.com/api/?name=${item.title}&background=random&size=200`}
                      alt={item.title}
                    />
                  </div>
                  <div className="item-content">
                    <div className="item-header">
                      <h3 className="item-title">{item.title}</h3>
                      {item.price && <span className="item-price">${item.price}</span>}
                    </div>
                    <p className="item-desc">{item.description}</p>

                    <div className="item-actions">
                      <button className="action-btn edit-action" onClick={() => handleEdit(item)}>
                        <Pencil size={16} /> Edit
                      </button>
                      <button className="action-btn delete-action" onClick={() => handleDelete(item._id)}>
                        <Trash2 size={16} /> Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {!loading && items.length === 0 && (
            <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--text-muted)' }}>
              <AlertCircle size={48} style={{ marginBottom: '1rem', opacity: 0.5 }} />
              <p>No items found. Add some using the form!</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}

export default App;
