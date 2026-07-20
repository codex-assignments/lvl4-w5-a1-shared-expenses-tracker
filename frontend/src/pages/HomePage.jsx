import ExpenseForm from "../components/ExpenseForm";
import ExpenseTable from "../components/ExpenseTable";
import { PageTitle } from "./HomePage.styles";

export default function HomePage({ expenses, onAdd, onDelete }) {
  return (
    <>
      <PageTitle variant="h4">Expense Log</PageTitle>
      <ExpenseForm onExpenseAdded={onAdd} />
      <ExpenseTable expenses={expenses} onDelete={onDelete} />
    </>
  );
}
