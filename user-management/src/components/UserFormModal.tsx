"use client";

import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
} from "@mui/material";
import { useEffect } from "react";
import { User, UserFormValues } from "../../src/types/user";
import useUserForm from "../hooks/useUserForm";

interface UserFormModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (values: UserFormValues) => void;
  editUser?: User | null;
}

const UserFormModal = ({
  open,
  onClose,
  onSubmit,
  editUser,
}: UserFormModalProps) => {
  const { values, errors, handleChange, handleSubmit, resetForm } = useUserForm(
    editUser
      ? {
          first_name: editUser.first_name,
          last_name: editUser.last_name,
          email: editUser.email,
        }
      : undefined
  );

  useEffect(() => {
    if (open) {
      resetForm(
        editUser
          ? {
              first_name: editUser.first_name,
              last_name: editUser.last_name,
              email: editUser.email,
            }
          : undefined
      );
    }
  }, [open, editUser?.id]);

  const handleClose = () => {
    resetForm();
    onClose();
  };

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      fullWidth
      maxWidth="sm"
      PaperProps={{
        sx: {
          borderRadius: 3,
          p: 1,
        },
      }}
    >
      <DialogTitle sx={{ fontWeight: 600 }}>
        {editUser ? "Edit User" : "Add New User"}
      </DialogTitle>

      <DialogContent dividers>
        <Box sx={{ display: "flex", flexDirection: "column", gap: 2, pt: 1 }}>
          <TextField
            label="First Name"
            size="small"
            value={values.first_name}
            onChange={(e) => handleChange("first_name", e.target.value)}
            error={Boolean(errors.first_name)}
            helperText={errors.first_name}
            fullWidth
          />

          <TextField
            label="Last Name"
            size="small"
            value={values.last_name}
            onChange={(e) => handleChange("last_name", e.target.value)}
            error={Boolean(errors.last_name)}
            helperText={errors.last_name}
            fullWidth
          />

          <TextField
            label="Email"
            type="email"
            size="small"
            value={values.email}
            onChange={(e) => handleChange("email", e.target.value)}
            error={Boolean(errors.email)}
            helperText={errors.email}
            fullWidth
          />
        </Box>
      </DialogContent>

      <DialogActions sx={{ px: 3, py: 2 }}>
        <Button onClick={handleClose}>Cancel</Button>
        <Button
          onClick={() => handleSubmit(onSubmit)}
          variant="contained"
          sx={{ borderRadius: 2, textTransform: "none", fontWeight: 600 }}
        >
          {editUser ? "Save" : "Create"}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default UserFormModal;