import { Toolbar } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import {
  StyledAppBar,
  StyledWalletIcon,
  StyledTitle,
  NavBox,
  NavButton,
} from "./Navbar.styles";

export default function Navbar() {
  return (
    <StyledAppBar position="static" color="primary">
      <Toolbar>
        <StyledWalletIcon />
        <StyledTitle variant="h6" component="div">
          SettleUp
        </StyledTitle>
        <NavBox>
          <NavButton component={RouterLink} to="/">
            Expenses
          </NavButton>
          <NavButton component={RouterLink} to="/balances">
            Balances
          </NavButton>
        </NavBox>
      </Toolbar>
    </StyledAppBar>
  );
}
