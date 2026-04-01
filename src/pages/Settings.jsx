import { useApp } from '../context/AppContext';
import { USER_PROFILE } from '../data/mockData';
import {
  Shield, Eye, Info, Sun, Moon,
} from 'lucide-react';
import './Settings.css';

const Settings = () => {
  const { state, dispatch } = useApp();
  const { role, theme, notifications, currency } = state;

  return (
    <div className="settings" id="settings-page">
      {/* ─── Profile Information ─────────────────────────── */}
      <section className="settings__section">
        <div className="settings__section-header">
          <h2 className="settings__section-title">Profile Information</h2>
          <p className="settings__section-desc">
            Update your personal details and how you appear to other members of the organization.
          </p>
        </div>
        <div className="card settings__profile-card" id="profile-card">
          <div className="settings__avatar-row">
            <div className="settings__avatar">
              <svg width="72" height="72" viewBox="0 0 72 72" fill="none">
                <circle cx="36" cy="36" r="36" fill="#E8ECFF"/>
                <circle cx="36" cy="28" r="12" fill="#3354F4"/>
                <path d="M12 64C12 50.8 22.8 40 36 40C49.2 40 60 50.8 60 64" fill="#3354F4" opacity="0.4"/>
              </svg>
            </div>
            <div>
              <h3 className="settings__profile-name">{USER_PROFILE.name}</h3>
              <p className="settings__profile-title">{USER_PROFILE.title}</p>
              <button className="btn btn--ghost settings__change-avatar">Change Avatar</button>
            </div>
          </div>
          <div className="form-row" style={{ marginTop: 24 }}>
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <input className="form-input" type="text" defaultValue={USER_PROFILE.name} id="settings-name" />
            </div>
            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input className="form-input" type="email" defaultValue={USER_PROFILE.email} id="settings-email" />
            </div>
          </div>
        </div>
      </section>

      {/* ─── Role Management ────────────────────────────── */}
      <section className="settings__section">
        <div className="settings__section-header">
          <h2 className="settings__section-title">Role Management</h2>
          <p className="settings__section-desc">
            Control your permissions within the platform. Roles define what actions you can perform on financial data.
          </p>
        </div>
        <div className="settings__roles" id="role-management">
          <div
            className={`card settings__role-card ${role === 'admin' ? 'settings__role-card--active' : ''}`}
            onClick={() => dispatch({ type: 'SET_ROLE', payload: 'admin' })}
            id="role-admin"
          >
            <div className="settings__role-radio">
              <div className={`settings__radio ${role === 'admin' ? 'settings__radio--checked' : ''}`} />
            </div>
            <div className="settings__role-icon settings__role-icon--admin">
              <Shield size={22} />
            </div>
            <h4 className="settings__role-name">Admin</h4>
            <p className="settings__role-desc">
              Full edit access. Modify transactions, manage users, and export sensitive data.
            </p>
          </div>

          <div
            className={`card settings__role-card ${role === 'viewer' ? 'settings__role-card--active' : ''}`}
            onClick={() => dispatch({ type: 'SET_ROLE', payload: 'viewer' })}
            id="role-viewer"
          >
            <div className="settings__role-radio">
              <div className={`settings__radio ${role === 'viewer' ? 'settings__radio--checked' : ''}`} />
            </div>
            <div className="settings__role-icon settings__role-icon--viewer">
              <Eye size={22} />
            </div>
            <h4 className="settings__role-name">Viewer</h4>
            <p className="settings__role-desc">
              Read-only access. Browse dashboards and view reports without editing rights.
            </p>
          </div>
        </div>

        <div className="settings__role-notice" id="role-notice">
          <Info size={18} />
          <span>
            Role changes may take up to 5 minutes to propagate across all financial nodes.
            Your current session will remain valid until the next refresh.
          </span>
        </div>
      </section>

      {/* ─── General Settings ───────────────────────────── */}
      <section className="settings__section">
        <div className="settings__section-header">
          <h2 className="settings__section-title">General Settings</h2>
          <p className="settings__section-desc">
            Configure the core behavior of your workspace including currency localization and visual themes.
          </p>
        </div>
        <div className="card settings__general" id="general-settings">
          {/* Currency */}
          <div className="settings__row">
            <div>
              <h4 className="settings__row-title">Base Currency</h4>
              <p className="settings__row-desc">Used for all aggregate portfolio calculations.</p>
            </div>
            <select
              className="select"
              value={currency}
              onChange={e => dispatch({ type: 'SET_CURRENCY', payload: e.target.value })}
              id="currency-select"
            >
              <option value="USD">USD - US Dollar ($)</option>
              <option value="EUR">EUR - Euro (€)</option>
              <option value="GBP">GBP - British Pound (£)</option>
              <option value="INR">INR - Indian Rupee (₹)</option>
            </select>
          </div>

          <div className="settings__divider" />

          {/* Theme */}
          <div className="settings__row">
            <div>
              <h4 className="settings__row-title">Visual Theme</h4>
              <p className="settings__row-desc">Switch between light and dark modes.</p>
            </div>
            <div className="toggle-group" id="theme-toggle">
              <button
                className={`toggle-group__btn ${theme === 'light' ? 'toggle-group__btn--active' : ''}`}
                onClick={() => dispatch({ type: 'SET_THEME', payload: 'light' })}
              >
                <Sun size={14} style={{ marginRight: 4 }} /> Light
              </button>
              <button
                className={`toggle-group__btn ${theme === 'dark' ? 'toggle-group__btn--active' : ''}`}
                onClick={() => dispatch({ type: 'SET_THEME', payload: 'dark' })}
              >
                <Moon size={14} style={{ marginRight: 4 }} /> Dark
              </button>
            </div>
          </div>

          <div className="settings__divider" />

          {/* Notifications */}
          <div className="settings__row">
            <div className="settings__notification-group">
              <h4 className="settings__row-title">Notifications</h4>
              <div className="settings__notification-item">
                <span>📧 Transaction alerts via email</span>
                <label className="switch" id="notif-email-toggle">
                  <input
                    type="checkbox"
                    checked={notifications.email}
                    onChange={e => dispatch({ type: 'SET_NOTIFICATIONS', payload: { email: e.target.checked } })}
                  />
                  <span className="switch__slider" />
                </label>
              </div>
              <div className="settings__notification-item">
                <span>📊 Weekly insight reports</span>
                <label className="switch" id="notif-weekly-toggle">
                  <input
                    type="checkbox"
                    checked={notifications.weekly}
                    onChange={e => dispatch({ type: 'SET_NOTIFICATIONS', payload: { weekly: e.target.checked } })}
                  />
                  <span className="switch__slider" />
                </label>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Save/Discard ───────────────────────────────── */}
      <div className="settings__footer" id="settings-footer">
        <button className="btn btn--secondary">Discard Changes</button>
        <button className="btn btn--primary" id="save-preferences-btn">Save Preferences</button>
      </div>
    </div>
  );
};

export default Settings;
