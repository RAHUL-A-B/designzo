import { useState, useEffect } from 'react';
import api from '../../api/client';
import Loading from '../../components/Loading';

export default function AdminMessages() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    api.get('/admin/messages/')
      .then(res => setMessages(res.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      <div className="admin-topbar">
        <h1>Contact Messages</h1>
        <span style={{ fontSize: '0.85rem', color: 'var(--text-light)' }}>{messages.length} total</span>
      </div>
      <div className="admin-content">
        <div className="admin-card">
          {loading ? <Loading /> : messages.length === 0 ? (
            <p style={{ textAlign: 'center', color: 'var(--text-light)', padding: '2rem' }}>No messages yet.</p>
          ) : (
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Message Preview</th>
                    <th>Date</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {messages.map(m => (
                    <tr key={m.id}>
                      <td style={{ fontWeight: 500 }}>{m.name}</td>
                      <td style={{ color: 'var(--text-light)' }}>{m.email}</td>
                      <td style={{ color: 'var(--text-light)', maxWidth: 250 }}>
                        {m.message.length > 60 ? m.message.slice(0, 60) + '...' : m.message}
                      </td>
                      <td style={{ color: 'var(--text-light)', fontSize: '0.85rem' }}>
                        {new Date(m.created_at).toLocaleDateString()}
                      </td>
                      <td>
                        <button className="btn btn-outline btn-sm" onClick={() => setSelected(m)}>View</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Message detail modal */}
      {selected && (
        <div className="modal-overlay" onClick={e => e.target === e.currentTarget && setSelected(null)}>
          <div className="modal">
            <div className="modal-header">
              <h2>Message from {selected.name}</h2>
              <button className="modal-close" onClick={() => setSelected(null)}>×</button>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-light)', marginBottom: '0.25rem' }}>FROM</div>
                <div style={{ fontWeight: 500 }}>{selected.name} — {selected.email}</div>
              </div>
              <div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-light)', marginBottom: '0.25rem' }}>DATE</div>
                <div>{new Date(selected.created_at).toLocaleString()}</div>
              </div>
              <div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-light)', marginBottom: '0.5rem' }}>MESSAGE</div>
                <div style={{ background: 'var(--bg)', padding: '1rem', borderRadius: '10px', lineHeight: 1.7 }}>{selected.message}</div>
              </div>
            </div>
            <div className="modal-footer">
              <a href={`mailto:${selected.email}`} className="btn btn-primary btn-sm">Reply via Email</a>
              <button className="btn btn-outline btn-sm" onClick={() => setSelected(null)}>Close</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
