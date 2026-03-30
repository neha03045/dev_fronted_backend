"use client";

import {
  Box,
  IconButton,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  Tooltip,
  Typography,
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import { useCallback, useState } from "react";
import { User } from "../../src/types/user";

const ROWS_PER_PAGE_OPTIONS = [5, 10, 25];

interface Column {
  id: keyof User;
  label: string;
}

const COLUMNS: Column[] = [
  { id: "id", label: "ID" },
  { id: "first_name", label: "First Name" },
  { id: "last_name", label: "Last Name" },
  { id: "email", label: "Email" },
];

interface Props {
  users: User[];
  onEditUser: (user: User) => void;
}

const UserTable = ({ users, onEditUser }: Props) => {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  const handleChangePage = useCallback((_: unknown, newPage: number) => {
    setPage(newPage);
  }, []);

  const handleChangeRowsPerPage = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      setRowsPerPage(parseInt(e.target.value, 10));
      setPage(0);
    },
    []
  );

  const visibleRows = users.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

  return (
    <Paper
      elevation={0}
      sx={{
        borderRadius: 3,
        overflow: "hidden",
        border: "1px solid #e5e7eb",
      }}
    >
      <TableContainer>
        <Table>
          <TableHead>
            <TableRow>
              {COLUMNS.map((col) => (
                <TableCell key={col.id} sx={{ fontWeight: 600 }}>
                  {col.label}
                </TableCell>
              ))}
              <TableCell align="center" sx={{ fontWeight: 600 }}>
                Actions
              </TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {visibleRows.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5}>
                  <Box py={6} textAlign="center">
                    <Typography variant="h6">No users yet</Typography>
                    <Typography color="text.secondary">
                      Click "Add User" to create one
                    </Typography>
                  </Box>
                </TableCell>
              </TableRow>
            ) : (
              visibleRows.map((user) => (
                <TableRow
                  key={user.id}
                  sx={{
                    "&:nth-of-type(odd)": {
                      backgroundColor: "#fafafa",
                    },
                    "&:hover": {
                      backgroundColor: "#eef2ff",
                    },
                  }}
                >
                  {COLUMNS.map((col) => (
                    <TableCell
                      key={col.id}
                      sx={{
                        borderBottom: "1px solid #f1f5f9",
                        py: 1.5,
                      }}
                    >
                      {user[col.id]}
                    </TableCell>
                  ))}

                  <TableCell align="center">
                    <Tooltip title="Edit user">
                      <IconButton
                        onClick={() => onEditUser(user)}
                        sx={{
                          border: "1px solid #e5e7eb",
                          borderRadius: 2,
                        }}
                      >
                        <EditIcon fontSize="small" />
                      </IconButton>
                    </Tooltip>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>

      <TablePagination
        component="div"
        count={users.length}
        page={page}
        rowsPerPage={rowsPerPage}
        rowsPerPageOptions={ROWS_PER_PAGE_OPTIONS}
        onPageChange={handleChangePage}
        onRowsPerPageChange={handleChangeRowsPerPage}
      />
    </Paper>
  );
};

export default UserTable;