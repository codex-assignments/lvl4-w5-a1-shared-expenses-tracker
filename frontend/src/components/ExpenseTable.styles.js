import { styled } from "@mui/material/styles";
import { TableContainer, TableHead, TableCell, Box } from "@mui/material";

export const StyledTableContainer = styled(TableContainer)(({ theme }) => ({
  marginTop: theme.spacing(2),
}));

export const StyledTableHead = styled(TableHead)(({ theme }) => ({
  backgroundColor: theme.palette.grey[100],
}));

export const HeaderCell = styled(TableCell)({
  fontWeight: "bold",
});

export const HeaderCellRight = styled(TableCell)({
  fontWeight: "bold",
  textAlign: "right",
});

export const ChipBox = styled(Box)(({ theme }) => ({
  display: "flex",
  gap: theme.spacing(0.5),
  flexWrap: "wrap",
}));
