import { useState, useEffect } from 'react';
import api from '../../api/client';
import Loading from '../../components/Loading';

export default function AdminDashboard() {
  const [stats, setStats] = useState({ staff: 0, messages: 0, company: 0 });
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      api.get('/admin/staff/'),
      api.get('/admin/messages/'),
      api.get('/admin/company/'),
    ]).then(([staffRes, msgRes, compRes]) => {
      setStats({ staff: staffRes.data.length, messages: msgRes.data.length, company: compRes.data.length });
      setMessages(msgRes.data.slice(0, 5));
    }).catch(() => {}).finally(() => setLoading(false));
  }, []);

  if (loading) return <Loading />;

  return (
    <>
      <div className="admin-topbar">
        <h1>Dashboard Overview</h1>
        <span style={{ fontSize: '0.85rem', color: 'var(--text-light)' }}>
          {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
        </span>
      </div>
      <div className="admin-content">
        {/* Stats */}
        <div className="admin-stats">
          <div className="stat-card">
            <div className="stat-icon blue">👥</div>
            <div>
              <div className="stat-num">{stats.staff}</div>
              <div className="stat-label">Total Staff</div>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon green">✉️</div>
            <div>
              <div className="stat-num">{stats.messages}</div>
              <div className="stat-label">Contact Messages</div>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon purple">🏢</div>
            <div>
              <div className="stat-num">{stats.company}</div>
              <div className="stat-label">Company Profiles</div>
            </div>
          </div>
        </div>

        {/* Recent Messages */}
        <div className="admin-card">
          <h3 style={{ fontWeight: 700, marginBottom: '1.25rem' }}>Recent Contact Messages</h3>
          {messages.length === 0 ? (
            <p style={{ color: 'var(--text-light)', textAlign: 'center', padding: '2rem' }}>No messages yet.</p>
          ) : (
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Message</th>
                    <th>Date</th>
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
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
