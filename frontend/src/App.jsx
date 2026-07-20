import { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import HomePage from "./pages/HomePage";
import BalancesPage from "./pages/BalancesPage";
import { getExpenses, createExpense, deleteExpense } from "./api/expenseApi";
import { MainContainer } from "./App.styles";

export default function App() {
  const [expenses, setExpenses] = useState([]);

  useEffect(() => {
    getExpenses()
      .then(setExpenses)
      .catch((err) => console.error(err));
  }, []);

  const handleAddExpense = async (payload) => {
    const newRecord = await createExpense(payload);
    setExpenses([newRecord, ...expenses]);
  };

  const handleDeleteExpense = async (id) => {
    await deleteExpense(id);
    setExpenses(expenses.filter((item) => item.id !== id));
  };

  return (
    <>
      <Navbar />
      <MainContainer maxWidth="md">
        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                expenses={expenses}
                onAdd={handleAddExpense}
                onDelete={handleDeleteExpense}
              />
            }
          />
          <Route
            path="/balances"
            element={<BalancesPage expenses={expenses} />}
          />
        </Routes>
      </MainContainer>
    </>
  );
}
