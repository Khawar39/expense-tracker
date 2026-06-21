function BalanceCard({ balance }) {
  const balanceClass = balance >= 0 ? 'positive' : 'negative';

  return (
    <section className={`balance-card ${balanceClass}`}>
      <div>
        <p>Current Balance</p>
        <h2>${Math.abs(balance).toFixed(2)}</h2>
      </div>

      <span>{balance >= 0 ? '↗' : '↘'}</span>
    </section>
  );
}

export default BalanceCard;
