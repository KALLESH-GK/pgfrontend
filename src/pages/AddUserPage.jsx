import React, { useState } from 'react';
import { useAuth } from "./authContext";  // ✅ import token from context
import {
    Typography, Box, Paper, TextField, Button, CircularProgress, Alert,
    FormControl, InputLabel, Select, MenuItem, InputAdornment,
    Zoom
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import {
    PersonOutline as UserIcon,
    LockOutlined as PasswordIcon,
    AssignmentIndOutlined as RoleIcon,
    CheckCircleOutline as SuccessIcon
} from '@mui/icons-material';

const AddUserPage = () => {
    const navigate = useNavigate();
    const { token, logout } = useAuth(); // ✅ get token + logout (for expired case)

    // State variables
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState('user'); // default = user

    // UI state
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState(null);
    const [message, setMessage] = useState(null);

    // API endpoint
    const BASE_URL = "https://malnadpgbackend.onrender.com/api/auth/register";

    const handleSubmit = async (event) => {
        event.preventDefault();
        setSubmitting(true);
        setError(null);
        setMessage(null);

        // Client validation
        if (!username.trim() || !password.trim()) {
            setError('Please fill in all required fields: Username and Password.');
            setSubmitting(false);
            return;
        }
        if (password.length < 6) {
            setError('Password must be at least 6 characters long.');
            setSubmitting(false);
            return;
        }

        try {
            const userData = {
                username: username.trim(),
                password: password.trim(),
                role: role
            };

            const res = await fetch(BASE_URL, {
                method: "POST",
                headers: { 
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`  // ✅ add token
                },
                body: JSON.stringify(userData)
            });

            if (res.status === 401) {
                // ✅ if token expired or unauthorized → logout + redirect
                logout();
                navigate("/login");
                return;
            }

            if (!res.ok) {
                const errData = await res.json();
                throw new Error(errData.message || "Failed to add user.");
            }

            setMessage('User created successfully! Redirecting...');
            setUsername('');
            setPassword('');
            setRole('user');

            setTimeout(() => {
                navigate('/admin/users/view');
            }, 2000);
        } catch (err) {
            setError(err.message || 'Failed to add user. Please try again.');
            console.error("Error adding user:", err);
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <Box
            sx={{
                minHeight: '100vh',
                background: 'linear-gradient(135deg, #e3f2fd 0%, #bbdefb 100%)',
                p: { xs: 3, md: 6 },
                fontFamily: 'Inter, sans-serif',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
            }}
        >
            <Typography
                variant="h4"
                component="h1"
                sx={{
                    color: '#1565c0',
                    mb: 5,
                    fontWeight: 'fontWeightBold',
                    textAlign: 'center',
                    textShadow: '0px 2px 4px rgba(0,0,0,0.05)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1.5
                }}
            >
                <UserIcon sx={{ fontSize: 'inherit' }} />
                Add New System User
            </Typography>

            <Zoom in={true} style={{ transitionDelay: '100ms' }}>
                <Paper
                    elevation={12}
                    sx={{
                        p: { xs: 4, md: 6 },
                        borderRadius: 3,
                        bgcolor: 'background.paper',
                        width: '100%',
                        maxWidth: '500px',
                        boxShadow: '0 10px 40px rgba(0,0,0,0.15)',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 3,
                        animation: 'fadeInUp 0.6s ease-out',
                        '@keyframes fadeInUp': {
                            '0%': { opacity: 0, transform: 'translateY(20px)' },
                            '100%': { opacity: 1, transform: 'translateY(0)' },
                        }
                    }}
                >
                    <Typography variant="h5" component="h2"
                        sx={{
                            color: '#1e88e5',
                            fontWeight: 'fontWeightSemiBold',
                            textAlign: 'center',
                            mb: 2,
                            borderBottom: '1px solid #e0e0e0',
                            pb: 1
                        }}
                    >
                        Enter User Account Details
                    </Typography>

                    <form onSubmit={handleSubmit} style={{ width: '100%' }}>
                        {/* Username */}
                        <TextField
                            margin="normal"
                            required
                            fullWidth
                            id="username"
                            label="Username"
                            name="username"
                            autoComplete="username"
                            autoFocus
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            variant="outlined"
                            sx={{ mb: 2 }}
                            InputProps={{
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <UserIcon sx={{ color: 'action.active' }} />
                                    </InputAdornment>
                                ),
                            }}
                        />

                        {/* Password */}
                        <TextField
                            margin="normal"
                            required
                            fullWidth
                            name="password"
                            label="Password"
                            type="password"
                            id="password"
                            autoComplete="new-password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            variant="outlined"
                            sx={{ mb: 2 }}
                            InputProps={{
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <PasswordIcon sx={{ color: 'action.active' }} />
                                    </InputAdornment>
                                ),
                            }}
                        />

                        {/* Role */}
                        <FormControl fullWidth margin="normal" required variant="outlined" sx={{ mb: 3 }}>
                            <InputLabel id="role-label">Role</InputLabel>
                            <Select
                                labelId="role-label"
                                id="role"
                                value={role}
                                label="Role"
                                onChange={(e) => setRole(e.target.value)}
                            >
                                <MenuItem value="user">User</MenuItem>
                                <MenuItem value="admin">Admin</MenuItem>
                            </Select>
                        </FormControl>

                        {/* Error & Success */}
                        {error && (
                            <Alert severity="error" sx={{ mb: 3, borderRadius: 2, boxShadow: 1 }}>
                                {error}
                            </Alert>
                        )}
                        {message && (
                            <Alert
                                severity="success"
                                icon={<SuccessIcon fontSize="inherit" />}
                                sx={{ mb: 3, borderRadius: 2, boxShadow: 1 }}
                            >
                                {message}
                            </Alert>
                        )}

                        {/* Submit */}
                        <Button
                            type="submit"
                            fullWidth
                            variant="contained"
                            color="primary"
                            disabled={submitting}
                            sx={{
                                mt: 2,
                                py: 1.8,
                                borderRadius: 3,
                                fontWeight: 'bold',
                                fontSize: '1.05rem',
                                textTransform: 'none',
                                background: 'linear-gradient(45deg, #2196f3 30%, #42a5f5 90%)',
                                boxShadow: '0 8px 25px rgba(33, 150, 243, 0.4)',
                                '&:hover': {
                                    background: 'linear-gradient(45deg, #1976d2 30%, #2196f3 90%)',
                                    transform: 'translateY(-2px)',
                                    boxShadow: '0 12px 30px rgba(33, 150, 243, 0.5)',
                                }
                            }}
                        >
                            {submitting ? <CircularProgress size={24} sx={{ color: '#fff' }} /> : 'Add User'}
                        </Button>
                    </form>
                </Paper>
            </Zoom>
        </Box>
    );
};

export default AddUserPage;
