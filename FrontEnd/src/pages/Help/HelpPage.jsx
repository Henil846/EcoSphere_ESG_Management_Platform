import { Link } from 'react-router-dom';
import './Help.css';

const faqs = [
  {
    q: 'What is EcoSphere?',
    a: 'EcoSphere is an enterprise-grade ESG (Environmental, Social, and Governance) management platform. It helps organizations track sustainability metrics, generate compliance reports, and make data-driven decisions for a more sustainable future.',
  },
  {
    q: 'How do I create an account?',
    a: 'Click the "Sign Up" button on the login page to create your organization workspace. You\'ll need your full name, corporate email, and a secure password (minimum 6 characters).',
  },
  {
    q: 'I forgot my password. How do I recover it?',
    a: 'On the login page, click the "Recover" link next to the password field. You\'ll receive a password reset link to your registered corporate email.',
  },
  {
    q: 'What ESG frameworks does EcoSphere support?',
    a: 'EcoSphere supports major ESG reporting frameworks including GRI (Global Reporting Initiative), SASB (Sustainability Accounting Standards Board), TCFD (Task Force on Climate-related Financial Disclosures), and CDP (Carbon Disclosure Project).',
  },
  {
    q: 'Can I invite team members to my workspace?',
    a: 'Yes. Once you\'re inside your dashboard, navigate to workspace settings to invite team members by email. You can assign roles such as Admin, Analyst, or Viewer.',
  },
  {
    q: 'Is my data secure?',
    a: 'Absolutely. EcoSphere uses end-to-end encryption, SOC 2 Type II compliant infrastructure, and regular security audits. All data is stored in enterprise-grade cloud infrastructure with 99.9% uptime SLA.',
  },
  {
    q: 'What browsers are supported?',
    a: 'EcoSphere supports the latest versions of Chrome, Firefox, Safari, and Microsoft Edge. We recommend using Chrome for the best experience.',
  },
  {
    q: 'How do I contact support?',
    a: 'You can reach our support team at hdpatel846@gmail.com or use the contact form below. Enterprise customers have access to dedicated support channels with priority response times.',
  },
];

export default function HelpPage() {
  return (
    <div className="help-page">

      <header className="help-header">
        <div className="help-header__brand">
          <Link to="/" className="help-header__logo">
            <svg className="help-header__logo-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.5"/>
              <path d="M12 2C12 2 8 6 8 12C8 18 12 22 12 22" stroke="currentColor" strokeWidth="1.5"/>
              <path d="M12 2C12 2 16 6 16 12C16 18 12 22 12 22" stroke="currentColor" strokeWidth="1.5"/>
              <path d="M3 9H21" stroke="currentColor" strokeWidth="1.5"/>
              <path d="M3 15H21" stroke="currentColor" strokeWidth="1.5"/>
            </svg>
            EcoSphere
          </Link>
          <span className="help-header__tagline">Enterprise ESG Platform</span>
        </div>
        <nav className="help-header__nav">
          <Link to="/login" className="help-header__link">Sign In</Link>
          <Link to="/signup" className="help-header__link">Sign Up</Link>
        </nav>
      </header>


      <section className="help-hero">
        <div className="help-hero__inner">
          <p className="help-hero__label">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10"/>
              <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/>
              <line x1="12" y1="17" x2="12.01" y2="17"/>
            </svg>
            Help Center
          </p>
          <h1 className="help-hero__title">How can we<br />help you?</h1>
          <p className="help-hero__desc">
            Find answers to common questions about EcoSphere, your account, and ESG reporting.
          </p>
        </div>
      </section>


      <section className="help-cards">
        <div className="help-cards__inner">
          <div className="help-card">
            <div className="help-card__icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/>
                <polyline points="10 17 15 12 10 7"/>
                <line x1="15" y1="12" x2="3" y2="12"/>
              </svg>
            </div>
            <h3 className="help-card__title">Getting Started</h3>
            <p className="help-card__text">Create your account, set up your workspace, and start tracking ESG metrics in minutes.</p>
          </div>
          <div className="help-card">
            <div className="help-card__icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
              </svg>
            </div>
            <h3 className="help-card__title">Account & Security</h3>
            <p className="help-card__text">Manage your profile, reset passwords, enable two-factor authentication, and configure access controls.</p>
          </div>
          <div className="help-card">
            <div className="help-card__icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="20" x2="18" y2="10"/>
                <line x1="12" y1="20" x2="12" y2="4"/>
                <line x1="6" y1="20" x2="6" y2="14"/>
              </svg>
            </div>
            <h3 className="help-card__title">ESG Reporting</h3>
            <p className="help-card__text">Learn about frameworks, data collection, automated reporting, and compliance dashboards.</p>
          </div>
        </div>
      </section>


      <section className="help-faq">
        <div className="help-faq__inner">
          <h2 className="help-faq__heading">Frequently Asked Questions</h2>
          <div className="help-faq__list">
            {faqs.map((item, i) => (
              <details key={i} className="help-faq__item">
                <summary className="help-faq__question">
                  {item.q}
                  <svg className="help-faq__chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="6 9 12 15 18 9"/>
                  </svg>
                </summary>
                <p className="help-faq__answer">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>


      <section className="help-contact">
        <div className="help-contact__inner">
          <div className="help-contact__info">
            <h2 className="help-contact__heading">Still need help?</h2>
            <p className="help-contact__text">
              Our support team is available Monday–Friday, 9 AM – 6 PM (UTC). Enterprise customers enjoy 24/7 dedicated support.
            </p>
            <div className="help-contact__channels">
              <div className="help-contact__channel">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                  <polyline points="22,6 12,13 2,6"/>
                </svg>
                <span>hdpatel846@gmail.com</span>
              </div>
              <div className="help-contact__channel">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                  <circle cx="12" cy="10" r="3"/>
                </svg>
                <span>San Francisco, CA</span>
              </div>
            </div>
          </div>
        </div>
      </section>


      <footer className="help-footer">
        <span className="help-footer__copy">
          © 2024 EcoSphere — Enterprise ESG Platform.
        </span>
        <div className="help-footer__links">
          <Link to="/privacy" className="help-footer__link">Privacy Policy</Link>
          <Link to="/terms" className="help-footer__link">Terms of Service</Link>
          <Link to="/security" className="help-footer__link">Security</Link>
        </div>
      </footer>
    </div>
  );
}
