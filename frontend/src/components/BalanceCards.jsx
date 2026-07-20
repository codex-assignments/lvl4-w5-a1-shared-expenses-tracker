import { Grid, CardContent } from "@mui/material";
import {
  SectionTitle,
  BalanceCardContainer,
  PersonName,
  BalanceAmount,
} from "./BalanceCards.styles";

export default function BalanceCards({ expenses }) {
  // net balances per person
  const balances = (() => {
    const net = {};
    expenses.forEach((expense) => {
      const amount = Number(expense.amount);
      const splitters = Array.isArray(expense.split_with)
        ? expense.split_with
        : [];
      if (splitters.length === 0) return;

      const share = amount / splitters.length;

      // person who paid
      net[expense.paid_by] = (net[expense.paid_by] || 0) + amount;

      // Debt everyone sharing
      splitters.forEach((person) => {
        const name = person.trim();
        net[name] = (net[name] || 0) - share;
      });
    });
    return net;
  })();

  const entries = Object.entries(balances);

  if (entries.length === 0) return null;

  return (
    <>
      <SectionTitle variant="h6">Net Balances</SectionTitle>
      <Grid container spacing={2} sx={{ mb: 4 }}>
        {entries.map(([person, netAmount]) => (
          <Grid item xs={12} sm={4} key={person}>
            <BalanceCardContainer variant="outlined">
              <CardContent>
                <PersonName variant="subtitle2">{person}</PersonName>
                <BalanceAmount variant="h6" isPositive={netAmount >= 0}>
                  {netAmount >= 0
                    ? `+$${netAmount.toFixed(2)} (Gets back)`
                    : `-$${Math.abs(netAmount).toFixed(2)} (Owes)`}
                </BalanceAmount>
              </CardContent>
            </BalanceCardContainer>
          </Grid>
        ))}
      </Grid>
    </>
  );
}
