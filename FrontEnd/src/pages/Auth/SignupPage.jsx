import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import useAuthStore from '../../store/authStore';
import signupHero from '../../assets/signup-hero.png';
import './Auth.css';

export default function SignupPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const { register, isLoading, error, clearError } = useAuthStore();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    clearError();
    const result = await register({ name, email, password });
    if (result.success) {
      navigate('/dashboard');
    }
  };

  return (
    <div className="auth-page">

      <header className="auth-header">
        <div className="auth-header__brand">
          <Link to="/" className="auth-header__logo">
            <svg className="auth-header__logo-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.5"/>
              <path d="M12 2C12 2 8 6 8 12C8 18 12 22 12 22" stroke="currentColor" strokeWidth="1.5"/>
              <path d="M12 2C12 2 16 6 16 12C16 18 12 22 12 22" stroke="currentColor" strokeWidth="1.5"/>
              <path d="M3 9H21" stroke="currentColor" strokeWidth="1.5"/>
              <path d="M3 15H21" stroke="currentColor" strokeWidth="1.5"/>
            </svg>
            EcoSphere
          </Link>
          <span className="auth-header__tagline">Enterprise ESG Platform</span>
        </div>
        <nav className="auth-header__nav">
          <Link to="/help" className="auth-header__link">Help</Link>
          <Link to="/login" className="auth-header__link">Sign In</Link>
        </nav>
      </header>


      <main className="auth-content">
        <div className="auth-content__inner">

          <div className="auth-hero auth-hero--signup">
            <div className="auth-hero__float">
              <img
                src={signupHero}
                alt="ESG sustainability tree with renewable energy"
                className="auth-hero__img"
              />
            </div>
          </div>


          <div className="auth-form-section auth-fadein">
            <p className="auth-subtitle">
              <svg className="auth-subtitle__icon" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M8 1L10 5.5L15 6.2L11.5 9.5L12.4 14.5L8 12.1L3.6 14.5L4.5 9.5L1 6.2L6 5.5L8 1Z" fill="currentColor" opacity="0.6"/>
              </svg>
              Create your organization workspace
            </p>
            <h1 className="auth-title">
              Start your<br />ESG journey.
            </h1>

            <form className="auth-form" onSubmit={handleSubmit}>

              <div className="auth-field">
                <div className="auth-field__label-row">
                  <label className="auth-field__label" htmlFor="signup-name">
                    Full Name
                  </label>
                </div>
                <div className="auth-field__input-wrap">
                  <input
                    id="signup-name"
                    className="auth-field__input"
                    type="text"
                    placeholder="E.g. Julian Vossen"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    autoComplete="name"
                  />
                </div>
              </div>


              <div className="auth-field">
                <div className="auth-field__label-row">
                  <label className="auth-field__label" htmlFor="signup-email">
                    Email
                  </label>
                </div>
                <div className="auth-field__input-wrap">
                  <input
                    id="signup-email"
                    className="auth-field__input"
                    type="email"
                    placeholder="julian@enterprise.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    autoComplete="email"
                  />
                </div>
              </div>


              <div className="auth-field">
                <div className="auth-field__label-row">
                  <label className="auth-field__label" htmlFor="signup-password">
                    Password
                  </label>
                </div>
                <div className="auth-field__input-wrap">
                  <input
                    id="signup-password"
                    className="auth-field__input"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    minLength={6}
                    autoComplete="new-password"
                  />
                  <button
                    type="button"
                    className="auth-field__toggle"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? (
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 0 0 1.934 12c1.292 4.338 5.31 7.5 10.066 7.5.993 0 1.953-.138 2.863-.395M6.228 6.228A10.451 10.451 0 0 1 12 4.5c4.756 0 8.773 3.162 10.065 7.498a10.522 10.522 0 0 1-4.293 5.774M6.228 6.228 3 3m3.228 3.228 3.65 3.65m7.894 7.894L21 21m-3.228-3.228-3.65-3.65m0 0a3 3 0 1 0-4.243-4.243m4.242 4.242L9.88 9.88" />
                      </svg>
                    ) : (
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                      </svg>
                    )}
                  </button>
                </div>
              </div>


              {error && <div className="auth-error">{error}</div>}


              <p className="auth-terms">
                By continuing, you agree to our{' '}
                <Link to="/terms">Terms of Service</Link> and{' '}
                <Link to="/privacy">Privacy Policy</Link>.
              </p>


              <div className="auth-actions-row">
                <button
                  type="submit"
                  className="auth-btn-primary--inline"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <span className="auth-spinner" />
                  ) : (
                    'Create Workspace'
                  )}
                </button>
                <span className="auth-or">or</span>
                <Link to="/login" className="auth-sso-link">
                  ES Login
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" width="14" height="14">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                  </svg>
                </Link>
              </div>
            </form>


            <div className="auth-divider" />
            <p className="auth-bottom-text">
              Build a sustainable future with data-driven ESG intelligence for your enterprise.
            </p>
          </div>
        </div>
      </main>


      <footer className="auth-footer">
        <span className="auth-footer__copy">
          © 2024 EcoSphere — Enterprise ESG Platform.
        </span>
        <div className="auth-footer__links">
          <Link to="/privacy" className="auth-footer__link">Privacy Policy</Link>
          <Link to="/terms" className="auth-footer__link">Terms of Service</Link>
          <Link to="/security" className="auth-footer__link">Security</Link>
        </div>
      </footer>
    </div>
  );
}
