import { useState } from 'react';

export default function ContactForm({ contact, onSave, onCancel }) {
  const [form, setForm] = useState({
    name:    contact?.name    || '',
    phone:   contact?.phone   || '',
    email:   contact?.email   || '',
    address: contact?.address || '',
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    onSave(form);
  };

  return (
    <div className="form-card">
      <h2>{contact ? 'Edit Contact' : 'New Contact'}</h2>
      <form onSubmit={handleSubmit}>
        <div className="field">
          <label>Name *</label>
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Full name"
            required
            autoFocus
          />
        </div>
        <div className="field">
          <label>Phone</label>
          <input
            name="phone"
            value={form.phone}
            onChange={handleChange}
            placeholder="+1 234 567 8900"
          />
        </div>
        <div className="field">
          <label>Email</label>
          <input
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            placeholder="name@example.com"
          />
        </div>
        <div className="field">
          <label>Address</label>
          <input
            name="address"
            value={form.address}
            onChange={handleChange}
            placeholder="Street, City, Country"
          />
        </div>
        <div className="form-actions">
          <button type="submit" className="btn-save">
            {contact ? 'Update' : 'Add Contact'}
          </button>
          <button type="button" className="btn-cancel" onClick={onCancel}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
