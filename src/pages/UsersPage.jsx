import React, { useState, useEffect } from "react";
import { useAuth } from "./authContext";
import {
  Container,
  Typography,
  CircularProgress,
  Alert,
  Paper,
  TableContainer,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Button,
  Box,
  TextField,
} from "@mui/material";

const UsersPage = () => {
  const { token, isLoggedIn, logout } = useAuth();
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [filters, setFilters] = useState({
    name: "",
    building: "",
    floor: "",
    room: "",
    sharing: "",
  });
  const [loading, setLoading] = useState(true);
  const BASE_URL = "https://malnadpgbackend.onrender.com/api";

  useEffect(() => {
    if (!isLoggedIn) {
      setLoading(false);
      return;
    }

    const fetchAllData = async () => {
      try {
        setLoading(true);

        const [customersResponse, roomsResponse] = await Promise.all([
          fetch(`${BASE_URL}/customers`, {
            method: "GET",
            headers: { Authorization: `Bearer ${token}` },
          }),
          fetch(`${BASE_URL}/rooms`, {
            method: "GET",
            headers: { Authorization: `Bearer ${token}` },
          }),
        ]);

        if (!customersResponse.ok)
          throw new Error(`HTTP error! status: ${customersResponse.status}`);
        if (!roomsResponse.ok)
          throw new Error(`HTTP error! status: ${roomsResponse.status}`);

        const customersData = await customersResponse.json();
        const roomsData = await roomsResponse.json();

        const allCustomers = Array.isArray(customersData)
          ? customersData
          : customersData.customers || [];
        const allRooms = Array.isArray(roomsData)
          ? roomsData
          : roomsData.rooms || [];

        const roomsMap = {};
        allRooms.forEach((room) => {
          const key = `${room.building.trim().toLowerCase()}-${room.floor}-${String(
            room.room_no
          ).trim().toLowerCase()}`;
          roomsMap[key] = room;
        });

        const usersWithRoomDetails = allCustomers.map((user) => {
          const key = `${user.building.trim().toLowerCase()}-${user.floor}-${String(
            user.room
          ).trim().toLowerCase()}`;
          const roomDetails = roomsMap[key] || null;

          return {
            ...user,
            roomDetails: roomDetails,
          };
        });

        setUsers(usersWithRoomDetails);
        setFilteredUsers(usersWithRoomDetails); // ✅ initialize filtered list
      } catch (error) {
        console.error("Error fetching data:", error);
        alert(`Failed to fetch data. Error: ${error.message}`);
      } finally {
        setLoading(false);
      }
    };

    fetchAllData();
  }, [token, isLoggedIn]);

  // ✅ Handle filter change
  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    const newFilters = { ...filters, [name]: value };
    setFilters(newFilters);

    let filtered = users.filter((user) => {
      return (
        user.name?.toLowerCase().includes(newFilters.name.toLowerCase()) &&
        user.building?.toLowerCase().includes(newFilters.building.toLowerCase()) &&
        String(user.floor || "")
          .toLowerCase()
          .includes(newFilters.floor.toLowerCase()) &&
        String(user.room || "")
          .toLowerCase()
          .includes(newFilters.room.toLowerCase()) &&
        String(user.roomDetails?.number_of_share || "")
          .toLowerCase()
          .includes(newFilters.sharing.toLowerCase())
      );
    });

    setFilteredUsers(filtered);
  };

  // ✅ Reset filters
  const resetFilters = () => {
    const reset = { name: "", building: "", floor: "", room: "", sharing: "" };
    setFilters(reset);
    setFilteredUsers(users);
  };

  if (!isLoggedIn) {
    return (
      <Container
        maxWidth="md"
        sx={{
          mt: 10,
          textAlign: "center",
        }}
      >
        <Alert severity="warning">You must be logged in to view users.</Alert>
      </Container>
    );
  }

  return (
    <Box
      sx={{
        backgroundColor: "#f0f2f5",
        minHeight: "100vh",
        py: 4,
      }}
    >
      <Container maxWidth="lg">
        <Paper
          elevation={4}
          sx={{ p: 4, borderRadius: "16px", backgroundColor: "#fff" }}
        >
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: 2,
            }}
          >
            <Typography
              variant="h4"
              component="h1"
              sx={{ fontWeight: "bold", color: "#333" }}
            >
              All Registered Users
            </Typography>
            <Button
              variant="contained"
              color="error"
              onClick={logout}
              sx={{ borderRadius: "8px" }}
            >
              Logout
            </Button>
          </Box>

          {/* ✅ Filter Bar */}
          <Box
            sx={{
              display: "flex",
              flexWrap: "wrap",
              gap: 2,
              mt: 3,
              p: 2,
              borderRadius: "12px",
              backgroundColor: "#fafafa",
            }}
          >
            <TextField
              label="Name"
              name="name"
              value={filters.name}
              onChange={handleFilterChange}
              size="small"
            />
            <TextField
              label="Building"
              name="building"
              value={filters.building}
              onChange={handleFilterChange}
              size="small"
            />
            <TextField
              label="Floor"
              name="floor"
              value={filters.floor}
              onChange={handleFilterChange}
              size="small"
            />
            <TextField
              label="Room"
              name="room"
              value={filters.room}
              onChange={handleFilterChange}
              size="small"
            />
            <TextField
              label="Sharing"
              name="sharing"
              value={filters.sharing}
              onChange={handleFilterChange}
              size="small"
            />
            <Button
              variant="outlined"
              color="secondary"
              onClick={resetFilters}
            >
              Reset
            </Button>
          </Box>

          {loading ? (
            <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
              <CircularProgress />
            </Box>
          ) : filteredUsers.length === 0 ? (
            <Alert severity="info" sx={{ mt: 4 }}>
              No users found.
            </Alert>
          ) : (
            <TableContainer
              component={Paper}
              sx={{
                mt: 4,
                borderRadius: "12px",
                overflowX: "auto",
              }}
            >
              <Table>
                <TableHead sx={{ backgroundColor: "#e0e0e0" }}>
                  <TableRow>
                    <TableCell sx={{ fontWeight: "bold" }}>ID</TableCell>
                    <TableCell sx={{ fontWeight: "bold" }}>Name</TableCell>
                    <TableCell sx={{ fontWeight: "bold" }}>Contact</TableCell>
                    <TableCell sx={{ fontWeight: "bold" }}>Address</TableCell>
                    <TableCell sx={{ fontWeight: "bold" }}>
                      Profession
                    </TableCell>
                    <TableCell sx={{ fontWeight: "bold" }}>Age</TableCell>
                    <TableCell sx={{ fontWeight: "bold" }}>Building</TableCell>
                    <TableCell sx={{ fontWeight: "bold" }}>Floor</TableCell>
                    <TableCell sx={{ fontWeight: "bold" }}>Room</TableCell>
                    <TableCell sx={{ fontWeight: "bold" }}>Sharing</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {filteredUsers.map((user) => (
                    <TableRow key={user._id || user.id}>
                      <TableCell>{user._id || user.id}</TableCell>
                      <TableCell>{user.name}</TableCell>
                      <TableCell>{user.contact_number}</TableCell>
                      <TableCell>{user.address}</TableCell>
                      <TableCell>{user.profession}</TableCell>
                      <TableCell>{user.age}</TableCell>
                      <TableCell>{user.building}</TableCell>
                      <TableCell>{user.floor}</TableCell>
                      <TableCell>{user.room}</TableCell>
                      <TableCell>
                        {user.roomDetails
                          ? user.roomDetails.number_of_share
                          : "N/A"}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          )}
        </Paper>
      </Container>
    </Box>
  );
};

export default UsersPage;
