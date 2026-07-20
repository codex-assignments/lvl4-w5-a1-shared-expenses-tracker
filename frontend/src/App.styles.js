import { styled } from "@mui/material/styles";
import { Container } from "@mui/material";

export const MainContainer = styled(Container)(({ theme }) => ({
  paddingTop: theme.spacing(4),
  paddingBottom: theme.spacing(4),
}));
