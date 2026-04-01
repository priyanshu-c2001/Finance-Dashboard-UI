import { useApp } from '../../context/AppContext';
import {
  LayoutDashboard,
  Receipt,
  Sparkles,
  Settings,
  User,
  LogOut,
} from 'lucide-react';
import './Sidebar.css';

const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'transactions', label: 'Transactions', icon: Receipt },
  { id: 'insights', label: 'Insights', icon: Sparkles },
];

const Sidebar = () => {
  const { state, dispatch } = useApp();
  const { activePage } = state;

  const navigate = (page) => dispatch({ type: 'SET_PAGE', payload: page });

  return (
    <aside className="sidebar" id="sidebar">
      {/* Logo */}
      <div className="sidebar__logo">
        <div className="sidebar__logo-icon">
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
            <path d="M14 2L26 8V20L14 26L2 20V8L14 2Z" fill="#3354F4" opacity="0.9"/>
            <path d="M14 8L20 11V17L14 20L8 17V11L14 8Z" fill="white"/>
          </svg>
        </div>
        <div className="sidebar__logo-text">
          <span className="sidebar__logo-title">Architect Finance</span>
          <span className="sidebar__logo-sub">PRECISION TRANSPARENCY</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="sidebar__nav">
        {navItems.map(item => (
          <button
            key={item.id}
            id={`nav-${item.id}`}
            className={`sidebar__item ${activePage === item.id ? 'sidebar__item--active' : ''}`}
            onClick={() => navigate(item.id)}
          >
            <item.icon size={20} />
            <span>{item.label}</span>
          </button>
        ))}
      </nav>

      {/* Bottom */}
      <div className="sidebar__bottom">
        <button
          id="nav-settings"
          className={`sidebar__item ${activePage === 'settings' ? 'sidebar__item--active' : ''}`}
          onClick={() => navigate('settings')}
        >
          <User size={20} />
          <span>Profile</span>
        </button>
        <button className="sidebar__item sidebar__item--logout" id="nav-logout">
          <LogOut size={20} />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
