export default function ContactList({ contacts, onEdit, onDelete }) {
  if (contacts.length === 0) {
    return <p className="empty">No contacts found.</p>;
  }

  return (
    <div className="contact-list">
      {contacts.map((c) => (
        <div key={c.id} className="contact-card">
          <div className="avatar">
            {c.name.charAt(0).toUpperCase()}
          </div>
          <div className="info">
            <h3>{c.name}</h3>
            {c.phone   && <span className="detail">📞 {c.phone}</span>}
            {c.email   && <span className="detail">✉️ {c.email}</span>}
            {c.address && <span className="detail">📍 {c.address}</span>}
          </div>
          <div className="card-actions">
            <button className="btn-edit"   onClick={() => onEdit(c)}>Edit</button>
            <button className="btn-delete" onClick={() => onDelete(c.id)}>Delete</button>
          </div>
        </div>
      ))}
    </div>
  );
}
