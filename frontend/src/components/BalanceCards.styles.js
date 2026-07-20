import { styled } from "@mui/material/styles";
import { Typography, Card } from "@mui/material";

export const SectionTitle = styled(Typography)(({ theme }) => ({
  marginBottom: theme.spacing(2),
  fontWeight: "bold",
}));

export const BalanceCardContainer = styled(Card)(({ theme }) => ({
  height: "100%",
}));

export const PersonName = styled(Typography)(({ theme }) => ({
  color: theme.palette.text.secondary,
}));

export const BalanceAmount = styled(Typography, {
  shouldForwardProp: (prop) => prop !== "isPositive",
})(({ theme, isPositive }) => ({
  fontWeight: "bold",
  color: isPositive ? theme.palette.success.main : theme.palette.error.main,
}));
