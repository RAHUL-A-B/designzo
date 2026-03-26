import { useState, useEffect } from 'react';
import api from '../../api/client';
import Loading from '../../components/Loading';

const emptyForm = { name: '', position: '', email: '', phone: '' };

function StaffModal({ staff, onClose, onSave }) {
  const [form, setForm] = useState(staff || emptyForm);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      if (staff?.id) {
        await api.put(`/admin/staff/${staff.id}/`, form);
      } else {
        await api.post('/admin/staff/', form);
      }
      onSave();
    } catch {
      setError('Failed to save. Please check all fields.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal-header">
          <h2>{staff?.id ? 'Edit Staff Member' : 'Add New Staff'}</h2>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>
        {error && <div className="form-error">{error}</div>}
        <form onSubmit={handleSubmit}>
          {[
            { name: 'name', label: 'Full Name', placeholder: 'John Doe' },
            { name: 'position', label: 'Position', placeholder: 'Software Engineer' },
            { name: 'email', label: 'Email', placeholder: 'john@designzo.io', type: 'email' },
            { name: 'phone', label: 'Phone', placeholder: '+1 (555) 000-0000' },
          ].map(f => (
            <div className="form-group" key={f.name}>
              <label>{f.label}</label>
              <input name={f.name} type={f.type || 'text'} value={form[f.name]} onChange={handleChange} placeholder={f.placeholder} required />
            </div>
          ))}
          <div className="modal-footer">
            <button type="button" className="btn btn-outline btn-sm" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn-primary btn-sm" disabled={loading}>
              {loading ? 'Saving...' : (staff?.id ? 'Update' : 'Add Staff')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function AdminStaff() {
  const [staff, setStaff] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(null); // null | 'add' | staff object
  const fetchStaff = () => {
    setLoading(true);
    api.get('/admin/staff/')
      .then(res => setStaff(res.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchStaff(); }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this staff member?')) return;
    await api.delete(`/admin/staff/${id}/`);
    fetchStaff();
  };

  const initials = name => name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();

  return (
    <>
      <div className="admin-topbar">
        <h1>Staff Management</h1>
        <button className="btn btn-primary btn-sm" onClick={() => setModal('add')}>+ Add Staff</button>
      </div>
      <div className="admin-content">
        <div className="admin-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
            <h3 style={{ fontWeight: 700 }}>All Staff Members ({staff.length})</h3>
          </div>
          {loading ? <Loading /> : (
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Position</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {staff.map(s => (
                    <tr key={s.id}>
                      <td>
                        <div className="td-name">
                          <div className="staff-avatar-sm">{initials(s.name)}</div>
                          <span style={{ fontWeight: 500 }}>{s.name}</span>
                        </div>
                      </td>
                      <td>
                        <span style={{ background: '#eff6ff', color: 'var(--primary)', padding: '0.25rem 0.75rem', borderRadius: '50px', fontSize: '0.8rem', fontWeight: 500 }}>
                          {s.position}
                        </span>
                      </td>
                      <td style={{ color: 'var(--text-light)' }}>{s.email}</td>
                      <td style={{ color: 'var(--text-light)' }}>{s.phone}</td>
                      <td>
                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                          <button className="btn btn-outline btn-sm" onClick={() => setModal(s)}>Edit</button>
                          <button className="btn btn-danger btn-sm" onClick={() => handleDelete(s.id)}>Delete</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {staff.length === 0 && (
                    <tr><td colSpan={5} style={{ textAlign: 'center', color: 'var(--text-light)', padding: '2rem' }}>No staff members found.</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {modal && (
        <StaffModal
          staff={modal === 'add' ? null : modal}
          onClose={() => setModal(null)}
          onSave={() => { setModal(null); fetchStaff(); }}
        />
      )}
    </>
  );
}
