import { useState } from 'react';
import api from '../api/client';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState(null); // 'success' | 'error'
  const [loading, setLoading] = useState(false);

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);
    try {
      await api.post('/contact/', form);
      setStatus('success');
      setForm({ name: '', email: '', message: '' });
    } catch {
      setStatus('error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="page-hero">
        <h1>Contact Us</h1>
        <p>Have a project in mind? We'd love to hear from you.</p>
      </div>

      <section className="section">
        <div className="container">
          <div className="grid-2" style={{ alignItems: 'start' }}>
            {/* Contact Info */}
            <div>
              <span className="section-tag">Get In Touch</span>
              <h2 style={{ fontSize: '2rem', fontWeight: 800, margin: '1rem 0', color: 'var(--secondary)' }}>
                Let's Start a Conversation
              </h2>
              <p style={{ color: 'var(--text-light)', marginBottom: '2.5rem', lineHeight: 1.8 }}>
                Whether you have a question about our services, pricing, or just want to say hello — we're here to help.
              </p>
              <div className="contact-info-item">
                <div className="contact-info-icon">📧</div>
                <div>
                  <div style={{ fontWeight: 600, marginBottom: '0.25rem' }}>Email</div>
                  <div style={{ color: 'var(--text-light)' }}>hello@designzo.io</div>
                </div>
              </div>
              <div className="contact-info-item">
                <div className="contact-info-icon">📞</div>
                <div>
                  <div style={{ fontWeight: 600, marginBottom: '0.25rem' }}>Phone</div>
                  <div style={{ color: 'var(--text-light)' }}>+1 (555) 123-4567</div>
                </div>
              </div>
              <div className="contact-info-item">
                <div className="contact-info-icon">📍</div>
                <div>
                  <div style={{ fontWeight: 600, marginBottom: '0.25rem' }}>Address</div>
                  <div style={{ color: 'var(--text-light)' }}>123 Tech Avenue, Silicon Valley, CA 94025</div>
                </div>
              </div>
              <div className="contact-info-item">
                <div className="contact-info-icon">🕐</div>
                <div>
                  <div style={{ fontWeight: 600, marginBottom: '0.25rem' }}>Business Hours</div>
                  <div style={{ color: 'var(--text-light)' }}>Mon – Fri: 9:00 AM – 6:00 PM</div>
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="contact-form">
              <h3 style={{ fontWeight: 700, marginBottom: '1.5rem', fontSize: '1.2rem' }}>Send Us a Message</h3>
              {status === 'success' && (
                <div className="form-success">✅ Message sent! We'll get back to you within 24 hours.</div>
              )}
              {status === 'error' && (
                <div className="form-error">❌ Something went wrong. Please try again.</div>
              )}
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label>Full Name</label>
                  <input name="name" value={form.name} onChange={handleChange} placeholder="John Doe" required />
                </div>
                <div className="form-group">
                  <label>Email Address</label>
                  <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="john@example.com" required />
                </div>
                <div className="form-group">
                  <label>Message</label>
                  <textarea name="message" value={form.message} onChange={handleChange} placeholder="Tell us about your project..." required />
                </div>
                <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }} disabled={loading}>
                  {loading ? 'Sending...' : 'Send Message →'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
