import { useEffect, useMemo, useState } from 'react';
import BalanceCard from './components/BalanceCard';
import SummaryCards from './components/SummaryCards';
import TransactionForm from './components/TransactionForm';
import TransactionList from './components/TransactionList';

const STORAGE_KEY = 'expense-tracker-transactions';

function App() {
  const [transactions, setTransactions] = useState(() => {
    const savedTransactions = localStorage.getItem(STORAGE_KEY);

    if (!savedTransactions) {
      return [];
    }

    try {
      return JSON.parse(savedTransactions);
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
  }, [transactions]);

  const totalIncome = useMemo(() => {
    return transactions
      .filter((transaction) => transaction.type === 'income')
      .reduce((total, transaction) => total + transaction.amount, 0);
  }, [transactions]);

  const totalExpenses = useMemo(() => {
    return transactions
      .filter((transaction) => transaction.type === 'expense')
      .reduce((total, transaction) => total + transaction.amount, 0);
  }, [transactions]);

  const balance = totalIncome - totalExpenses;

  const addTransaction = (transaction) => {
    const newTransaction = {
      id: crypto.randomUUID(),
      ...transaction
    };

    setTransactions([newTransaction, ...transactions]);
  };

  const deleteTransaction = (transactionId) => {
    setTransactions(
      transactions.filter((transaction) => transaction.id !== transactionId)
    );
  };

  return (
    <main className="app">
      <section className="dashboard">
        <header className="dashboard-header">
          <div>
            <p className="eyebrow">Personal Finance</p>
            <h1>Expense Tracker Dashboard</h1>
            <p>
              Track income, expenses, balance, and transaction history in one
              simple dashboard.
            </p>
          </div>
        </header>

        <section className="dashboard-grid">
          <div className="left-column">
            <BalanceCard balance={balance} />
            <SummaryCards
              totalIncome={totalIncome}
              totalExpenses={totalExpenses}
            />
            <TransactionForm onAddTransaction={addTransaction} />
          </div>

          <div className="right-column">
            <TransactionList
              transactions={transactions}
              onDeleteTransaction={deleteTransaction}
            />
          </div>
        </section>
      </section>
    </main>
  );
}

export default App;
