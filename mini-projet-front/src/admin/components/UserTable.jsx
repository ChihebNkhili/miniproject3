import { useState } from "react";
import { Table, TableBody, TableCell, TableRow, IconButton, Button } from "@mui/material";
import { Upgrade, ArrowDownward } from "@mui/icons-material";
import PromoteModal from "./PromoteModal";
import api from "../../services/api";

const UserTable = ({ users, setUsers, refreshUsers }) => {
  const [selectedUser, setSelectedUser] = useState(null);
  const [openModal, setOpenModal] = useState(false);

  const handleOpenPromote = (user) => {
    setSelectedUser(user);
    setOpenModal(true);
  };

  const handleCloseModal = () => {
    setSelectedUser(null);
    setOpenModal(false);
  };

  const handlePromoted = (updatedUser) => {
    // Update the local users state
    setUsers((prev) =>
      prev.map((u) => (u._id === updatedUser._id ? updatedUser : u))
    );
    if (refreshUsers) refreshUsers();
  };

  const handleDemote = async (userId) => {
    try {
      const { data: updatedUser } = await api.patch(`/users/${userId}/role`, {
        role: "member",
        principalPole: null,
      });
      setUsers((prev) =>
        prev.map((u) => (u._id === updatedUser._id ? updatedUser : u))
      );
    } catch (err) {
      console.error("Failed to demote user:", err);
    }
  };

  return (
    <>
      <Table>
        <TableBody>
          {users.map((user) => (
            <TableRow key={user._id}>
              <TableCell>
                {user.firstName} {user.lastName}
              </TableCell>
              <TableCell>
                {user.role === "moderator"
                  ? `Moderator (${user.principalPole || "No pole"})`
                  : user.role.charAt(0).toUpperCase() + user.role.slice(1)}
              </TableCell>
              <TableCell>
                {user.role !== "admin" && (
                  <>
                    <IconButton onClick={() => handleOpenPromote(user)}>
                      <Upgrade />
                    </IconButton>
                    {user.role === "moderator" && (
                      <Button
                        size="small"
                        color="warning"
                        startIcon={<ArrowDownward />}
                        onClick={() => handleDemote(user._id)}
                      >
                        Demote
                      </Button>
                    )}
                  </>
                )}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      {selectedUser && (
        <PromoteModal
          open={openModal}
          onClose={handleCloseModal}
          userId={selectedUser._id}
          onPromoted={handlePromoted}
        />
      )}
    </>
  );
};

export default UserTable;
