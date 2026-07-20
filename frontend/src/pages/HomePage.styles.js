import { styled } from "@mui/material/styles";
import { Typography } from "@mui/material";

export const PageTitle = styled(Typography)(({ theme }) => ({
  marginBottom: theme.spacing(3),
  fontWeight: "bold",
}));
