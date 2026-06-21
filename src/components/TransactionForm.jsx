import { useState } from 'react';

const categories = [
  'Salary',
  'Freelance',
  'Food',
  'Transport',
  'Shopping',
  'Bills',
  'Education',
  'Health',
  'Other'
];

function TransactionForm({ onAddTransaction }) {
  const [formData, setFormData] = useState({
    title: '',
    amount: '',
    category: 'Food',
    date: new Date().toISOString().split('T')[0],
    type: 'expense'
  });

  const [error, setError] = useState('');

  const updateField = (field, value) => {
    setFormData({ ...formData, [field]: value });
    setError('');
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const title = formData.title.trim();
    const amount = Number(formData.amount);

    if (!title || !formData.amount || !formData.category || !formData.date) {
      setError('Please fill in all fields.');
      return;
    }

    if (Number.isNaN(amount) || amount <= 0) {
      setError('Please enter a valid amount greater than 0.');
      return;
    }

    onAddTransaction({
      title,
      amount,
      category: formData.category,
      date: formData.date,
      type: formData.type
    });

    setFormData({
      title: '',
      amount: '',
      category: 'Food',
      date: new Date().toISOString().split('T')[0],
      type: 'expense'
    });
    setError('');
  };

  return (
    <section className="form-card">
      <div className="section-heading">
        <p>Add Transaction</p>
        <h2>New Entry</h2>
      </div>

      <form className="transaction-form" onSubmit={handleSubmit}>
        <div className="type-toggle">
          <button
            type="button"
            className={formData.type === 'income' ? 'active income' : ''}
            onClick={() => updateField('type', 'income')}
          >
            Income
          </button>

          <button
            type="button"
            className={formData.type === 'expense' ? 'active expense' : ''}
            onClick={() => updateField('type', 'expense')}
          >
            Expense
          </button>
        </div>

        <div className="form-group">
          <label htmlFor="title">Title</label>
          <input
            id="title"
            type="text"
            value={formData.title}
            placeholder="Example: Grocery shopping"
            onChange={(event) => updateField('title', event.target.value)}
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="amount">Amount</label>
            <input
              id="amount"
              type="number"
              min="0"
              step="0.01"
              value={formData.amount}
              placeholder="0.00"
              onChange={(event) => updateField('amount', event.target.value)}
            />
          </div>

          <div className="form-group">
            <label htmlFor="category">Category</label>
            <select
              id="category"
              value={formData.category}
              onChange={(event) => updateField('category', event.target.value)}
            >
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="date">Date</label>
          <input
            id="date"
            type="date"
            value={formData.date}
            onChange={(event) => updateField('date', event.target.value)}
          />
        </div>

        {error && <p className="error-message">{error}</p>}

        <button className="submit-button" type="submit">
          Add Transaction
        </button>
      </form>
    </section>
  );
}

export default TransactionForm;
