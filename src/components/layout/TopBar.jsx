import { useApp } from '../../context/AppContext';
import { Search, Bell, Settings, Menu } from 'lucide-react';
import './TopBar.css';

const PAGE_TITLES = {
  dashboard: 'The Financial Architect',
  transactions: 'Transactions',
  insights: 'Insights & Analysis',
  settings: 'Settings',
};

const PAGE_SUBTITLES = {
  transactions: 'Review and manage your financial narrative.',
  insights: '',
  settings: '',
};

const TopBar = ({ onMenuToggle }) => {
  const { state, dispatch } = useApp();
  const { activePage, role, filters } = state;

  const handleSearch = (e) => {
    dispatch({ type: 'SET_FILTERS', payload: { search: e.target.value } });
  };

  return (
    <header className="topbar" id="topbar">
      <div className="topbar__left">
        <button className="topbar__menu" onClick={onMenuToggle} id="menu-toggle">
          <Menu size={22} />
        </button>
        <h1 className="topbar__title">{PAGE_TITLES[activePage]}</h1>
      </div>

      <div className="topbar__center">
        <div className="topbar__search" id="search-bar">
          <Search size={18} className="topbar__search-icon" />
          <input
            type="text"
            placeholder={`Search ${activePage === 'insights' ? 'analytics' : 'by description'}...`}
            value={filters.search}
            onChange={handleSearch}
            className="topbar__search-input"
            id="search-input"
          />
        </div>
      </div>

      <div className="topbar__right">
        <button className="topbar__icon-btn" id="notifications-btn">
          <Bell size={20} />
          <span className="topbar__badge">3</span>
        </button>
        <button
          className="topbar__icon-btn"
          id="settings-btn"
          onClick={() => dispatch({ type: 'SET_PAGE', payload: 'settings' })}
        >
          <Settings size={20} />
        </button>
        <div className="topbar__user" id="user-profile">
          <div className="topbar__avatar">
            <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
              <circle cx="18" cy="18" r="18" fill="#E8ECFF"/>
              <circle cx="18" cy="14" r="6" fill="#3354F4"/>
              <path d="M6 32C6 25.4 11.4 20 18 20C24.6 20 30 25.4 30 32" fill="#3354F4" opacity="0.4"/>
            </svg>
          </div>
          <div className="topbar__user-info">
            <span className="topbar__user-name">
              {role === 'admin' ? 'Admin User' : 'Viewer'}
            </span>
            <span className={`topbar__role-badge topbar__role-badge--${role}`}>
              {role === 'admin' ? 'ADMIN' : 'VIEWER'}
            </span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default TopBar;
