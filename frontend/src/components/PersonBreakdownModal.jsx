import {
  Modal,
  Box,
  Typography,
  List,
  ListItem,
  ListItemText,
  Divider,
  Button,
} from "@mui/material";

const modalStyle = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 360,
  bgcolor: "background.paper",
  borderRadius: 2,
  boxShadow: 24,
  p: 3,
};

export default function PersonBreakdownModal({
  open,
  onClose,
  person,
  details,
}) {
  if (!person || !details) return null;

  return (
    <Modal open={open} onClose={onClose}>
      <Box sx={modalStyle}>
        <Typography variant="h6" fontWeight="bold" gutterBottom>
          {person}'s Balance Details
        </Typography>

        <Divider sx={{ my: 1.5 }} />

        {/* Owed to this person */}
        <Typography variant="subtitle2" color="success.main" fontWeight="bold">
          People who owe {person}:
        </Typography>
        {details.owesPerson.length === 0 ? (
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ mb: 2, ml: 1 }}
          >
            No one owes {person}.
          </Typography>
        ) : (
          <List dense>
            {details.owesPerson.map((item) => (
              <ListItem disableGutters key={item.name}>
                <ListItemText
                  primary={`${item.name} owes $${item.amount.toFixed(2)}`}
                />
              </ListItem>
            ))}
          </List>
        )}

        <Divider sx={{ my: 1.5 }} />

        {/* Person owes others */}
        <Typography variant="subtitle2" color="error.main" fontWeight="bold">
          People {person} owes:
        </Typography>
        {details.personOwes.length === 0 ? (
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ mb: 2, ml: 1 }}
          >
            {person} owes no one.
          </Typography>
        ) : (
          <List dense>
            {details.personOwes.map((item) => (
              <ListItem disableGutters key={item.name}>
                <ListItemText
                  primary={`Owes ${item.name} $${item.amount.toFixed(2)}`}
                />
              </ListItem>
            ))}
          </List>
        )}

        <Box sx={{ mt: 3, textAlign: "right" }}>
          <Button onClick={onClose} variant="contained" size="small">
            Close
          </Button>
        </Box>
      </Box>
    </Modal>
  );
}
