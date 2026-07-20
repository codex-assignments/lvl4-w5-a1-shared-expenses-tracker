import { styled } from "@mui/material/styles";
import { AppBar, Typography, Box, Button } from "@mui/material";
import AccountBalanceWalletIcon from "@mui/icons-material/AccountBalanceWallet";

export const StyledAppBar = styled(AppBar)(({ theme }) => ({
  boxShadow: theme.shadows[2],
}));

export const StyledWalletIcon = styled(AccountBalanceWalletIcon)(
  ({ theme }) => ({
    marginRight: theme.spacing(1.5),
  }),
);

export const StyledTitle = styled(Typography)({
  flexGrow: 1,
  fontWeight: "bold",
});

export const NavBox = styled(Box)({});

export const NavButton = styled(Button)(({ theme }) => ({
  color: theme.palette.common.white,
}));
