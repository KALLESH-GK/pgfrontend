import React, { useState, useEffect } from "react";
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
  useMediaQuery,
} from "@mui/material";
import { useTheme } from "@mui/material/styles";
import { useAuth } from "./authContext";
import { useNavigate } from "react-router-dom";

const VacancyChecker = () => {
  const { token, isLoggedIn, logout } = useAuth();
  const navigate = useNavigate();

  const [vacantRooms, setVacantRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const BASE_URL = "https://malnadpgbackend.onrender.com/api";

  // ✅ Logout
  const handleLogout = () => {
    logout();
    navigate("/");
  };

  // ✅ Redirect if not logged in
  useEffect(() => {
    if (!isLoggedIn) {
      navigate("/");
    }
  }, [isLoggedIn, navigate]);

  // ✅ Fetch Data
  useEffect(() => {
    const fetchVacantRooms = async () => {
      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const response = await fetch(`${BASE_URL}/rooms/vacancy`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        const rooms = Array.isArray(data) ? data : data.rooms || [];
        setVacantRooms(rooms);
      } catch (e) {
        setError(e.message);
      } finally {
        setLoading(false);
      }
    };

    fetchVacantRooms();
  }, [token]);

  // ✅ Theme for responsive breakpoints
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "linear-gradient(to right, #eef2f3, #d9e4f5)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        p: 2,
      }}
    >
      <Container maxWidth="lg">
        <Paper
          elevation={6}
          sx={{
            p: { xs: 2, sm: 4 },
            borderRadius: "20px",
            background: "#fff",
            boxShadow: "0 8px 24px rgba(0,0,0,0.1)",
          }}
        >
          {/* Header */}
          <Box
            sx={{
              display: "flex",
              flexDirection: { xs: "column", sm: "row" },
              justifyContent: "space-between",
              alignItems: { xs: "flex-start", sm: "center" },
              mb: 3,
              gap: 2,
            }}
          >
            <Typography
              variant={isMobile ? "h5" : "h4"}
              component="h1"
              sx={{
                fontWeight: "bold",
                color: "#2c3e50",
                textAlign: { xs: "left", sm: "center" },
              }}
            >
              🏠 Room Vacancies
            </Typography>

            <Button
              onClick={handleLogout}
              variant="contained"
              color="error"
              sx={{
                fontWeight: "bold",
                borderRadius: "12px",
                px: 3,
                py: 1,
                "&:hover": {
                  backgroundColor: "#c0392b",
                },
              }}
            >
              Logout
            </Button>
          </Box>

          {/* Loader / Error / Table */}
          {loading ? (
            <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
              <CircularProgress />
            </Box>
          ) : error ? (
            <Alert severity="error" sx={{ mt: 4 }}>
              ❌ Error fetching data: {error}. Please check your connection.
            </Alert>
          ) : (
            <TableContainer
              component={Paper}
              sx={{
                mt: 2,
                borderRadius: "12px",
                overflowX: "auto",
                boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
              }}
            >
              <Table stickyHeader aria-label="vacant rooms table">
                <TableHead>
                  <TableRow sx={{ backgroundColor: "#f7f9fc" }}>
                    <TableCell sx={{ fontWeight: "bold" }}>🏢 Building</TableCell>
                    <TableCell sx={{ fontWeight: "bold" }}>🏬 Floor</TableCell>
                    <TableCell sx={{ fontWeight: "bold" }}>🚪 Room No.</TableCell>
                    <TableCell sx={{ fontWeight: "bold" }}>👥 Vacancies</TableCell>
                    <TableCell sx={{ fontWeight: "bold" }}>🛏️ Share</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {vacantRooms.length > 0 ? (
                    vacantRooms.map((room) => (
                      <TableRow
                        key={room.id}
                        hover
                        sx={{
                          transition: "0.2s",
                          "&:hover": { backgroundColor: "#f0f7ff" },
                        }}
                      >
                        <TableCell>{room.building}</TableCell>
                        <TableCell>{room.floor}</TableCell>
                        <TableCell>{room.room_no}</TableCell>
                        <TableCell>
                          <Typography
                            sx={{
                              fontWeight: "bold",
                              color: room.vacancies > 0 ? "green" : "red",
                            }}
                          >
                            {room.vacancies}
                          </Typography>
                        </TableCell>
                        <TableCell>{room.number_of_share}</TableCell>
                      </TableRow>
                    ))
                  ) : (
                    <TableRow>
                      <TableCell colSpan={5} align="center">
                        <Typography
                          variant="body1"
                          sx={{ color: "gray", fontStyle: "italic" }}
                        >
                          No vacant rooms found 🚫
                        </Typography>
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </TableContainer>
          )}
        </Paper>
      </Container>
    </Box>
  );
};

export default VacancyChecker;
