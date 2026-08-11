import React, { useState } from 'react';
import { useLoginAdminMutation } from '../../api/hook/useAdminAuth';

interface LoginScreenProps {
  onLoginSuccess: () => void;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({ onLoginSuccess }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [alert, setAlert] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  const loginMutation = useLoginAdminMutation();

  const isLoading = loginMutation.isPending;

  const showAlert = (type: 'success' | 'error', message: string) => {
    setAlert({ type, message });
    setTimeout(() => {
      setAlert(null);
    }, 4000);
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      showAlert('error', 'Please fill in both email and password.');
      return;
    }

    loginMutation.mutate(
      { email, password },
      {
        onSuccess: () => {
          showAlert('success', 'Authentication successful! Redirecting...');
          setTimeout(() => {
            onLoginSuccess();
          }, 500);
        },
        onError: (err: any) => {
          const errorMsg =
            err.response?.data?.message || err.message || 'Login failed. Please verify credentials.';
          showAlert('error', errorMsg);
        },
      }
    );
  };

  return (
    <div className="login-page-container">
      {/* Left Pane - Branding & Features */}
      <div className="login-left-pane">
        <div className="login-brand">
          <div className="login-brand-icon">
            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <rect width="18" height="14" x="3" y="6" rx="2" />
              <path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
              <line x1="8" x2="16" y1="11" y2="11" />
              <line x1="8" x2="16" y1="15" y2="15" />
            </svg>
          </div>
          <span className="login-brand-title">HRMS Platform Admin</span>
        </div>

        <div className="login-banner-content">
          <span className="login-banner-tag">Management Portal</span>
          <h1 className="login-banner-title">Control Platform Operations</h1>
          <p className="login-banner-text">
            Log in with your administrator email and password to manage multi-tenant corporate organizations, security settings, and system configurations.
          </p>
        </div>

        <div className="login-left-footer">
          <span>&copy; {new Date().getFullYear()} HRMS Core Ltd.</span>
          <span>Security Protocol v2.4</span>
        </div>
      </div>

      {/* Right Pane - Email / Password Login Form */}
      <div className="login-right-pane">
        <div className="login-card">
          <div className="login-card-header">
            <h2 className="login-card-title">Platform Admin Sign-In</h2>
            <p className="login-card-subtitle">
              Enter your corporate email address and password to access the portal.
            </p>
          </div>

          {alert && (
            <div className={`auth-alert-message ${alert.type}`}>
              {alert.type === 'success' ? (
                <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              ) : (
                <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              )}
              <span>{alert.message}</span>
            </div>
          )}

          <form onSubmit={handleLoginSubmit}>
            <div className="form-group-login">
              <label htmlFor="email">Email Address</label>
              <input
                type="email"
                id="email"
                className="phone-number-input"
                style={{ width: '100%', borderRadius: '10px' }}
                placeholder="admin@hrms.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                autoFocus
              />
            </div>

            <div className="form-group-login" style={{ marginTop: '16px' }}>
              <label htmlFor="password">Password</label>
              <div style={{ position: 'relative' }}>
                <input
                  type={showPassword ? 'text' : 'password'}
                  id="password"
                  className="phone-number-input"
                  style={{ width: '100%', borderRadius: '10px', paddingRight: '40px' }}
                  placeholder="Enter password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  style={{
                    position: 'absolute',
                    right: '12px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    background: 'none',
                    border: 'none',
                    color: '#64748b',
                    cursor: 'pointer',
                    fontSize: '12px',
                    fontWeight: 600
                  }}
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="btn-login-submit"
              style={{ marginTop: '24px' }}
              disabled={isLoading}
            >
              {isLoading ? 'Authenticating...' : 'Sign In to Platform'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
