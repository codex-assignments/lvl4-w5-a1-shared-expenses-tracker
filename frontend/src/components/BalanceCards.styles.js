import { styled } from "@mui/material/styles";
import { Typography, Card } from "@mui/material";

export const SectionTitle = styled(Typography)(({ theme }) => ({
  marginBottom: theme.spacing(2),
  fontWeight: "bold",
}));

export const BalanceCardContainer = styled(Card)(({ theme }) => ({
  height: "100%",
  cursor: "pointer",
  transition: "transform 0.2s, box-shadow 0.2s",
  "&:hover": {
    transform: "translateY(-2px)",
    boxShadow: theme.shadows[4],
  },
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

export const ClickHint = styled(Typography)(({ theme }) => ({
  marginTop: theme.spacing(1),
  fontSize: "0.75rem",
  color: theme.palette.text.disabled,
}));
