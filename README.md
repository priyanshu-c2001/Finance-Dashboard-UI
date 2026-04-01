# Architect Finance — Precision Transparency

A premium, interactive **Finance Dashboard UI** built with React and Vite, featuring role-based access control, rich data visualizations, dark mode, and export functionality.

![Dashboard Preview](https://img.shields.io/badge/React-18-blue?style=flat-square&logo=react) ![Vite](https://img.shields.io/badge/Vite-Latest-646CFF?style=flat-square&logo=vite) ![Chart.js](https://img.shields.io/badge/Chart.js-4-FF6384?style=flat-square&logo=chartdotjs)

---

## ✨ Features Overview

### 1. Dashboard Overview
- **Summary Cards**: Total Balance (hero card with gradient), Income, and Expenses with trend indicators
- **Balance Trend**: Interactive line chart (Chart.js) showing 30-day balance trajectory
- **Spending by Category**: Donut chart visualizing expense breakdown across categories
- **Recent Transactions**: Quick-view table of latest 5 transactions with status badges

### 2. Transactions Section
- **Full Transaction Table**: Paginated list with Date, Description, Category, Type, Amount
- **Filtering**: By type (All/Income/Expense), category dropdown, and time period
- **Search**: Real-time search by description
- **CRUD Operations**: Add, edit, and delete transactions (Admin only)
- **Export**: Download as CSV or JSON
- **Insight Cards**: Net Cash Flow, Category Concentration, Audit Status

### 3. Role-Based UI (RBAC)
- **Admin Mode**: Full access — add/edit/delete transactions, export data, manage settings
- **Viewer Mode**: Read-only — action buttons hidden, "Add Transaction" removed
- **Role Switching**: Toggle between roles in the Settings/Profile page
- **Persistent**: Role selection saved to localStorage

### 4. Insights Section
- **KPI Cards**: Highest spending category, Saving Rate (%), Top Merchant
- **Income vs. Expenses**: 6-month grouped bar chart comparison
- **AI-Style Observations**: Smart insights on spending habits, subscriptions, utility trends
- **Smart Prediction**: Savings trajectory forecast
- **Bottom Stats**: Cash Flow Velocity, Budget Adherence (%), Download Report

### 5. Settings Page
- **Profile Information**: Name, email, avatar
- **Role Management**: Visual card-based Admin/Viewer selection
- **Visual Theme**: Light/Dark mode toggle
- **Currency Selection**: USD, EUR, GBP, INR
- **Notifications**: Email alerts and weekly report toggles

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| **React 18** | UI framework with hooks |
| **Vite** | Lightning-fast build tooling |
| **Chart.js + react-chartjs-2** | Data visualizations (line, donut, bar charts) |
| **Lucide React** | Consistent, lightweight icon set |
| **Vanilla CSS** | Full design system with CSS custom properties |
| **React Context + useReducer** | Centralized state management |
| **localStorage** | Data persistence across sessions |

---

## 📁 Project Structure

```
src/
├── components/
│   └── layout/
│       ├── Sidebar.jsx / .css      # Navigation sidebar
│       └── TopBar.jsx / .css       # Top header bar
├── context/
│   └── AppContext.jsx              # Global state (transactions, role, theme, filters)
├── data/
│   └── mockData.js                 # 60+ realistic transactions & chart data
├── pages/
│   ├── Dashboard.jsx / .css        # Main dashboard with charts
│   ├── Transactions.jsx / .css     # Transaction management
│   ├── Insights.jsx / .css         # Analytics & observations
│   └── Settings.jsx / .css         # Profile & preferences
├── utils/
│   ├── calculations.js             # Financial aggregations & filters
│   ├── formatters.js               # Currency, date, percentage formatting
│   └── export.js                   # CSV/JSON export logic
├── App.jsx                         # Root component & page routing
├── index.css                       # Design system & global styles
└── main.jsx                        # Entry point
```

---

## 🚀 Setup Instructions

### Prerequisites
- **Node.js** (v18 or later)
- **npm** (v9 or later)

### Installation

```bash
# 1. Clone the repository
git clone <repository-url>
cd "Finance Dashboard UI"

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

The app will be available at `http://localhost:5173`.

### Production Build

```bash
npm run build
npm run preview
```

---

## 🎨 Design Approach

### Design System
The entire UI is powered by **CSS Custom Properties** (CSS Variables) defined in `index.css`:
- **Color Palette**: Primary blue (#3354F4), semantic success/danger/warning colors
- **Dark Mode**: Full theme via `[data-theme="dark"]` attribute selector
- **Typography**: Inter font family from Google Fonts
- **Spacing & Borders**: Consistent radius, shadow, and spacing tokens
- **Transitions**: Defined timing functions for smooth animations

### Layout
- **Fixed Sidebar**: 220px navigation rail with active state indicators
- **Sticky Top Bar**: Search, notifications, and user profile
- **Responsive**: Adapts to mobile with collapsible sidebar and stacked layouts

### Interactions
- Page transitions with fade-in animations
- Hover effects on cards, buttons, and table rows
- Smooth chart tooltips and hover states
- Modal with backdrop blur for adding/editing transactions

---

## 🔐 State Management

The app uses **React Context + useReducer** pattern (in `src/context/AppContext.jsx`):

| State Slice | Description |
|---|---|
| `transactions` | Array of 60+ transaction objects |
| `role` | Current user role (`admin` / `viewer`) |
| `theme` | Light or dark mode |
| `filters` | Active filters (type, category, period, search) |
| `notifications` | Email and weekly report preferences |
| `currency` | Selected base currency |

All state is **persisted to localStorage** and restored on page reload.

---

## 📊 Data Architecture

### Transaction Object
```javascript
{
  id: 1,
  date: '2023-10-24',
  description: 'Monthly Salary — Architect Finance',
  category: 'income',
  type: 'income',  // 'income' | 'expense'
  amount: 8450.00,
  status: 'completed'
}
```

### Categories
Housing, Food, Transport, Entertainment, Shopping, Utilities, Healthcare, Subscriptions, Income, Investment — each with unique icons and colors.

---

## 🌙 Optional Enhancements (Implemented)

- ✅ **Dark Mode** — Toggle in Settings, persisted to localStorage
- ✅ **Data Persistence** — All state saved to localStorage
- ✅ **Animations & Transitions** — Page transitions, hover effects, chart animations
- ✅ **Export Functionality** — Download transactions as CSV or JSON
- ✅ **Advanced Filtering** — Multi-criteria filtering with search
- ✅ **Empty State Handling** — Graceful UI when no data matches filters
- ✅ **Responsive Design** — Works on desktop, tablet, and mobile

---

## 📝 Assumptions & Notes

1. All data is **mock/static** — no backend or API integration
2. RBAC is **simulated on the frontend** — role switching is instantaneous
3. Financial calculations use the mock transaction data set
4. The app is designed for **evaluation purposes** and demonstrates frontend architecture thinking
5. Chart data and balance trends are pre-computed for realistic visualization

---

## 📄 License

This project was created as a frontend development assignment submission.
