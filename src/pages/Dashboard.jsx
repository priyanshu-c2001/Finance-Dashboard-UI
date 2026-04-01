import { useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { BALANCE_TREND, BALANCE_TREND_LABELS } from '../data/mockData';
import {
  calcTotalIncome,
  calcTotalExpenses,
  calcBalance,
  getSpendingByCategory,
} from '../utils/calculations';
import { formatCurrency, formatPercent } from '../utils/formatters';
import { Line, Doughnut } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  Filler,
  Tooltip,
  Legend,
} from 'chart.js';
import { TrendingUp, TrendingDown, ArrowRight } from 'lucide-react';
import './Dashboard.css';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  Filler,
  Tooltip,
  Legend
);

const Dashboard = () => {
  const { state, dispatch } = useApp();
  const { transactions } = state;

  const totalIncome = useMemo(() => calcTotalIncome(transactions), [transactions]);
  const totalExpenses = useMemo(() => calcTotalExpenses(transactions), [transactions]);
  const balance = useMemo(() => calcBalance(transactions), [transactions]);
  const spending = useMemo(() => getSpendingByCategory(transactions), [transactions]);

  const recentTx = useMemo(() =>
    [...transactions].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 5),
    [transactions]
  );

  // Line chart config
  const lineData = {
    labels: BALANCE_TREND_LABELS,
    datasets: [{
      data: BALANCE_TREND,
      borderColor: '#3354F4',
      backgroundColor: (ctx) => {
        const gradient = ctx.chart.ctx.createLinearGradient(0, 0, 0, 280);
        gradient.addColorStop(0, 'rgba(51, 84, 244, 0.15)');
        gradient.addColorStop(1, 'rgba(51, 84, 244, 0)');
        return gradient;
      },
      borderWidth: 2.5,
      pointRadius: 0,
      pointHoverRadius: 5,
      pointHoverBackgroundColor: '#3354F4',
      pointHoverBorderColor: '#fff',
      pointHoverBorderWidth: 2,
      fill: true,
      tension: 0.4,
    }],
  };

  const lineOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: '#0F172A',
        titleFont: { family: 'Inter', weight: '600' },
        bodyFont: { family: 'Inter' },
        padding: 12,
        borderColor: 'rgba(255,255,255,0.1)',
        borderWidth: 1,
        cornerRadius: 8,
        callbacks: {
          label: (ctx) => formatCurrency(ctx.raw),
        },
      },
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: {
          font: { size: 11, family: 'Inter' },
          color: '#94A3B8',
          maxTicksLimit: 6,
        },
        border: { display: false },
      },
      y: {
        grid: { color: 'rgba(0,0,0,0.04)' },
        ticks: {
          font: { size: 11, family: 'Inter' },
          color: '#94A3B8',
          callback: (v) => `$${(v / 1000).toFixed(0)}k`,
        },
        border: { display: false },
      },
    },
    interaction: {
      intersect: false,
      mode: 'index',
    },
  };

  // Donut chart config
  const donutData = {
    labels: spending.slice(0, 5).map(s => s.label),
    datasets: [{
      data: spending.slice(0, 5).map(s => s.amount),
      backgroundColor: spending.slice(0, 5).map(s => s.color),
      borderWidth: 0,
      hoverOffset: 6,
    }],
  };

  const donutOptions = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: '70%',
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: '#0F172A',
        titleFont: { family: 'Inter', weight: '600' },
        bodyFont: { family: 'Inter' },
        padding: 12,
        cornerRadius: 8,
        callbacks: {
          label: (ctx) => ` ${formatCurrency(ctx.raw)}`,
        },
      },
    },
  };

  return (
    <div className="dashboard" id="dashboard-page">
      {/* ─── Summary Cards ──────────────────────────────────── */}
      <div className="dashboard__summary">
        <div className="card card--gradient dashboard__balance-card" id="balance-card">
          <div className="card__label">TOTAL BALANCE</div>
          <div className="card__value" style={{ color: 'white', fontSize: '40px' }}>
            {formatCurrency(balance)}
          </div>
          <div className="dashboard__balance-row">
            <span className="dashboard__change dashboard__change--up">
              <TrendingUp size={14} />
              +12.5% THIS MONTH
            </span>
            <span className="dashboard__tagline">"Precision in every decimal."</span>
          </div>
          <div className="dashboard__balance-icon">
            <svg width="48" height="48" viewBox="0 0 48 48" fill="none" opacity="0.2">
              <rect width="48" height="48" rx="12" fill="white"/>
              <path d="M16 24H32M24 16V32" stroke="white" strokeWidth="3"/>
            </svg>
          </div>
        </div>

        <div className="dashboard__side-cards">
          <div className="card dashboard__metric-card" id="income-card">
            <div className="dashboard__metric-icon dashboard__metric-icon--income">
              <TrendingDown size={20} />
            </div>
            <div>
              <div className="card__label">INCOME</div>
              <div className="card__value card__value--sm">{formatCurrency(totalIncome)}</div>
            </div>
          </div>
          <div className="card dashboard__metric-card" id="expenses-card">
            <div className="dashboard__metric-icon dashboard__metric-icon--expense">
              <TrendingUp size={20} />
            </div>
            <div>
              <div className="card__label">EXPENSES</div>
              <div className="card__value card__value--sm">{formatCurrency(totalExpenses)}</div>
            </div>
          </div>
        </div>
      </div>

      {/* ─── Charts Row ─────────────────────────────────────── */}
      <div className="dashboard__charts">
        <div className="card dashboard__chart-card" id="balance-trend-chart">
          <div className="card__header">
            <h3 className="card__title">Balance Trend</h3>
            <div className="toggle-group">
              <button className="toggle-group__btn toggle-group__btn--active">Last 30 Days</button>
              <button className="toggle-group__btn">Last Year</button>
            </div>
          </div>
          <div className="dashboard__chart-container">
            <Line data={lineData} options={lineOptions} />
          </div>
        </div>

        <div className="card dashboard__chart-card" id="spending-donut-chart">
          <div className="card__header">
            <h3 className="card__title">Spending by Category</h3>
          </div>
          <div className="dashboard__donut-wrapper">
            <div className="dashboard__donut-container">
              <Doughnut data={donutData} options={donutOptions} />
              <div className="dashboard__donut-center">
                <span className="dashboard__donut-label">TOTAL</span>
                <span className="dashboard__donut-value">{formatCurrency(totalExpenses)}</span>
              </div>
            </div>
            <div className="dashboard__donut-legend">
              {spending.slice(0, 4).map(s => (
                <div key={s.id} className="dashboard__legend-item">
                  <span className="dashboard__legend-dot" style={{ background: s.color }} />
                  <span>{s.label} ({s.percentage}%)</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ─── Recent Transactions ────────────────────────────── */}
      <div className="card dashboard__recent" id="recent-transactions">
        <div className="card__header">
          <h3 className="card__title">Recent Transactions</h3>
          <button
            className="btn btn--ghost"
            onClick={() => dispatch({ type: 'SET_PAGE', payload: 'transactions' })}
          >
            View All Activities <ArrowRight size={14} />
          </button>
        </div>
        <div className="table-wrapper">
          <table className="table">
            <thead>
              <tr>
                <th>Transaction</th>
                <th>Date</th>
                <th>Amount</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {recentTx.map(t => (
                <tr key={t.id}>
                  <td>
                    <div className="dashboard__tx-info">
                      <span className="dashboard__tx-icon">
                        {getCategoryIcon(t.category)}
                      </span>
                      <div>
                        <div className="dashboard__tx-name">{t.description.split('—')[0].trim()}</div>
                        <div className="dashboard__tx-cat">
                          {t.description.includes('—') ? t.description.split('—')[1].trim() : t.category}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <span className="dashboard__tx-date">
                      {new Date(t.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </span>
                  </td>
                  <td>
                    <span className={`dashboard__tx-amount dashboard__tx-amount--${t.type}`}>
                      {t.type === 'income' ? '+' : '-'}{formatCurrency(t.amount)}
                    </span>
                  </td>
                  <td>
                    <span className={`badge badge--${t.status === 'completed' ? 'success' : 'warning'}`}>
                      {t.status === 'completed' ? 'COMPLETED' : 'PENDING'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

function getCategoryIcon(category) {
  const icons = {
    housing: '🏠',
    food: '🛒',
    transport: '🚗',
    entertainment: '🎬',
    shopping: '🛍️',
    utilities: '⚡',
    healthcare: '🏥',
    subscriptions: '📱',
    income: '💰',
    investment: '📈',
  };
  return icons[category] || '💳';
}

export default Dashboard;
