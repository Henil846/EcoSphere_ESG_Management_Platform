import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import useAuthStore from '../../store/authStore';
import loginHero from '../../assets/login-hero.png';
import './Auth.css';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const { login, isLoading, error, clearError } = useAuthStore();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    clearError();
    const result = await login({ email, password });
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
        </nav>
      </header>


      <main className="auth-content">
        <div className="auth-content__inner">

          <div className="auth-hero auth-hero--login">
            <div className="auth-hero__float">
              <img
                src={loginHero}
                alt="ESG sustainability globe with clean energy"
                className="auth-hero__img"
              />
            </div>
          </div>


          <div className="auth-form-section auth-fadein">
            <h1 className="auth-title">Welcome back.</h1>
            <p className="auth-tagline">Enterprise ESG Platform</p>

            <form className="auth-form" onSubmit={handleSubmit}>

              <div className="auth-field">
                <div className="auth-field__label-row">
                  <label className="auth-field__label" htmlFor="login-email">
                    Email
                  </label>
                </div>
                <div className="auth-field__input-wrap">
                  <input
                    id="login-email"
                    className="auth-field__input"
                    type="email"
                    placeholder="name@domain.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    autoComplete="email"
                  />
                </div>
              </div>


              <div className="auth-field">
                <div className="auth-field__label-row">
                  <label className="auth-field__label" htmlFor="login-password">
                    Password
                  </label>
                  <button type="button" className="auth-field__recover">
                    Recover
                  </button>
                </div>
                <div className="auth-field__input-wrap">
                  <input
                    id="login-password"
                    className="auth-field__input"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    autoComplete="current-password"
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


              <div className="auth-actions">
                <button
                  type="submit"
                  className="auth-btn-primary"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <span className="auth-spinner" />
                  ) : (
                    <>
                      Enter EcoSphere
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                      </svg>
                    </>
                  )}
                </button>

                <Link to="/signup" className="auth-btn-secondary">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M18 7.5v3m0 0v3m0-3h3m-3 0h-3m-2.25-4.125a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0ZM3 19.235v-.11a6.375 6.375 0 0 1 12.75 0v.109A12.318 12.318 0 0 1 9.374 21c-2.331 0-4.512-.645-6.374-1.766Z" />
                  </svg>
                  Sign Up
                </Link>
              </div>
            </form>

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
