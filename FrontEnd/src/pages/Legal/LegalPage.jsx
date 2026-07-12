import { Link, useLocation } from 'react-router-dom';
import './Legal.css';

const pages = {
  '/privacy': {
    label: 'Privacy Policy',
    title: 'Privacy Policy.',
    lastUpdated: 'July 12, 2026',
    sections: [
      {
        heading: 'Information We Collect',
        content: 'We collect information you provide directly to us, such as your name, email address, organization name, and any ESG data you submit to the platform. We also automatically collect certain technical information when you access our services, including IP address, browser type, and usage patterns.',
      },
      {
        heading: 'How We Use Your Information',
        content: 'We use the information we collect to provide, maintain, and improve our ESG management services, process your transactions, send you technical notices and support messages, and respond to your comments and questions. Your ESG data is used exclusively for generating reports and analytics within your workspace.',
      },
      {
        heading: 'Data Sharing & Disclosure',
        content: 'We do not sell, trade, or rent your personal information to third parties. We may share information with service providers who perform services on our behalf, when required by law, or to protect the rights and safety of EcoSphere and our users.',
      },
      {
        heading: 'Data Retention',
        content: 'We retain your personal information for as long as your account is active or as needed to provide you services. ESG reporting data is retained according to your organization\'s data retention settings and applicable regulatory requirements.',
      },
      {
        heading: 'Data Security',
        content: 'We implement industry-standard security measures including encryption at rest and in transit, regular security audits, and access controls. All data is stored in SOC 2 Type II compliant infrastructure.',
      },
      {
        heading: 'Your Rights',
        content: 'You have the right to access, correct, or delete your personal data. You may also request data portability or object to processing. To exercise these rights, contact us at privacy@ecosphere.io.',
      },
      {
        heading: 'Cookies',
        content: 'We use essential cookies to maintain your session and preferences. Analytics cookies are used only with your consent to help us improve the platform. You can manage cookie preferences in your browser settings.',
      },
      {
        heading: 'Contact Us',
        content: 'For questions about this Privacy Policy, contact our Data Protection Officer at hdpatel846@gmail.com or write to: EcoSphere Inc., 548 Market St, San Francisco, CA 94104.',
      },
    ],
  },
  '/terms': {
    label: 'Terms of Service',
    title: 'Terms of Service.',
    lastUpdated: 'July 12, 2026',
    sections: [
      {
        heading: 'Acceptance of Terms',
        content: 'By accessing or using EcoSphere\'s services, you agree to be bound by these Terms of Service. If you are using the services on behalf of an organization, you represent that you have the authority to bind that organization to these terms.',
      },
      {
        heading: 'Description of Services',
        content: 'EcoSphere provides an enterprise ESG (Environmental, Social, and Governance) management platform including data collection, analytics, reporting, and compliance tools. Services are provided on a subscription basis as described in your service agreement.',
      },
      {
        heading: 'Account Responsibilities',
        content: 'You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account. You must notify us immediately of any unauthorized use. You agree to provide accurate and complete information when creating your account.',
      },
      {
        heading: 'Acceptable Use',
        content: 'You agree not to misuse the services, attempt to gain unauthorized access, interfere with other users, or use the platform for any illegal purpose. You must not upload malicious code or attempt to reverse-engineer any part of the service.',
      },
      {
        heading: 'Intellectual Property',
        content: 'EcoSphere and its licensors own all rights to the platform, including software, designs, and documentation. Your ESG data remains your property. You grant us a limited license to process your data solely to provide the services.',
      },
      {
        heading: 'Service Level Agreement',
        content: 'We commit to 99.9% uptime for enterprise plans. Scheduled maintenance windows will be communicated at least 48 hours in advance. Service credits may be issued for downtime exceeding the SLA commitment.',
      },
      {
        heading: 'Limitation of Liability',
        content: 'EcoSphere\'s liability is limited to the amount you paid for the services in the 12 months preceding the claim. We are not liable for indirect, incidental, or consequential damages arising from your use of the services.',
      },
      {
        heading: 'Termination',
        content: 'Either party may terminate the agreement with 30 days\' written notice. Upon termination, you may export your data within 30 days. After this period, your data will be securely deleted in accordance with our data retention policies.',
      },
    ],
  },
  '/security': {
    label: 'Security',
    title: 'Security.',
    lastUpdated: 'July 12, 2026',
    sections: [
      {
        heading: 'Infrastructure Security',
        content: 'EcoSphere runs on enterprise-grade cloud infrastructure with SOC 2 Type II certification. Our systems are hosted in geographically distributed data centers with redundant power, cooling, and network connectivity, ensuring 99.9% uptime.',
      },
      {
        heading: 'Data Encryption',
        content: 'All data is encrypted at rest using AES-256 encryption and in transit using TLS 1.3. Database backups are encrypted and stored in separate availability zones. Encryption keys are managed through a hardware security module (HSM).',
      },
      {
        heading: 'Access Controls',
        content: 'We implement role-based access control (RBAC) with the principle of least privilege. Multi-factor authentication is available for all accounts and required for administrative access. All access is logged and auditable.',
      },
      {
        heading: 'Security Monitoring',
        content: 'Our security operations team monitors systems 24/7 using intrusion detection systems, log analysis, and anomaly detection. We employ automated vulnerability scanning and penetration testing by independent security firms quarterly.',
      },
      {
        heading: 'Incident Response',
        content: 'We maintain a comprehensive incident response plan with defined escalation procedures. In the event of a security incident, affected customers are notified within 72 hours. Post-incident reviews are conducted to prevent recurrence.',
      },
      {
        heading: 'Compliance & Certifications',
        content: 'EcoSphere maintains SOC 2 Type II, ISO 27001, and GDPR compliance. We undergo annual independent audits and provide compliance reports to enterprise customers upon request.',
      },
      {
        heading: 'Secure Development',
        content: 'Our engineering team follows secure development lifecycle (SDLC) practices including code reviews, static analysis, dependency scanning, and automated security testing in CI/CD pipelines.',
      },
      {
        heading: 'Responsible Disclosure',
        content: 'We welcome security researchers to report vulnerabilities through our responsible disclosure program. Please email hdpatel846@gmail.com with details. We commit to acknowledging reports within 24 hours and providing updates within 5 business days.',
      },
    ],
  },
};

