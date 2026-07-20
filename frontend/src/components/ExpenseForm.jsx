import { useState } from "react";
import { TextField } from "@mui/material";
import {
  FormPaper,
  FormTitle,
  StyledAlert,
  FormGrid,
  SubmitButton,
} from "./ExpenseForm.styles";

export default function ExpenseForm({ onExpenseAdded }) {
  const [form, setForm] = useState({
    description: "",
    amount: "",
    paid_by: "",
    split_with: "",
  });
  const [error, setError] = useState(null);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    const splitArray = form.split_with
      .split(",")
      .map((name) => name.trim())
      .filter(Boolean);

    const payload = {
      description: form.description,
      amount: parseFloat(form.amount),
      paid_by: form.paid_by.trim(),
      split_with: splitArray,
    };

    try {
      await onExpenseAdded(payload);
      setForm({ description: "", amount: "", paid_by: "", split_with: "" });
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <FormPaper>
      <FormTitle variant="h6">Log New Expense</FormTitle>
      {error && <StyledAlert severity="error">{error}</StyledAlert>}
      <FormGrid component="form" onSubmit={handleSubmit}>
        <TextField
          label="Description"
          name="description"
          value={form.description}
          onChange={handleChange}
          required
          fullWidth
        />
        <TextField
          label="Amount ($)"
          name="amount"
          type="number"
          slotProps={{
            htmlInput: { step: "0.01" },
          }}
          value={form.amount}
          onChange={handleChange}
          required
          fullWidth
        />
        <TextField
          label="Paid By"
          name="paid_by"
          placeholder="e.g. Alex"
          value={form.paid_by}
          onChange={handleChange}
          required
          fullWidth
        />
        <TextField
          label="Split With"
          name="split_with"
          placeholder="e.g. Alex, Sam, Taylor"
          value={form.split_with}
          onChange={handleChange}
          required
          fullWidth
        />
        <SubmitButton type="submit" variant="contained" size="large">
          Save Record
        </SubmitButton>
      </FormGrid>
    </FormPaper>
  );
}
