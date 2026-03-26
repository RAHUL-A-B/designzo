const clients = [
  { logo: '🏦', name: 'FinTech Corp', industry: 'Finance' },
  { logo: '🏥', name: 'MediCare Plus', industry: 'Healthcare' },
  { logo: '🛒', name: 'ShopEase', industry: 'E-Commerce' },
  { logo: '🏗️', name: 'BuildRight', industry: 'Construction' },
  { logo: '✈️', name: 'SkyTravel', industry: 'Travel & Tourism' },
  { logo: '🎓', name: 'EduLearn', industry: 'Education' },
  { logo: '🚗', name: 'AutoDrive', industry: 'Automotive' },
  { logo: '🌿', name: 'GreenEnergy', industry: 'Energy' },
  { logo: '📦', name: 'LogiTrack', industry: 'Logistics' },
  { logo: '🎮', name: 'GameZone', industry: 'Entertainment' },
  { logo: '🏨', name: 'StayLux', industry: 'Hospitality' },
  { logo: '📡', name: 'TeleConnect', industry: 'Telecom' },
];

export default function Clients() {
  return (
    <>
      <div className="page-hero">
        <h1>Our Clients</h1>
        <p>Trusted by leading companies across diverse industries worldwide.</p>
      </div>

      <section className="section section-alt">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Our Partners</span>
            <h2>Companies That Trust Us</h2>
            <p>We're proud to work with innovative companies across various sectors.</p>
          </div>
          <div className="clients-grid">
            {clients.map(c => (
              <div className="client-card" key={c.name}>
                <div className="client-logo">{c.logo}</div>
                <h4>{c.name}</h4>
                <p>{c.industry}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Success Stories</span>
            <h2>Client Results</h2>
          </div>
          <div className="grid-3">
            {[
              { metric: '300%', label: 'ROI Increase', client: 'FinTech Corp', desc: 'After implementing our digital transformation strategy.' },
              { metric: '60%', label: 'Cost Reduction', client: 'LogiTrack', desc: 'Through process automation and workflow optimization.' },
              { metric: '2x', label: 'Team Productivity', client: 'EduLearn', desc: 'Following our technical training program.' },
            ].map(r => (
              <div className="card" key={r.label} style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--primary)', marginBottom: '0.5rem' }}>{r.metric}</div>
                <div style={{ fontWeight: 700, marginBottom: '0.25rem' }}>{r.label}</div>
                <div style={{ color: 'var(--primary)', fontSize: '0.85rem', fontWeight: 500, marginBottom: '0.75rem' }}>{r.client}</div>
                <p style={{ color: 'var(--text-light)', fontSize: '0.875rem' }}>{r.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