export default function LegalPage() {
  const location = useLocation();
  const page = pages[location.pathname] || pages['/privacy'];

  return (
    <div className="legal-page">

      <header className="legal-header">
        <div className="legal-header__brand">
          <Link to="/" className="legal-header__logo">
            <svg className="legal-header__logo-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.5"/>
              <path d="M12 2C12 2 8 6 8 12C8 18 12 22 12 22" stroke="currentColor" strokeWidth="1.5"/>
              <path d="M12 2C12 2 16 6 16 12C16 18 12 22 12 22" stroke="currentColor" strokeWidth="1.5"/>
              <path d="M3 9H21" stroke="currentColor" strokeWidth="1.5"/>
              <path d="M3 15H21" stroke="currentColor" strokeWidth="1.5"/>
            </svg>
            EcoSphere
          </Link>
          <span className="legal-header__tagline">Enterprise ESG Platform</span>
        </div>
        <nav className="legal-header__nav">
          <Link to="/help" className="legal-header__link">Help</Link>
          <Link to="/login" className="legal-header__link">Sign In</Link>
        </nav>
      </header>


      <main className="legal-content">
        <div className="legal-content__inner">
          <div className="legal-meta">
            <span className="legal-meta__label">{page.label}</span>
            <span className="legal-meta__date">Last updated: {page.lastUpdated}</span>
          </div>
          <h1 className="legal-title">{page.title}</h1>

          <div className="legal-sections">
            {page.sections.map((section, i) => (
              <div key={i} className="legal-section">
                <h2 className="legal-section__heading">
                  <span className="legal-section__number">{String(i + 1).padStart(2, '0')}</span>
                  {section.heading}
                </h2>
                <p className="legal-section__content">{section.content}</p>
              </div>
            ))}
          </div>
        </div>
      </main>


      <footer className="legal-footer">
        <span className="legal-footer__copy">
          © 2024 EcoSphere — Enterprise ESG Platform.
        </span>
        <div className="legal-footer__links">
          <Link to="/privacy" className="legal-footer__link">Privacy Policy</Link>
          <Link to="/terms" className="legal-footer__link">Terms of Service</Link>
          <Link to="/security" className="legal-footer__link">Security</Link>
        </div>
      </footer>
    </div>
  );
}
