function SummaryCards({ totalIncome, totalExpenses }) {
  return (
    <section className="summary-cards">
      <article className="summary-card income-card">
        <p>Total Income</p>
        <h3>+${totalIncome.toFixed(2)}</h3>
      </article>

      <article className="summary-card expense-card">
        <p>Total Expenses</p>
        <h3>-${totalExpenses.toFixed(2)}</h3>
      </article>
    </section>
  );
}

export default SummaryCards;
