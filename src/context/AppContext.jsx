import { createContext, useContext, useReducer, useEffect } from 'react';
import { INITIAL_TRANSACTIONS } from '../data/mockData';

// ─── Initial State ─────────────────────────────────────────────────
const getInitialState = () => {
  const saved = localStorage.getItem('finDashState');
  if (saved) {
    try {
      const parsed = JSON.parse(saved);
      return {
        ...parsed,
        transactions: parsed.transactions || INITIAL_TRANSACTIONS,
      };
    } catch { /* ignore */ }
  }
  return {
    transactions: INITIAL_TRANSACTIONS,
    role: 'admin',       // 'admin' | 'viewer'
    theme: 'light',      // 'light' | 'dark'
    activePage: 'dashboard',
    filters: {
      type: 'all',
      category: 'all',
      period: 'all',
      search: '',
    },
    notifications: {
      email: true,
      weekly: false,
    },
    currency: 'USD',
  };
};

// ─── Reducer ────────────────────────────────────────────────────────
const reducer = (state, action) => {
  switch (action.type) {
    case 'SET_ROLE':
      return { ...state, role: action.payload };
    case 'SET_THEME':
      return { ...state, theme: action.payload };
    case 'SET_PAGE':
      return { ...state, activePage: action.payload };
    case 'SET_FILTERS':
      return { ...state, filters: { ...state.filters, ...action.payload } };
    case 'RESET_FILTERS':
      return { ...state, filters: { type: 'all', category: 'all', period: 'all', search: '' } };
    case 'ADD_TRANSACTION':
      return { ...state, transactions: [action.payload, ...state.transactions] };
    case 'EDIT_TRANSACTION':
      return {
        ...state,
        transactions: state.transactions.map(t =>
          t.id === action.payload.id ? { ...t, ...action.payload } : t
        ),
      };
    case 'DELETE_TRANSACTION':
      return {
        ...state,
        transactions: state.transactions.filter(t => t.id !== action.payload),
      };
    case 'SET_NOTIFICATIONS':
      return { ...state, notifications: { ...state.notifications, ...action.payload } };
    case 'SET_CURRENCY':
      return { ...state, currency: action.payload };
    default:
      return state;
  }
};

// ─── Context ────────────────────────────────────────────────────────
const AppContext = createContext(null);

export const AppProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, null, getInitialState);

  // Persist to localStorage
  useEffect(() => {
    localStorage.setItem('finDashState', JSON.stringify(state));
  }, [state]);

  // Apply theme to document
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', state.theme);
  }, [state.theme]);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be within AppProvider');
  return context;
};

export default AppContext;
