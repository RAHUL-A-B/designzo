import { useState, useEffect } from 'react';
import api from '../api/client';
import Loading from '../components/Loading';

export default function About() {
  const [staff, setStaff] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/staff/')
      .then(res => setStaff(res.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const initials = (name) => name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();

  return (
    <>
      <div className="page-hero">
        <h1>About Designzo</h1>
        <p>Learn about our story, mission, and the team behind our success.</p>
      </div>

      {/* Company Overview */}
      <section className="section section-alt">
        <div className="container">
          <div className="about-grid">
            <div>
              <span className="section-tag">Our Story</span>
              <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.5rem)', fontWeight: 800, margin: '1rem 0', color: 'var(--secondary)' }}>
                Crafting Digital Experiences Since 2016
              </h2>
              <p style={{ color: 'var(--text-light)', marginBottom: '1rem', lineHeight: 1.8 }}>
                Designzo is a full-service digital agency dedicated to transforming brands through innovative design, web development, and strategic digital solutions.
              </p>
              <p style={{ color: 'var(--text-light)', lineHeight: 1.8 }}>
                Founded with a vision to bridge the gap between technology and business, we have grown into a trusted partner for companies across various industries, delivering measurable results and lasting impact.
              </p>
            </div>
            <div className="about-visual">
              <img src={`${process.env.PUBLIC_URL}/images/about-company.png`} alt="Designzo office" />
              <div className="about-visual-overlay">
                <div className="big-num">8+</div>
                <div style={{ fontSize: '1.1rem', marginBottom: '2rem' }}>Years of Excellence</div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                  {[['50+', 'Clients'], ['200+', 'Projects'], ['15+', 'Team'], ['98%', 'Satisfaction']].map(([n, l]) => (
                    <div key={l}>
                      <div style={{ fontSize: '1.75rem', fontWeight: 800 }}>{n}</div>
                      <div style={{ fontSize: '0.85rem', opacity: 0.8 }}>{l}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Our Purpose</span>
            <h2>Mission & Vision</h2>
          </div>
          <div className="mission-vision">
            <div className="mv-card">
              <h3>🎯 Our Mission</h3>
              <p>To empower businesses with innovative digital solutions and skilled talent, enabling them to thrive in an ever-evolving technological landscape.</p>
            </div>
            <div className="mv-card" style={{ borderLeftColor: 'var(--accent)' }}>
              <h3>🔭 Our Vision</h3>
              <p>To be the most trusted technology and business solutions partner, recognized globally for excellence, innovation, and transformative impact.</p>
            </div>
            <div className="mv-card" style={{ borderLeftColor: 'var(--success)' }}>
              <h3>💡 Our Values</h3>
              <p>Integrity, innovation, collaboration, and excellence guide everything we do. We believe in building long-term partnerships based on trust and results.</p>
            </div>
            <div className="mv-card" style={{ borderLeftColor: '#f59e0b' }}>
              <h3>🤝 Our Commitment</h3>
              <p>We are committed to delivering quality solutions on time, providing exceptional support, and continuously improving to exceed client expectations.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Our Team</span>
            <h2>Meet the Experts</h2>
            <p>A passionate team of professionals dedicated to your success.</p>
          </div>
          {loading ? <Loading /> : (
            <div className="grid-3">
              {staff.map(member => (
                <div className="card team-card" key={member.id}>
                  <div className="team-avatar">{initials(member.name)}</div>
                  <h3>{member.name}</h3>
                  <div className="position">{member.position}</div>
                  <p style={{ color: 'var(--text-light)', fontSize: '0.85rem', marginTop: '0.5rem' }}>{member.email}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
