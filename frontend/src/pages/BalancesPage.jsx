import BalanceCards from "../components/BalanceCards";
import {
  PageTitle,
  EmptyStatePaper,
  EmptyStateText,
} from "./BalancesPage.styles";

export default function BalancesPage({ expenses }) {
  return (
    <>
      <PageTitle variant="h4">Settle Up Balances</PageTitle>

      {expenses.length === 0 ? (
        <EmptyStatePaper variant="outlined">
          <EmptyStateText variant="body1">
            No expenses recorded yet. Log an expense on the Home page to view
            calculated balances!
          </EmptyStateText>
        </EmptyStatePaper>
      ) : (
        <BalanceCards expenses={expenses} />
      )}
    </>
  );
}
