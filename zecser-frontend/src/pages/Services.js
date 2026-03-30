const itServices = [
  {
    img: `${process.env.PUBLIC_URL}/images/web-development.png`,
    title: 'Web Development',
    desc: 'We build fast, scalable, and beautiful web applications using modern frameworks.',
    features: ['React / Next.js frontends', 'Django / Node.js backends', 'E-commerce solutions', 'CMS development'],
  },
  {
    img: `${process.env.PUBLIC_URL}/images/app-development.png`,
    title: 'App Development',
    desc: 'Native and cross-platform mobile apps that deliver exceptional user experiences.',
    features: ['iOS & Android apps', 'React Native / Flutter', 'App Store deployment', 'Maintenance & support'],
  },
  {
    img: `${process.env.PUBLIC_URL}/images/api-services.png`,
    title: 'API Services',
    desc: 'Robust, secure, and well-documented APIs that power your digital ecosystem.',
    features: ['RESTful API design', 'GraphQL APIs', 'Third-party integrations', 'API documentation'],
  },
];

const bizServices = [
  {
    img: `${process.env.PUBLIC_URL}/images/business-consulting.png`,
    title: 'Business Consulting',
    desc: 'Strategic guidance to optimize operations and accelerate business growth.',
    features: ['Process optimization', 'Digital strategy', 'Market analysis', 'Growth planning'],
  },
  {
    img: `${process.env.PUBLIC_URL}/images/training-workshop.png`,
    title: 'Technical Training',
    desc: 'Comprehensive training programs to upskill your team with the latest technologies.',
    features: ['Custom curriculum', 'Hands-on workshops', 'Online & in-person', 'Certification prep'],
  },
  {
    img: `${process.env.PUBLIC_URL}/images/about-company.png`,
    title: 'Workforce Solutions',
    desc: 'End-to-end talent acquisition and workforce management for your organization.',
    features: ['Talent sourcing', 'Staff augmentation', 'HR consulting', 'Onboarding support'],
  },
];

function ServiceCard({ service }) {
  return (
    <div className="service-page-card">
      <div className="service-page-img">
        <img src={service.img} alt={service.title} loading="lazy" />
      </div>
      <div className="service-page-body">
        <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: '0.75rem', color: 'var(--secondary)' }}>{service.title}</h3>
        <p style={{ color: 'var(--text-light)', fontSize: '0.9rem', marginBottom: '0.75rem' }}>{service.desc}</p>
        <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
          {service.features.map(f => (
            <li key={f} style={{ fontSize: '0.875rem', color: 'var(--text-light)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span style={{ color: 'var(--success)', fontWeight: 700 }}>✓</span>{f}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function Services() {
  return (
    <>
      <div className="page-hero">
        <h1>Our Services</h1>
        <p>Comprehensive IT and business solutions tailored to your unique needs.</p>
      </div>

      <section className="section section-alt">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">IT Services</span>
            <h2>Technology Solutions</h2>
            <p>Cutting-edge digital solutions to power your business forward.</p>
          </div>
          <div className="grid-3">
            {itServices.map(s => <ServiceCard service={s} key={s.title} />)}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Business Services</span>
            <h2>Business Growth Solutions</h2>
            <p>Strategic services to help your organization grow and succeed.</p>
          </div>
          <div className="grid-3">
            {bizServices.map(s => <ServiceCard service={s} key={s.title} />)}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">How We Work</span>
            <h2>Our Process</h2>
          </div>
          <div className="grid-3" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))' }}>
            {[
              { step: '01', title: 'Discovery', desc: 'We understand your goals, challenges, and requirements.' },
              { step: '02', title: 'Planning', desc: 'We create a detailed roadmap and project plan.' },
              { step: '03', title: 'Execution', desc: 'Our team builds and delivers with precision.' },
              { step: '04', title: 'Support', desc: 'Ongoing support and optimization after delivery.' },
            ].map(p => (
              <div className="card" key={p.step} style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--primary)', marginBottom: '0.75rem' }}>{p.step}</div>
                <h3 style={{ fontWeight: 700, marginBottom: '0.5rem' }}>{p.title}</h3>
                <p style={{ color: 'var(--text-light)', fontSize: '0.9rem' }}>{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
