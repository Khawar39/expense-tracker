# Expense Tracker Dashboard

A clean and responsive expense tracker dashboard built with **Vite**, **React.js**, **JavaScript**, **plain CSS**, and **localStorage**.

This beginner-friendly portfolio project helps users add income and expense transactions, view total income, total expenses, current balance, and manage transaction history. The data is saved in the browser with `localStorage`, so transactions remain after refreshing the page.

## Features

- Add income and expense transactions
- Each transaction includes:
  - Title
  - Amount
  - Category
  - Date
  - Type
- Choose transaction type:
  - Income
  - Expense
- Categories include:
  - Salary
  - Freelance
  - Food
  - Transport
  - Shopping
  - Bills
  - Education
  - Health
  - Other
- Display current balance
- Display total income
- Display total expenses
- Show transaction history
- Delete transactions
- Visually separate income and expense items
- Validate empty fields
- Validate invalid or negative amounts
- Save transactions in localStorage
- Responsive dashboard layout

## Tech Stack

- Vite
- React.js
- JavaScript
- Plain CSS
- localStorage

## Project Structure

```txt
expense-tracker-dashboard/
├── index.html
├── package.json
├── README.md
├── .gitignore
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    └── components/
        ├── BalanceCard.jsx
        ├── SummaryCards.jsx
        ├── TransactionForm.jsx
        ├── TransactionList.jsx
        ├── TransactionItem.jsx
        └── EmptyState.jsx
```

## Screenshot

![Expense Tracker Dashboard Screenshot 1](./screenshots/screenshot-1.png)
![Expense Tracker Dashboard Screenshot 2](./screenshots/screenshot-2.png)
![Expense Tracker Dashboard Screenshot 3](./screenshots/screenshot-3.png)
![Expense Tracker Dashboard Screenshot 4](./screenshots/screenshot-4.png)
![Expense Tracker Dashboard Screenshot 5](./screenshots/screenshot-5.png)
![Expense Tracker Dashboard Screenshot 6](./screenshots/screenshot-6.png)
![Expense Tracker Dashboard Screenshot 7](./screenshots/screenshot-7.png)

## Live Demo

Live demo: [https://khawar-expense-tracker.netlify.app/](https://khawar-expense-tracker.netlify.app/)

## Installation

Clone the repository:

```bash
git clone https://github.com/your-username/expense-tracker-dashboard.git
```

Navigate into the project folder:

```bash
cd expense-tracker-dashboard
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the app in your browser:

```txt
http://localhost:5173
```

## Usage

1. Select the transaction type: **Income** or **Expense**.
2. Enter a transaction title.
3. Enter a valid amount greater than 0.
4. Select a category.
5. Select a date.
6. Click **Add Transaction**.
7. View the updated balance, income, and expense totals.
8. Delete a transaction from the transaction history if needed.
9. Refresh the page and your transactions will still be saved.

## How Calculations Work

### Total Income

The app filters all transactions where the type is `income`, then adds their amounts using `reduce()`:

```js
const totalIncome = transactions
  .filter((transaction) => transaction.type === 'income')
  .reduce((total, transaction) => total + transaction.amount, 0);
```

### Total Expenses

The app filters all transactions where the type is `expense`, then adds their amounts using `reduce()`:

```js
const totalExpenses = transactions
  .filter((transaction) => transaction.type === 'expense')
  .reduce((total, transaction) => total + transaction.amount, 0);
```

### Current Balance

The current balance is calculated by subtracting total expenses from total income:

```js
const balance = totalIncome - totalExpenses;
```

Income increases the balance. Expenses decrease the balance.

## How localStorage Works

The app saves transactions in the browser using `localStorage`.

When the app first loads, it checks whether saved transactions already exist:

```js
const savedTransactions = localStorage.getItem(STORAGE_KEY);
```

If saved transactions are found, they are converted from a JSON string back into a JavaScript array:

```js
JSON.parse(savedTransactions);
```

Whenever the `transactions` state changes, the app saves the updated array:

```js
localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
```

Because `localStorage` stores values as strings, the transaction array is converted with `JSON.stringify()` before saving and converted back with `JSON.parse()` when loading.

## What I Learned

While building this project, I practiced:

- Creating a React app with Vite
- Building reusable React components
- Managing form state with `useState`
- Validating user input
- Passing data through props
- Rendering lists with `.map()`
- Deleting items from state with `.filter()`
- Calculating totals with `.reduce()`
- Using `useMemo` for derived values
- Saving and loading data with localStorage
- Creating a responsive dashboard with plain CSS

## Future Improvements

- Add charts for income and expenses
- Add monthly filters
- Add category filters
- Add edit transaction functionality
- Add recurring transactions
- Add dark mode
- Export transactions to CSV
- Add authentication and backend storage

## Important Note

This project does not include charts, authentication, backend, or database. Those features are intentionally left out to keep the project realistic for an entry-level React developer portfolio.

## Author

Created by `Khawar Hussain`.
