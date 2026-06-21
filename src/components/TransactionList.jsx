import EmptyState from './EmptyState';
import TransactionItem from './TransactionItem';

function TransactionList({ transactions, onDeleteTransaction }) {
  return (
    <section className="history-card">
      <div className="section-heading">
        <p>Recent Activity</p>
        <h2>Transaction History</h2>
      </div>

      {transactions.length === 0 ? (
        <EmptyState />
      ) : (
        <div className="transaction-list">
          {transactions.map((transaction) => (
            <TransactionItem
              key={transaction.id}
              transaction={transaction}
              onDeleteTransaction={onDeleteTransaction}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default TransactionList;
