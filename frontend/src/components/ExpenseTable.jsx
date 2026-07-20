import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableRow,
  Chip,
  IconButton,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import {
  StyledTableContainer,
  StyledTableHead,
  HeaderCell,
  HeaderCellRight,
  ChipBox,
} from "./ExpenseTable.styles";

export default function ExpenseTable({ expenses, onDelete }) {
  return (
    <StyledTableContainer component={Paper}>
      <Table>
        <StyledTableHead>
          <TableRow>
            <HeaderCell>Description</HeaderCell>
            <HeaderCellRight>Amount</HeaderCellRight>
            <HeaderCell>Paid By</HeaderCell>
            <HeaderCell>Split With</HeaderCell>
            <HeaderCell align="center">Actions</HeaderCell>
          </TableRow>
        </StyledTableHead>
        <TableBody>
          {expenses.map((row) => (
            <TableRow key={row.id}>
              <TableCell>{row.description}</TableCell>
              <TableCell align="right">
                ${Number(row.amount).toFixed(2)}
              </TableCell>
              <TableCell>
                <Chip
                  label={row.paid_by}
                  color="primary"
                  variant="outlined"
                  size="small"
                />
              </TableCell>
              <TableCell>
                <ChipBox>
                  {Array.isArray(row.split_with) &&
                    row.split_with.map((name, idx) => (
                      <Chip
                        key={idx}
                        label={name}
                        size="small"
                        variant="filled"
                      />
                    ))}
                </ChipBox>
              </TableCell>
              <TableCell align="center">
                <IconButton color="error" onClick={() => onDelete(row.id)}>
                  <DeleteIcon />
                </IconButton>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </StyledTableContainer>
  );
}
