import { Link } from 'react-router-dom';
import Logo from '../components/Logo';

const services = [
  { img: `${process.env.PUBLIC_URL}/images/web-development.png`, title: 'Web Development', desc: 'Modern, responsive websites and web applications built with cutting-edge technologies.' },
  { img: `${process.env.PUBLIC_URL}/images/app-development.png`, title: 'App Development', desc: 'Native and cross-platform mobile applications for iOS and Android.' },
  { img: `${process.env.PUBLIC_URL}/images/api-services.png`, title: 'API Services', desc: 'Robust RESTful APIs and microservices architecture for seamless integrations.' },
  { img: `${process.env.PUBLIC_URL}/images/business-consulting.png`, title: 'Business Consulting', desc: 'Strategic guidance to optimize your business processes and drive growth.' },
  { img: `${process.env.PUBLIC_URL}/images/training-workshop.png`, title: 'Technical Training', desc: 'Comprehensive training programs to upskill your team with the latest technologies.' },
];

const testimonials = [
  { quote: 'Designzo transformed our digital presence completely. Their team delivered beyond expectations.', name: 'Robert Chen', role: 'CEO, TechVentures Inc.', initials: 'RC' },
  { quote: 'The training program they provided upskilled our entire development team in just 3 months.', name: 'Amanda Foster', role: 'CTO, DataFlow Systems', initials: 'AF' },
  { quote: 'Outstanding consulting services. They helped us streamline operations and cut costs by 30%.', name: 'Marcus Williams', role: 'Director, GlobalOps Ltd.', initials: 'MW' },
];

export default function Home() {
  return (
    <>
      {/* Hero with background image */}
      <section className="hero hero-with-image">
        <div className="hero-bg-image" style={{ backgroundImage: 'url(${process.env.PUBLIC_URL}/images/hero-team.png)' }} />
        <div className="hero-overlay" />
        <div style={{ position: 'relative', zIndex: 2 }}>
          <div className="hero-badge">🚀 Trusted by 50+ Companies Worldwide</div>
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1.5rem' }}>
            <Logo size="lg" theme="white" />
          </div>
          <h1>
            We Design. We Build.<br />
            <span>We Deliver Results.</span>
          </h1>
          <p>Designzo is a full-service digital agency crafting stunning websites, powerful apps, and bold brand identities that grow your business.</p>
          <div className="hero-btns">
            <Link to="/services" className="btn btn-primary btn-glow">Transform Your Ideas</Link>
            <Link to="/contact" className="btn btn-outline" style={{ color: 'white', borderColor: 'rgba(255,255,255,0.4)' }}>Free Consultation</Link>
          </div>
          <div className="hero-stats">
            {[['50+', 'Happy Clients'], ['200+', 'Projects Done'], ['8+', 'Years Experience'], ['15+', 'Team Members']].map(([num, label]) => (
              <div className="hero-stat" key={label}>
                <div className="num">{num}</div>
                <div className="label">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Preview with images */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">What We Do</span>
            <h2>Comprehensive Business Solutions</h2>
            <p>From digital transformation to workforce development, we cover every aspect of your business needs.</p>
          </div>
          <div className="services-image-grid">
            {services.map(s => (
              <div className="service-image-card" key={s.title}>
                <div className="service-img-wrap">
                  <img src={s.img} alt={s.title} loading="lazy" />
                  <div className="service-img-overlay" />
                </div>
                <div className="service-image-content">
                  <h3>{s.title}</h3>
                  <p>{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: '2.5rem' }}>
            <Link to="/services" className="btn btn-primary btn-glow">View All Services</Link>
          </div>
        </div>
      </section>

      {/* Why Us */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Why Choose Us</span>
            <h2>Built for Modern Businesses</h2>
          </div>
          <div className="grid-3">
            {[
              { icon: '⚡', title: 'Fast Delivery', desc: 'We deliver projects on time without compromising quality.' },
              { icon: '🔒', title: 'Secure & Reliable', desc: 'Enterprise-grade security built into every solution we create.' },
              { icon: '🎯', title: 'Results Driven', desc: 'Our solutions are designed to deliver measurable business outcomes.' },
            ].map(item => (
              <div className="card why-card" key={item.title} style={{ textAlign: 'center' }}>
                <div className="why-icon">{item.icon}</div>
                <h3 style={{ fontWeight: 700, marginBottom: '0.5rem' }}>{item.title}</h3>
                <p style={{ color: 'var(--text-light)', fontSize: '0.9rem' }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Preview with image */}
      <section className="section section-alt">
        <div className="container">
          <div className="about-preview">
            <div className="about-preview-image">
              <img src={`${process.env.PUBLIC_URL}/images/about-company.png`} alt="Our creative office space" loading="lazy" />
            </div>
            <div className="about-preview-content">
              <span className="section-tag">About Designzo</span>
              <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.5rem)', fontWeight: 800, margin: '1rem 0 1.25rem', color: 'var(--secondary)' }}>
                Crafting Digital Experiences Since 2016
              </h2>
              <p style={{ color: 'var(--text-light)', marginBottom: '1rem', lineHeight: 1.8 }}>
                We are a full-service digital agency dedicated to transforming brands through innovative design, web development, and strategic digital solutions.
              </p>
              <div className="about-mini-stats">
                {[['50+', 'Clients'], ['200+', 'Projects'], ['15+', 'Team'], ['98%', 'Satisfaction']].map(([n, l]) => (
                  <div className="about-mini-stat" key={l}>
                    <div className="about-mini-num">{n}</div>
                    <div className="about-mini-label">{l}</div>
                  </div>
                ))}
              </div>
              <Link to="/about" className="btn btn-primary" style={{ marginTop: '1.5rem' }}>Learn More About Us</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Testimonials</span>
            <h2>What Our Clients Say</h2>
          </div>
          <div className="grid-3">
            {testimonials.map(t => (
              <div className="testimonial-card" key={t.name}>
                <div className="quote">"</div>
                <p>{t.quote}</p>
                <div className="testimonial-author">
                  <div className="avatar">{t.initials}</div>
                  <div>
                    <div className="name">{t.name}</div>
                    <div className="role">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="cta-banner">
        <div className="container">
          <h2>
            Ready to Transform Your Business?
          </h2>
          <p>
            Let's discuss how Designzo can help you achieve your goals.
          </p>
          <Link to="/contact" className="btn btn-white btn-glow-white">Get Free Consultation</Link>
        </div>
      </section>
    </>
  );
}
