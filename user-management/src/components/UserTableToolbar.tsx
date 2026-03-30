"use client";

import { Box, Button, Typography, Chip } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";

interface Props {
  totalCount: number;
  onAddClick: () => void;
}

const UserTableToolbar = ({ totalCount, onAddClick }: Props) => (
  <Box
    sx={{
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      mb: 3,
    }}
  >
    <Box>
      <Typography variant="h5" fontWeight={600}>
        Users
      </Typography>
      <Chip label={`${totalCount} users`} size="small" sx={{ mt: 1 }} />
    </Box>

    <Button
      variant="contained"
      startIcon={<AddIcon />}
      onClick={onAddClick}
      sx={{
        borderRadius: 2,
        textTransform: "none",
        fontWeight: 600,
        backgroundColor: "#4f46e5",
        "&:hover": { backgroundColor: "#4338ca" },
      }}
    >
      Add User
    </Button>
  </Box>
);

export default UserTableToolbar;