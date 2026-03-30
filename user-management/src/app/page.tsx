"use client";

import {
  AppBar,
  Box,
  Drawer,
  IconButton,
  Toolbar,
  Typography,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import { useCallback, useState } from "react";

import UserTableToolbar from "../components/UserTableToolbar";
import UserTable from "../components/UserTable";
import UserFormModal from "../components/UserFormModal";
import { useUsers } from "@/context/UserContext";
import { User, UserFormValues } from "@/types/user";

const drawerWidth = 220;

export default function HomePage() {
  const { users, addUser, updateUser } = useUsers();

  const [modalOpen, setModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleOpenAdd = useCallback(() => {
    setEditingUser(null);
    setModalOpen(true);
  }, []);

  const handleOpenEdit = useCallback((user: User) => {
    setEditingUser(user);
    setModalOpen(true);
  }, []);

  const handleClose = useCallback(() => {
    setModalOpen(false);
    setEditingUser(null);
  }, []);

  const handleSubmit = useCallback(
    (values: UserFormValues) => {
      if (editingUser) {
        updateUser(editingUser.id, values);
      } else {
        addUser(values);
      }
      handleClose();
    },
    [editingUser, addUser, updateUser, handleClose]
  );

  const toggleSidebar = () => {
    setSidebarOpen((prev) => !prev);
  };

  return (
    <Box sx={{ display: "flex", minHeight: "100vh", bgcolor: "#f5f7fb" }}>
      {/* 🔹 Top Navbar */}
      <AppBar position="fixed" sx={{ bgcolor: "#4f46e5" }}>
        <Toolbar>
          <IconButton color="inherit" edge="start" onClick={toggleSidebar}>
            <MenuIcon />
          </IconButton>

          <Typography variant="h6" sx={{ ml: 2, fontWeight: 600 }}>
            User App
          </Typography>
        </Toolbar>
      </AppBar>

      <Drawer
        open={sidebarOpen}
        onClose={toggleSidebar}
        sx={{
          "& .MuiDrawer-paper": {
            width: drawerWidth,
            p: 2,
          },
        }}
      >
        <Typography variant="h6" fontWeight={600} mb={2}>
          Menu
        </Typography>

        <Typography sx={{ cursor: "pointer", py: 1 }}>
          Users
        </Typography>
      </Drawer>

      <Box
        sx={{
          flex: 1,
          p: 4,
          mt: 8, 
        }}
      >
        <Box mb={4}>
          <Typography variant="h4" fontWeight={700}>
            Users
          </Typography>
          <Typography color="text.secondary">
            Manage your users in a simple way
          </Typography>
        </Box>

        <UserTableToolbar
          totalCount={users.length}
          onAddClick={handleOpenAdd}
        />

        <UserTable users={users} onEditUser={handleOpenEdit} />

        <UserFormModal
          open={modalOpen}
          onClose={handleClose}
          onSubmit={handleSubmit}
          editUser={editingUser}
        />
      </Box>
    </Box>
  );
}