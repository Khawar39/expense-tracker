function TransactionItem({ transaction, onDeleteTransaction }) {
  const isIncome = transaction.type === 'income';

  return (
    <article className={`transaction-item ${isIncome ? 'income' : 'expense'}`}>
      <div className="transaction-icon">{isIncome ? '+' : '-'}</div>

      <div className="transaction-info">
        <h3>{transaction.title}</h3>
        <div className="transaction-meta">
          <span>{transaction.category}</span>
          <span>{new Date(transaction.date).toLocaleDateString()}</span>
        </div>
      </div>

      <div className="transaction-actions">
        <strong>
          {isIncome ? '+' : '-'}${transaction.amount.toFixed(2)}
        </strong>

        <button
          type="button"
          onClick={() => onDeleteTransaction(transaction.id)}
        >
          Delete
        </button>
      </div>
    </article>
  );
}

export default TransactionItem;
