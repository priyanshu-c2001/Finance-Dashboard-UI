import { useState, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { CATEGORIES, getCategoryById } from '../data/mockData';
import { filterTransactions, calcNetCashFlow, getHighestCategory } from '../utils/calculations';
import { formatCurrency, formatDate } from '../utils/formatters';
import { exportCSV, exportJSON } from '../utils/export';
import {
  Plus, X, SlidersHorizontal, Download,
  ChevronLeft, ChevronRight, Pencil, Trash2,
  TrendingUp, ShieldCheck,
} from 'lucide-react';
import './Transactions.css';

const ITEMS_PER_PAGE = 8;

const Transactions = () => {
  const { state, dispatch } = useApp();
  const { transactions, filters, role } = state;
  const isAdmin = role === 'admin';

  const [page, setPage] = useState(1);
  const [showModal, setShowModal] = useState(false);
  const [editingTx, setEditingTx] = useState(null);
  const [formData, setFormData] = useState({
    description: '', amount: '', category: 'food', type: 'expense', date: '',
  });

  // Filter transactions
  const filtered = useMemo(() => filterTransactions(transactions, filters), [transactions, filters]);
  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const paged = filtered.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE);
  const netCashFlow = useMemo(() => calcNetCashFlow(transactions), [transactions]);
  const topCategory = useMemo(() => getHighestCategory(transactions), [transactions]);

  const handleFilterType = (type) => {
    dispatch({ type: 'SET_FILTERS', payload: { type } });
    setPage(1);
  };

  const handleFilterCategory = (e) => {
    dispatch({ type: 'SET_FILTERS', payload: { category: e.target.value } });
    setPage(1);
  };

  const handleFilterPeriod = (e) => {
    dispatch({ type: 'SET_FILTERS', payload: { period: e.target.value } });
    setPage(1);
  };

  const clearFilters = () => {
    dispatch({ type: 'RESET_FILTERS' });
    setPage(1);
  };

  const openAdd = () => {
    setEditingTx(null);
    setFormData({ description: '', amount: '', category: 'food', type: 'expense', date: new Date().toISOString().split('T')[0] });
    setShowModal(true);
  };

  const openEdit = (tx) => {
    setEditingTx(tx);
    setFormData({
      description: tx.description,
      amount: tx.amount.toString(),
      category: tx.category,
      type: tx.type,
      date: tx.date,
    });
    setShowModal(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('Delete this transaction?')) {
      dispatch({ type: 'DELETE_TRANSACTION', payload: id });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.description || !formData.amount || !formData.date) return;

    const txData = {
      description: formData.description,
      amount: parseFloat(formData.amount),
      category: formData.category,
      type: formData.type,
      date: formData.date,
      status: 'completed',
    };

    if (editingTx) {
      dispatch({ type: 'EDIT_TRANSACTION', payload: { ...txData, id: editingTx.id } });
    } else {
      dispatch({ type: 'ADD_TRANSACTION', payload: { ...txData, id: Date.now() } });
    }
    setShowModal(false);
  };

  return (
    <div className="transactions" id="transactions-page">
      {/* ─── Header ─────────────────────────────────────── */}
      <div className="transactions__header">
        <div>
          <h2 className="transactions__title">Transactions</h2>
          <p className="transactions__subtitle">Review and manage your financial narrative.</p>
        </div>
        <div className="transactions__actions">
          {isAdmin && (
            <button className="btn btn--primary" onClick={openAdd} id="add-transaction-btn">
              <Plus size={18} /> Add Transaction
            </button>
          )}
          <button className="btn btn--secondary" onClick={() => exportCSV(filtered)} id="export-csv-btn">
            <Download size={16} /> CSV
          </button>
          <button className="btn btn--secondary" onClick={() => exportJSON(filtered)} id="export-json-btn">
            <Download size={16} /> JSON
          </button>
        </div>
      </div>

      {/* ─── Filters ────────────────────────────────────── */}
      <div className="card transactions__filters" id="transaction-filters">
        <div className="transactions__filter-row">
          <div className="transactions__filter-group">
            <span className="transactions__filter-label">TYPE</span>
            <div className="toggle-group">
              {['all', 'income', 'expense'].map(type => (
                <button
                  key={type}
                  className={`toggle-group__btn ${filters.type === type ? 'toggle-group__btn--active' : ''}`}
                  onClick={() => handleFilterType(type)}
                >
                  {type.charAt(0).toUpperCase() + type.slice(1)}
                </button>
              ))}
            </div>
          </div>
          <div className="transactions__filter-group">
            <span className="transactions__filter-label">CATEGORY</span>
            <select className="select" value={filters.category} onChange={handleFilterCategory} id="filter-category">
              <option value="all">All Categories</option>
              {CATEGORIES.map(cat => (
                <option key={cat.id} value={cat.id}>{cat.label}</option>
              ))}
            </select>
          </div>
          <div className="transactions__filter-group">
            <span className="transactions__filter-label">PERIOD</span>
            <select className="select" value={filters.period} onChange={handleFilterPeriod} id="filter-period">
              <option value="all">All Time</option>
              <option value="7">Last 7 Days</option>
              <option value="30">Last 30 Days</option>
              <option value="90">Last 90 Days</option>
            </select>
          </div>
        </div>
        <button className="btn btn--ghost transactions__clear-btn" onClick={clearFilters}>
          <SlidersHorizontal size={14} /> CLEAR FILTERS
        </button>
      </div>

      {/* ─── Table ──────────────────────────────────────── */}
      <div className="card" id="transactions-table-card">
        {paged.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state__icon">📋</div>
            <h3 className="empty-state__title">No transactions found</h3>
            <p className="empty-state__desc">Try adjusting your filters or add a new transaction.</p>
          </div>
        ) : (
          <div className="table-wrapper">
            <table className="table" id="transactions-table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Description</th>
                  <th>Category</th>
                  <th>Type</th>
                  <th>Amount</th>
                  {isAdmin && <th>Actions</th>}
                </tr>
              </thead>
              <tbody>
                {paged.map(t => {
                  const cat = getCategoryById(t.category);
                  return (
                    <tr key={t.id}>
                      <td className="transactions__date">{formatDate(t.date)}</td>
                      <td>
                        <div className="transactions__desc-cell">
                          <span className="transactions__desc-icon">{cat.icon}</span>
                          <span className="transactions__desc-text">{t.description}</span>
                        </div>
                      </td>
                      <td>
                        <span className={`badge badge--${t.type === 'income' ? 'income' : 'expense'}`}>
                          {cat.label.toUpperCase()}
                        </span>
                      </td>
                      <td className="transactions__type">
                        {t.type === 'income' ? 'Direct Deposit' : 'Expense'}
                      </td>
                      <td>
                        <span className={`transactions__amount transactions__amount--${t.type}`}>
                          {t.type === 'income' ? '+' : '-'} {formatCurrency(t.amount)}
                        </span>
                      </td>
                      {isAdmin && (
                        <td>
                          <div className="transactions__action-btns">
                            <button className="btn btn--icon btn--ghost" onClick={() => openEdit(t)} title="Edit">
                              <Pencil size={15} />
                            </button>
                            <button className="btn btn--icon btn--ghost" onClick={() => handleDelete(t.id)} title="Delete">
                              <Trash2 size={15} />
                            </button>
                          </div>
                        </td>
                      )}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {/* Pagination */}
        {filtered.length > ITEMS_PER_PAGE && (
          <div className="pagination" id="pagination">
            <span className="pagination__info">
              Showing {(page - 1) * ITEMS_PER_PAGE + 1} to {Math.min(page * ITEMS_PER_PAGE, filtered.length)} of {filtered.length} results
            </span>
            <div className="pagination__controls">
              <button className="pagination__btn" disabled={page === 1} onClick={() => setPage(p => p - 1)}>
                <ChevronLeft size={16} />
              </button>
              {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => {
                let pageNum;
                if (totalPages <= 5) {
                  pageNum = i + 1;
                } else if (page <= 3) {
                  pageNum = i + 1;
                } else if (page >= totalPages - 2) {
                  pageNum = totalPages - 4 + i;
                } else {
                  pageNum = page - 2 + i;
                }
                return (
                  <button
                    key={pageNum}
                    className={`pagination__btn ${page === pageNum ? 'pagination__btn--active' : ''}`}
                    onClick={() => setPage(pageNum)}
                  >
                    {pageNum}
                  </button>
                );
              })}
              <button className="pagination__btn" disabled={page === totalPages} onClick={() => setPage(p => p + 1)}>
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* ─── Bottom Insight Cards ───────────────────────── */}
      <div className="transactions__bottom-cards">
        <div className="card card--gradient transactions__bottom-card" id="net-cashflow-card">
          <div className="card__label" style={{ color: 'rgba(255,255,255,0.7)' }}>NET CASH FLOW</div>
          <div className="card__value" style={{ color: 'white', fontSize: '32px' }}>
            {netCashFlow >= 0 ? '+' : '-'} {formatCurrency(Math.abs(netCashFlow))}
          </div>
          <div className="transactions__bottom-change">
            <TrendingUp size={14} /> 12% FROM LAST MONTH
          </div>
        </div>

        <div className="card transactions__bottom-card" id="category-concentration-card">
          <div className="card__label">CATEGORY CONCENTRATION</div>
          <div className="card__value card__value--sm" style={{ marginBottom: '8px' }}>
            {topCategory?.label || 'N/A'}
          </div>
          <div className="transactions__concentration-row">
            <span>{topCategory?.percentage || 0}% of spending</span>
            <span>{formatCurrency(topCategory?.amount || 0)}</span>
          </div>
          <div className="transactions__bar-track">
            <div className="transactions__bar-fill" style={{ width: `${topCategory?.percentage || 0}%` }} />
          </div>
        </div>

        <div className="card transactions__bottom-card" id="audit-status-card">
          <div className="card__label">AUDIT STATUS</div>
          <div className="transactions__audit-row">
            <span className="transactions__audit-dot" />
            <span className="transactions__audit-text">In Compliance</span>
          </div>
          <p className="transactions__audit-desc">
            All transactions for the current period have been categorized and reconciled against primary ledger data.
          </p>
        </div>
      </div>

      {/* ─── Modal ──────────────────────────────────────── */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)} id="transaction-modal-overlay">
          <div className="modal" onClick={e => e.stopPropagation()} id="transaction-modal">
            <div className="modal__header">
              <h2 className="modal__title">{editingTx ? 'Edit Transaction' : 'Add Transaction'}</h2>
              <button className="modal__close" onClick={() => setShowModal(false)}>
                <X size={20} />
              </button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label">Description</label>
                <input
                  className="form-input"
                  type="text"
                  required
                  value={formData.description}
                  onChange={e => setFormData(f => ({ ...f, description: e.target.value }))}
                  placeholder="e.g., Monthly Rent"
                  id="form-description"
                />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Amount ($)</label>
                  <input
                    className="form-input"
                    type="number"
                    step="0.01"
                    required
                    value={formData.amount}
                    onChange={e => setFormData(f => ({ ...f, amount: e.target.value }))}
                    placeholder="0.00"
                    id="form-amount"
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Date</label>
                  <input
                    className="form-input"
                    type="date"
                    required
                    value={formData.date}
                    onChange={e => setFormData(f => ({ ...f, date: e.target.value }))}
                    id="form-date"
                  />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Category</label>
                  <select
                    className="form-input"
                    value={formData.category}
                    onChange={e => setFormData(f => ({ ...f, category: e.target.value }))}
                    id="form-category"
                  >
                    {CATEGORIES.map(cat => (
                      <option key={cat.id} value={cat.id}>{cat.label}</option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Type</label>
                  <select
                    className="form-input"
                    value={formData.type}
                    onChange={e => setFormData(f => ({ ...f, type: e.target.value }))}
                    id="form-type"
                  >
                    <option value="expense">Expense</option>
                    <option value="income">Income</option>
                  </select>
                </div>
              </div>
              <div className="transactions__modal-footer">
                <button type="button" className="btn btn--secondary" onClick={() => setShowModal(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn btn--primary" id="form-submit">
                  {editingTx ? 'Save Changes' : 'Add Transaction'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Transactions;
