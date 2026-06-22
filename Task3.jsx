import { useState } from "react";
import "./App.css";

function App() {
  const [income, setIncome] = useState("");
  const [expense, setExpense] = useState("");
  const [expenses, setExpenses] = useState([]);

  const addExpense = () => {
    if (expense === "") return;

    setExpenses([...expenses, Number(expense)]);
    setExpense("");
  };

  const totalExpense = expenses.reduce((sum, item) => sum + item, 0);
  const balance = Number(income || 0) - totalExpense;

  return (
    <div className="container">
      <h1>Expense Tracker</h1>

      <input
        type="number"
        placeholder="Enter Income"
        value={income}
        onChange={(e) => setIncome(e.target.value)}
      />

      <input
        type="number"
        placeholder="Enter Expense"
        value={expense}
        onChange={(e) => setExpense(e.target.value)}
      />

      <button onClick={addExpense}>Add Expense</button>

      <div className="summary">
        <h3>Income: ₹{income || 0}</h3>
        <h3>Total Expense: ₹{totalExpense}</h3>
        <h3>Balance: ₹{balance}</h3>
      </div>

      <ul>
        {expenses.map((item, index) => (
          <li key={index}>₹{item}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;