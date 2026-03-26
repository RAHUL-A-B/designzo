import { useState, useEffect } from 'react';
import api from '../../api/client';
import Loading from '../../components/Loading';

export default function AdminCompany() {
  const [company, setCompany] = useState(null);
  const [form, setForm] = useState({});
  const [editing, setEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState('');

  useEffect(() => {
    api.get('/admin/company/')
      .then(res => {
        const c = res.data[0] || null;
        setCompany(c);
        if (c) setForm(c);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const handleSave = async e => {
    e.preventDefault();
    setSaving(true);
    setMsg('');
    try {
      if (company?.id) {
        const res = await api.put(`/admin/company/${company.id}/`, form);
        setCompany(res.data);
        setForm(res.data);
      } else {
        const res = await api.post('/admin/company/', form);
        setCompany(res.data);
        setForm(res.data);
      }
      setEditing(false);
      setMsg('Company info updated successfully!');
    } catch {
      setMsg('Failed to save changes.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <Loading />;

  return (
    <>
      <div className="admin-topbar">
        <h1>Company Information</h1>
        {!editing && <button className="btn btn-primary btn-sm" onClick={() => setEditing(true)}>Edit Info</button>}
      </div>
      <div className="admin-content">
        {msg && <div className={msg.includes('success') ? 'form-success' : 'form-error'} style={{ marginBottom: '1rem' }}>{msg}</div>}
        <div className="admin-card" style={{ maxWidth: 700 }}>
          {editing ? (
            <form onSubmit={handleSave}>
              {[
                { name: 'name', label: 'Company Name' },
                { name: 'email', label: 'Email', type: 'email' },
                { name: 'phone', label: 'Phone' },
                { name: 'address', label: 'Address' },
              ].map(f => (
                <div className="form-group" key={f.name}>
                  <label>{f.label}</label>
                  <input name={f.name} type={f.type || 'text'} value={form[f.name] || ''} onChange={e => setForm(p => ({ ...p, [e.target.name]: e.target.value }))} required />
                </div>
              ))}
              <div className="form-group">
                <label>Description</label>
                <textarea name="description" value={form.description || ''} onChange={e => setForm(p => ({ ...p, description: e.target.value }))} required />
              </div>
              <div style={{ display: 'flex', gap: '0.75rem' }}>
                <button type="submit" className="btn btn-primary btn-sm" disabled={saving}>{saving ? 'Saving...' : 'Save Changes'}</button>
                <button type="button" className="btn btn-outline btn-sm" onClick={() => { setEditing(false); setForm(company); }}>Cancel</button>
              </div>
            </form>
          ) : company ? (
            <div>
              {[
                ['Company Name', company.name],
                ['Email', company.email],
                ['Phone', company.phone],
                ['Address', company.address],
                ['Description', company.description],
              ].map(([label, value]) => (
                <div key={label} style={{ marginBottom: '1.25rem', paddingBottom: '1.25rem', borderBottom: '1px solid var(--border)' }}>
                  <div style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-light)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.4rem' }}>{label}</div>
                  <div style={{ color: 'var(--text)' }}>{value}</div>
                </div>
              ))}
            </div>
          ) : (
            <p style={{ color: 'var(--text-light)' }}>No company info found. Click "Edit Info" to add.</p>
          )}
        </div>
      </div>
    </>
  );
}
