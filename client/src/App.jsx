import { useState, useEffect } from 'react';
import ContactList from './components/ContactList';
import ContactForm from './components/ContactForm';
import './App.css';

const API = '/api/contacts';

function App() {
  const [contacts, setContacts] = useState([]);
  const [search, setSearch]     = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing]   = useState(null);
  const [loading, setLoading]   = useState(false);

  const fetchContacts = async (q = '') => {
    setLoading(true);
    try {
      const res  = await fetch(`${API}?search=${encodeURIComponent(q)}`);
      const data = await res.json();
      setContacts(data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => fetchContacts(search), 300);
    return () => clearTimeout(timer);
  }, [search]);

  const handleSave = async (data) => {
    const url    = editing ? `${API}/${editing.id}` : API;
    const method = editing ? 'PUT' : 'POST';
    await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    setShowForm(false);
    setEditing(null);
    fetchContacts(search);
  };

  const handleEdit = (contact) => {
    setEditing(contact);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this contact?')) return;
    await fetch(`${API}/${id}`, { method: 'DELETE' });
    fetchContacts(search);
  };

  const handleAdd = () => {
    setEditing(null);
    setShowForm(true);
  };

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-left">
          <h1>📒 Address Book</h1>
          <span className="count">{contacts.length} contact{contacts.length !== 1 ? 's' : ''}</span>
        </div>
        <button className="btn-add" onClick={handleAdd}>+ Add Contact</button>
      </header>

      <div className="search-bar">
        <span className="search-icon">🔍</span>
        <input
          type="text"
          placeholder="Search by name, email or phone…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        {search && (
          <button className="clear-search" onClick={() => setSearch('')}>✕</button>
        )}
      </div>

      {loading ? (
        <p className="loading">Loading…</p>
      ) : (
        <ContactList contacts={contacts} onEdit={handleEdit} onDelete={handleDelete} />
      )}

      {showForm && (
        <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && setShowForm(false)}>
          <ContactForm contact={editing} onSave={handleSave} onCancel={() => { setShowForm(false); setEditing(null); }} />
        </div>
      )}
    </div>
  );
}

export default App;
