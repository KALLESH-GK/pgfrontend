import React, { useState, useEffect } from "react";
import { useAuth } from "./authContext";
import { useNavigate } from "react-router-dom";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Container,
  Box,
  TextField,
  Grid,
  Paper,
  Alert,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  MenuItem,
  CircularProgress,
} from "@mui/material";

const PaymentsPage = () => {
  const { token, isLoggedIn, logout } = useAuth();
  const navigate = useNavigate();

  // ✅ Handle logout
  const handleLogout = () => {
    logout();
    navigate("/");
  };

  // states
  const [users, setUsers] = useState([]);
  const [allUsers, setAllUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const [buildingFilter, setBuildingFilter] = useState("");
  const [floorFilter, setFloorFilter] = useState("");
  const [roomFilter, setRoomFilter] = useState("");

  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [paymentForm, setPaymentForm] = useState({
    amount: "",
    amount_type: "Monthly Rent",
    mode_of_payment: "",
    payment_proof: null,
  });

  const BASE_URL = "https://malnadpgbackend.onrender.com/api";

  // fetch users
  const fetchUsers = async () => {
    if (!token) return setLoading(false);

    try {
      setLoading(true);
      setError("");
      const res = await fetch(`${BASE_URL}/customers`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      const customers = data.customers || [];
      setUsers(customers);
      setAllUsers(customers);
    } catch (err) {
      setError("⚠️ Failed to load users");
    } finally {
      setLoading(false);
    }
  };

  // filters
  const applyFilters = () => {
    let filtered = [...allUsers];
    if (buildingFilter.trim()) {
      filtered = filtered.filter((u) =>
        String(u.building).toLowerCase().includes(buildingFilter.toLowerCase())
      );
    }
    if (floorFilter.trim()) {
      filtered = filtered.filter((u) => String(u.floor) === floorFilter.trim());
    }
    if (roomFilter.trim()) {
      filtered = filtered.filter((u) =>
        String(u.room).toLowerCase().includes(roomFilter.toLowerCase())
      );
    }
    setUsers(filtered);
  };

  const resetFilters = () => {
    setBuildingFilter("");
    setFloorFilter("");
    setRoomFilter("");
    setUsers(allUsers);
  };

  // lifecycle
  useEffect(() => {
    if (isLoggedIn) fetchUsers();
  }, [isLoggedIn]);

  // modal handlers
  const handleOpenPaymentModal = (user) => {
    setSelectedUser(user);
    setShowPaymentModal(true);
  };
  const handleClosePaymentModal = () => {
    setShowPaymentModal(false);
    setSelectedUser(null);
    setPaymentForm({
      amount: "",
      amount_type: "Monthly Rent",
      mode_of_payment: "",
      payment_proof: null,
    });
  };

  const handleFormChange = (e) => {
    const { name, value, files } = e.target;
    setPaymentForm((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));
  };

  // submit
  const handlePaymentSubmit = async (e) => {
    e.preventDefault();
    if (!selectedUser) return;

    setIsSubmitting(true);
    setError("");
    setSuccessMessage("");

    const formData = new FormData();
    formData.append("name", selectedUser.name);
    formData.append("building", selectedUser.building);
    formData.append("floor", selectedUser.floor);
    formData.append("room", selectedUser.room);
    formData.append("amount", paymentForm.amount);
    formData.append("amount_type", paymentForm.amount_type);
    formData.append("mode_of_payment", paymentForm.mode_of_payment);
    if (paymentForm.payment_proof)
      formData.append("payment_proof", paymentForm.payment_proof);

    try {
      const res = await fetch(`${BASE_URL}/payments`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      });
      if (!res.ok) {
        const errorText = await res.text();
        throw new Error(`HTTP ${res.status} - ${errorText}`);
      }

      setSuccessMessage(`✅ Payment for ${selectedUser.name} added successfully!`);
      handleClosePaymentModal();
      fetchUsers();

      setTimeout(() => setSuccessMessage(""), 3000);
    } catch (err) {
      setError(`❌ Failed to add payment: ${err.message}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isLoggedIn) {
    return (
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        height="100vh"
        bgcolor="grey.900"
      >
        <Paper sx={{ p: 4, textAlign: "center" }}>
          <Typography variant="h6">Please log in to view this page</Typography>
        </Paper>
      </Box>
    );
  }

  return (
    <Box sx={{ bgcolor: "grey.100", minHeight: "100vh" }}>
      {/* Navbar */}
      {/* <AppBar position="sticky">
        <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
          <Typography variant="h6">💳 Payment Management</Typography>
          <Button
            variant="contained"
            color="error"
            onClick={handleLogout}
          >
            Logout
          </Button>
        </Toolbar>
      </AppBar> */}

      <Container sx={{ py: 4 }}>
        <Paper sx={{ p: 4 }}>
          {/* Success & Error */}
          {successMessage && (
            <Alert severity="success" sx={{ mb: 2 }}>
              {successMessage}
            </Alert>
          )}
          {error && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {error}
            </Alert>
          )}

          {/* Filters */}
          <Typography variant="h6" gutterBottom>
            🔍 Filter Customers
          </Typography>
          <Grid container spacing={2} sx={{ mb: 2 }}>
            <Grid item xs={12} sm={4}>
              <TextField
                fullWidth
                label="Building"
                value={buildingFilter}
                onChange={(e) => setBuildingFilter(e.target.value)}
              />
            </Grid>
            <Grid item xs={12} sm={4}>
              <TextField
                fullWidth
                label="Floor"
                value={floorFilter}
                onChange={(e) => setFloorFilter(e.target.value)}
              />
            </Grid>
            <Grid item xs={12} sm={4}>
              <TextField
                fullWidth
                label="Room"
                value={roomFilter}
                onChange={(e) => setRoomFilter(e.target.value)}
              />
            </Grid>
          </Grid>
          <Box display="flex" gap={2} justifyContent="flex-end" mb={3}>
            <Button variant="contained" color="primary" onClick={applyFilters}>
              Apply Filters
            </Button>
            <Button variant="outlined" onClick={resetFilters}>
              Reset
            </Button>
          </Box>

          {/* Users Table */}
          {loading ? (
            <Box textAlign="center" py={4}>
              <CircularProgress />
            </Box>
          ) : users.length === 0 ? (
            <Typography align="center" py={4} color="text.secondary">
              No users found matching filters
            </Typography>
          ) : (
            <Box sx={{ overflowX: 'auto' }}>
              <TableContainer component={Paper}>
                <Table sx={{ minWidth: 650 }}>
                  <TableHead>
                    <TableRow>
                      {["#", "Name", "Building", "Floor", "Room", "Actions"].map(
                        (col) => (
                          <TableCell key={col} sx={{ fontWeight: "bold" }}>
                            {col}
                          </TableCell>
                        )
                      )}
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {users.map((u, idx) => (
                      <TableRow key={u.id}>
                        <TableCell>{idx + 1}</TableCell>
                        <TableCell>{u.name}</TableCell>
                        <TableCell>{u.building}</TableCell>
                        <TableCell>{u.floor}</TableCell>
                        <TableCell>{u.room}</TableCell>
                        <TableCell>
                          <Button
                            size="small"
                            variant="contained"
                            onClick={() => handleOpenPaymentModal(u)}
                          >
                            Add Payment
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </Box>
          )}
        </Paper>
      </Container>

      {/* Payment Modal */}
      <Dialog open={showPaymentModal} onClose={handleClosePaymentModal} maxWidth="sm" fullWidth>
        <DialogTitle>
          Add Payment for {selectedUser?.name}
        </DialogTitle>
        <DialogContent>
          <Box component="form" sx={{ mt: 2 }} onSubmit={handlePaymentSubmit}>
            <TextField
              fullWidth
              margin="normal"
              type="number"
              name="amount"
              label="Enter Amount"
              value={paymentForm.amount}
              onChange={handleFormChange}
              required
            />
            <TextField
              select
              fullWidth
              margin="normal"
              name="amount_type"
              label="Amount Type"
              value={paymentForm.amount_type}
              onChange={handleFormChange}
              required
            >
              <MenuItem value="Monthly Rent">Monthly Rent</MenuItem>
              <MenuItem value="Advance">Advance</MenuItem>
            </TextField>
            <TextField
              fullWidth
              margin="normal"
              name="mode_of_payment"
              label="Mode of Payment"
              value={paymentForm.mode_of_payment}
              onChange={handleFormChange}
              required
            />
            <Button
              variant="outlined"
              component="label"
              fullWidth
              sx={{ mt: 2 }}
            >
              Upload Payment Proof
              <input
                type="file"
                name="payment_proof"
                hidden
                onChange={handleFormChange}
              />
            </Button>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClosePaymentModal}>Cancel</Button>
          <Button
            onClick={handlePaymentSubmit}
            variant="contained"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Submitting..." : "Submit Payment"}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default PaymentsPage;