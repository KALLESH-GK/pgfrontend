import React, { useState } from 'react';
import {
    Typography, TextField, Button, CircularProgress,
    Alert, Paper, InputAdornment, Box
} from '@mui/material';
import { AccountCircle, Lock } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useAuth } from './authContext'; // keep your existing AuthContext

const LoginPage = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const navigate = useNavigate();
    const { login } = useAuth();

    const handleSubmit = async (event) => {
        event.preventDefault();
        setLoading(true);
        setError(null);

        try {
            const data = await login(username, password);

            if (data) {
                alert('Login successful!');
                navigate('/registration'); // same as your original code
            }
        } catch (err) {
            setError(err.message || 'Login failed. Please check your credentials.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <Box
            sx={{
                minHeight: '100vh',
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundImage: `url('loginimage.png')`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                backgroundAttachment: 'fixed',
                position: 'relative',
                fontFamily: 'Inter, sans-serif',
                overflow: 'hidden',
            }}
        >
            {/* Glassmorphism overlay */}
            <Box
                sx={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(135deg, rgba(240, 248, 255, 0.3) 0%, rgba(220, 230, 240, 0.2) 100%)',
                    zIndex: 0,
                    backdropFilter: 'blur(8px)',
                }}
            />

            {/* Login card */}
            <Paper
                elevation={0}
                sx={{
                    zIndex: 1,
                    maxWidth: 420,
                    width: '90%',
                    p: { xs: 4, md: 6 },
                    borderRadius: '24px',
                    backgroundColor: 'rgba(255, 255, 255, 0.15)',
                    backdropFilter: 'blur(20px) saturate(180%)',
                    border: '1px solid rgba(255, 255, 255, 0.3)',
                    boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.37)',
                    textAlign: 'center',
                    transition: 'all 0.4s cubic-bezier(.25,.8,.25,1)',
                    '&:hover': {
                        transform: 'scale(1.02)',
                        boxShadow: '0 12px 48px 0 rgba(31, 38, 135, 0.5)',
                    },
                }}
            >
                {/* Hospital logo */}
                <Box sx={{ mb: 4 }}>
                    <img
                        src="/mpg.png"
                        alt=""
                        style={{
                            width: 80,
                            height: 80,
                            marginBottom: 12,
                            filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.2))',
                        }}
                    />
                    <Typography
                        variant="h4"
                        sx={{
                            fontWeight: 800,
                            color: '#0d47a1',
                            letterSpacing: '0.5px',
                            textShadow: '0 2px 6px rgba(0, 0, 0, 0.15)',
                        }}
                    >
                        Malnad P G
                    </Typography>
                </Box>

                <Typography variant="h5" sx={{ mb: 4, color: '#333', fontWeight: 600 }}>
                    Welcome Back!
                </Typography>

                <form onSubmit={handleSubmit}>
                    <TextField
                        fullWidth
                        margin="normal"
                        required
                        label="Username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position="start">
                                    <AccountCircle sx={{ color: '#1976d2' }} />
                                </InputAdornment>
                            ),
                        }}
                        sx={{
                            backgroundColor: 'rgba(255, 255, 255, 0.8)',
                            borderRadius: '8px',
                            mb: 2,
                        }}
                    />

                    <TextField
                        fullWidth
                        margin="normal"
                        required
                        type="password"
                        label="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position="start">
                                    <Lock sx={{ color: '#1976d2' }} />
                                </InputAdornment>
                            ),
                        }}
                        sx={{
                            backgroundColor: 'rgba(255, 255, 255, 0.8)',
                            borderRadius: '8px',
                            mb: 3,
                        }}
                    />

                    {error && (
                        <Alert severity="error" sx={{ mt: 2, borderRadius: 2 }}>
                            {error}
                        </Alert>
                    )}

                    <Button
                        type="submit"
                        fullWidth
                        variant="contained"
                        disabled={loading}
                        sx={{
                            mt: 4,
                            py: 1.5,
                            borderRadius: '12px',
                            fontWeight: 'bold',
                            fontSize: '1.1rem',
                            background: 'linear-gradient(45deg, #2196F3 30%, #21CBF3 90%)',
                            boxShadow: '0 3px 5px 2px rgba(33, 203, 243, .3)',
                            textTransform: 'none',
                            transition: 'all 0.3s ease-in-out',
                            '&:hover': {
                                background: 'linear-gradient(45deg, #1976d2 30%, #1565c0 90%)',
                                transform: 'translateY(-3px)',
                                boxShadow: '0 6px 15px 5px rgba(33, 203, 243, .4)',
                            },
                        }}
                    >
                        {loading ? <CircularProgress size={24} sx={{ color: '#fff' }} /> : 'Login'}
                    </Button>
                </form>
            </Paper>
        </Box>
    );
};

export default LoginPage;
