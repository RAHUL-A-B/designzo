import { Link } from 'react-router-dom';
import Logo from './Logo';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <div style={{ marginBottom: '1rem' }}><Logo size="md" theme="white" /></div>
            <p>Your trusted partner in digital design, web development, and brand transformation. We craft experiences that convert.</p>
          </div>
          <div>
            <h4>Company</h4>
            <ul>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/services">Services</Link></li>
              <li><Link to="/clients">Our Clients</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h4>Services</h4>
            <ul>
              <li><a href="#web">Web Development</a></li>
              <li><a href="#app">App Development</a></li>
              <li><a href="#brand">Brand Design</a></li>
              <li><a href="#training">Training</a></li>
            </ul>
          </div>
          <div>
            <h4>Contact</h4>
            <ul>
              <li><a href="mailto:hello@designzo.io">hello@designzo.io</a></li>
              <li><a href="tel:+15551234567">+1 (555) 123-4567</a></li>
              <li><a href="#map">123 Creative Ave, CA 94025</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Designzo Digital Agency. All rights reserved.</span>
          <span>Built with React &amp; Django</span>
        </div>
      </div>
    </footer>
  );
}
