import { useState } from "react";
import { Grid, CardContent } from "@mui/material";
import {
  SectionTitle,
  BalanceCardContainer,
  PersonName,
  BalanceAmount,
  ClickHint,
} from "./BalanceCards.styles";
import PersonBreakdownModal from "./PersonBreakdownModal";

export default function BalanceCards({ expenses }) {
  const [selectedPerson, setSelectedPerson] = useState(null);

  // net balances and pairwise relationships
  const { balances, pairwise } = (() => {
    const net = {};
    const pairMatrix = {}; // pairMatrix[borrower][lender] = amount

    expenses.forEach((expense) => {
      const amount = Number(expense.amount);
      const splitters = Array.isArray(expense.split_with)
        ? expense.split_with
        : [];
      if (splitters.length === 0) return;

      const share = amount / splitters.length;
      const payer = expense.paid_by.trim();

      // Net balance credit
      net[payer] = (net[payer] || 0) + amount;

      splitters.forEach((person) => {
        const name = person.trim();
        // Net balance debit
        net[name] = (net[name] || 0) - share;

        // Pairwise tracking: if person wasn't the payer, they owe the payer their share
        if (name !== payer) {
          if (!pairMatrix[name]) pairMatrix[name] = {};
          pairMatrix[name][payer] = (pairMatrix[name][payer] || 0) + share;
        }
      });
    });

    // Net out bilateral debts (if A owes B $10 and B owes A $4 -> A owes B $6)
    const netPairwise = {}; // netPairwise[person] = { owesPerson: [], personOwes: [] }
    const people = Object.keys(net);

    people.forEach((p) => {
      netPairwise[p] = { owesPerson: [], personOwes: [] };
    });

    for (let i = 0; i < people.length; i++) {
      for (let j = i + 1; j < people.length; j++) {
        const p1 = people[i];
        const p2 = people[j];

        const p1OwesP2 = (pairMatrix[p1] && pairMatrix[p1][p2]) || 0;
        const p2OwesP1 = (pairMatrix[p2] && pairMatrix[p2][p1]) || 0;

        const diff = p1OwesP2 - p2OwesP1;

        if (diff > 0) {
          // p1 owes p2 net diff
          netPairwise[p1].personOwes.push({ name: p2, amount: diff });
          netPairwise[p2].owesPerson.push({ name: p1, amount: diff });
        } else if (diff < 0) {
          // p2 owes p1 net abs(diff)
          const absDiff = Math.abs(diff);
          netPairwise[p2].personOwes.push({ name: p1, amount: absDiff });
          netPairwise[p1].owesPerson.push({ name: p2, amount: absDiff });
        }
      }
    }

    return { balances: net, pairwise: netPairwise };
  })();

  const entries = Object.entries(balances);

  if (entries.length === 0) return null;

  return (
    <>
      <SectionTitle variant="h6">Net Balances</SectionTitle>
      <Grid container spacing={2} sx={{ mb: 4 }}>
        {entries.map(([person, netAmount]) => (
          <Grid item xs={12} sm={4} key={person}>
            <BalanceCardContainer
              variant="outlined"
              onClick={() => setSelectedPerson(person)}
            >
              <CardContent>
                <PersonName variant="subtitle2">{person}</PersonName>
                <BalanceAmount variant="h6" isPositive={netAmount >= 0}>
                  {netAmount >= 0
                    ? `+$${netAmount.toFixed(2)} (Gets back)`
                    : `-$${Math.abs(netAmount).toFixed(2)} (Owes)`}
                </BalanceAmount>
                <ClickHint>Click for breakdown</ClickHint>
              </CardContent>
            </BalanceCardContainer>
          </Grid>
        ))}
      </Grid>

      <PersonBreakdownModal
        open={Boolean(selectedPerson)}
        onClose={() => setSelectedPerson(null)}
        person={selectedPerson}
        details={selectedPerson ? pairwise[selectedPerson] : null}
      />
    </>
  );
}
