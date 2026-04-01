import { useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { MONTHLY_DATA } from '../data/mockData';
import {
  getHighestCategory,
  calcSavingsRate,
  getTopMerchant,
  getSpendingByCategory,
  calcNetCashFlow,
  calcTotalExpenses,
  calcTotalIncome,
} from '../utils/calculations';
import { formatCurrency, formatPercent } from '../utils/formatters';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
} from 'chart.js';
import {
  Home, PiggyBank, Store, TrendingDown,
  RefreshCw, AlertTriangle, Sparkles, Download,
  Zap, Target,
} from 'lucide-react';
import './Insights.css';

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

const Insights = () => {
  const { state } = useApp();
  const { transactions, role } = state;

  const highestCat = useMemo(() => getHighestCategory(transactions), [transactions]);
  const savingsRate = useMemo(() => calcSavingsRate(transactions), [transactions]);
  const topMerchant = useMemo(() => getTopMerchant(transactions), [transactions]);
  const netCashFlow = useMemo(() => calcNetCashFlow(transactions), [transactions]);
  const totalExpenses = useMemo(() => calcTotalExpenses(transactions), [transactions]);
  const totalIncome = useMemo(() => calcTotalIncome(transactions), [transactions]);
  const budgetAdherence = useMemo(() => {
    if (totalIncome === 0) return 0;
    return Math.min(100, Math.round((1 - (totalExpenses - totalIncome * 0.6) / (totalIncome * 0.4)) * 100));
  }, [totalExpenses, totalIncome]);

  // Bar chart
  const barData = {
    labels: MONTHLY_DATA.map(d => d.month),
    datasets: [
      {
        label: 'Income',
        data: MONTHLY_DATA.map(d => d.income),
        backgroundColor: '#3354F4',
        borderRadius: 4,
        barThickness: 20,
      },
      {
        label: 'Expenses',
        data: MONTHLY_DATA.map(d => d.expenses),
        backgroundColor: (ctx) => {
          const value = MONTHLY_DATA[ctx.dataIndex]?.expenses || 0;
          const income = MONTHLY_DATA[ctx.dataIndex]?.income || 1;
          return value > income * 0.8 ? '#EF4444' : '#FCA5A5';
        },
        borderRadius: 4,
        barThickness: 20,
      },
    ],
  };

  const barOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
        align: 'end',
        labels: {
          usePointStyle: true,
          pointStyle: 'circle',
          padding: 20,
          font: { family: 'Inter', size: 12, weight: '500' },
          color: '#64748B',
        },
      },
      tooltip: {
        backgroundColor: '#0F172A',
        titleFont: { family: 'Inter', weight: '600' },
        bodyFont: { family: 'Inter' },
        padding: 12,
        cornerRadius: 8,
        callbacks: {
          label: (ctx) => ` ${ctx.dataset.label}: ${formatCurrency(ctx.raw)}`,
        },
      },
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: {
          font: { family: 'Inter', size: 12, weight: '500' },
          color: '#94A3B8',
        },
        border: { display: false },
      },
      y: {
        grid: { color: 'rgba(0,0,0,0.04)' },
        ticks: {
          font: { family: 'Inter', size: 11 },
          color: '#94A3B8',
          callback: (v) => `$${(v / 1000).toFixed(0)}k`,
        },
        border: { display: false },
      },
    },
  };

  return (
    <div className="insights" id="insights-page">
      {/* ─── Top Insight Cards ──────────────────────────── */}
      <div className="insights__top-cards">
        <div className="card insights__top-card" id="highest-category-card">
          <div className="insights__top-card-header">
            <div className="insights__card-icon insights__card-icon--housing">
              <Home size={22} />
            </div>
            <span className="card__label">HIGHEST CATEGORY</span>
          </div>
          <div className="card__value card__value--sm">{highestCat?.label || 'N/A'}</div>
          <div className="card__sublabel">{formatCurrency(highestCat?.amount || 0)}</div>
        </div>

        <div className="card card--gradient insights__top-card" id="savings-rate-card">
          <div className="insights__top-card-header">
            <div className="insights__card-icon" style={{ background: 'rgba(255,255,255,0.2)', color: 'white' }}>
              <PiggyBank size={22} />
            </div>
            <span className="card__label">SAVING RATE</span>
          </div>
          <div className="card__value" style={{ color: 'white' }}>{savingsRate.toFixed(0)}%</div>
          <div className="card__sublabel">+2.4% from last month</div>
        </div>

        <div className="card insights__top-card" id="top-merchant-card">
          <div className="insights__top-card-header">
            <div className="insights__card-icon insights__card-icon--merchant">
              <Store size={22} />
            </div>
            <span className="card__label">TOP MERCHANT</span>
          </div>
          <div className="card__value card__value--sm">{topMerchant?.name || 'N/A'}</div>
          <div className="card__sublabel">{topMerchant?.count || 0} transactions this month</div>
        </div>
      </div>

      {/* ─── Charts & Observations ──────────────────────── */}
      <div className="insights__middle">
        <div className="card insights__bar-card" id="income-vs-expenses-chart">
          <div>
            <h3 className="card__title">Income vs. Expenses</h3>
            <p className="card__sublabel" style={{ marginTop: 2 }}>6-month comparative analysis</p>
          </div>
          <div className="insights__bar-container">
            <Bar data={barData} options={barOptions} />
          </div>
        </div>

        <div className="card insights__observations-card" id="observations-card">
          <h3 className="card__title" style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <Sparkles size={18} /> Observations
          </h3>
          <div className="insights__obs-list">
            <div className="insights__obs-item">
              <div className="insights__obs-icon insights__obs-icon--success">
                <TrendingDown size={16} />
              </div>
              <div>
                <p className="insights__obs-text">
                  You spent <strong>12% less on dining out</strong> this month compared to your 3-month average.
                </p>
                <span className="insights__obs-sub">Sustained progress toward dining goals.</span>
              </div>
            </div>
            <div className="insights__obs-item">
              <div className="insights__obs-icon insights__obs-icon--info">
                <RefreshCw size={16} />
              </div>
              <div>
                <p className="insights__obs-text">
                  Recurring subscriptions total <strong>$240/month.</strong>
                </p>
                <span className="insights__obs-sub">14 active services detected.</span>
              </div>
            </div>
            <div className="insights__obs-item">
              <div className="insights__obs-icon insights__obs-icon--warning">
                <AlertTriangle size={16} />
              </div>
              <div>
                <p className="insights__obs-text">
                  Utility bills increased by <strong>$45 this cycle.</strong>
                </p>
                <span className="insights__obs-sub">Review energy usage in 'Bills' section.</span>
              </div>
            </div>
          </div>

          {/* Smart Prediction */}
          <div className="insights__prediction" id="smart-prediction">
            <div className="insights__prediction-label">SMART PREDICTION</div>
            <p className="insights__prediction-text">
              Based on your current trajectory, you are on track to save <strong>$1,450 more</strong> than last year.
            </p>
          </div>
        </div>
      </div>

      {/* ─── Bottom Stats ───────────────────────────────── */}
      <div className="insights__bottom">
        <div className="card insights__stat-card" id="cash-flow-velocity">
          <div className="card__label">CASH FLOW VELOCITY</div>
          <div className="insights__stat-row">
            <div>
              <span className="card__value card__value--sm" style={{ color: netCashFlow >= 0 ? 'var(--success)' : 'var(--danger)' }}>
                {netCashFlow >= 0 ? '+' : ''}{formatCurrency(netCashFlow / 1000)}k
              </span>
              <span className="insights__stat-badge insights__stat-badge--success">Optimal</span>
            </div>
            <div className="insights__stat-mini-chart">
              {[30, 45, 35, 50, 40, 55, 48, 60].map((h, i) => (
                <div key={i} className="insights__mini-bar" style={{ height: `${h}%` }} />
              ))}
            </div>
          </div>
        </div>

        <div className="card insights__stat-card" id="efficiency-card">
          <div className="card__label">EFFICIENCY</div>
          <div className="card__value" style={{ fontSize: '40px' }}>{budgetAdherence}%</div>
          <div className="card__sublabel">Budget adherence</div>
        </div>

        <div className="card insights__download-card" id="download-report">
          <Download size={24} />
          <div>
            <div className="insights__download-title">Download Full Analysis Report</div>
            <div className="card__sublabel">PDF, CSV available</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Insights;
