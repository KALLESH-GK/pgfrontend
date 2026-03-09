import React, { useState } from 'react';
import { AppBar, Toolbar, IconButton, Menu, MenuItem, Button, Box } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import { useNavigate } from 'react-router-dom';

const pages = [
  { name: 'Home', path: '/' },
  { name: 'Registration', path: '/registration' },
  { name: 'Guest', path: '/userspage' },
  { name: 'Payment', path: '/payment' },
   { name: 'Add Room', path: '/roomregister' },
 { name: 'View Payment', path: '/paymentview' },
{ name: 'Vaccancy', path: '/vaccany' },
 { name: 'Add User', path: '/adduser' }
];


function Navbar() {
  const [anchorElNav, setAnchorElNav] = useState(null);
  const navigate = useNavigate();

  const handleOpenNavMenu = (event) => {
    setAnchorElNav(event.currentTarget);
  };

  const handleCloseNavMenu = () => {
    setAnchorElNav(null);
  };

  const handleNavigation = (path) => {
    navigate(path);
    handleCloseNavMenu();
  };

  return (
    <AppBar
      position="fixed"
      elevation={0}
      sx={{
        boxShadow: 'none',
        background: 'rgba(255, 255, 255, 1)',
        backdropFilter: 'blur(10px)',
        borderRadius: '20px',
        maxWidth: '1760px',
        width: { xs: '95%', sm: '92%', md: '90%' },
        top: { xs: 12, sm: 16, md: 20 },
        left: '50%',
        transform: 'translateX(-50%)',
        border: '1px solid rgba(0, 0, 0, 0.08)',
        zIndex: 1100,
      }}
    >
      <Toolbar 
        sx={{ 
          minHeight: '50px !important',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          px: { xs: 1.5, sm: 2, md: 3, lg: 4 },
          py: 0.5,
          width: '100%',
        }}
      >
        {/* Logo with Home Navigation */}
        <Box 
          sx={{ 
            display: 'flex', 
            alignItems: 'center',
            cursor: 'pointer',
            flexShrink: 0,
          }}
          onClick={() => navigate('/')}
        >
          <img
            src="/mpg.png"
            alt="Cloffy logo"
            style={{ 
              height: '50px', 
              width: '50px', 
              marginRight: '8px',
            }}
          />
        </Box>

        {/* Desktop Menu */}
        <Box 
          sx={{ 
            display: { xs: 'none', md: 'flex' }, 
            gap: { md: '20px', lg: '28px' },
            alignItems: 'center',
            justifyContent: 'center',
            flex: 1,
            maxWidth: '600px',
          }}
        >
          {pages.map((page) => (
            <Button
              key={page.name}
              onClick={() => handleNavigation(page.path)}
              sx={{
                textTransform: 'none',
                color: window.location.pathname === page.path ? '#1a1a1a' : '#666666',
                fontWeight: window.location.pathname === page.path ? '600' : '500',
                fontSize: { md: '15px', lg: '16px' },
                padding: '8px 16px',
                borderRadius: '8px',
                minWidth: 'auto',
                whiteSpace: 'nowrap',
                '&:hover': {
                  color: '#1a1a1a',
                  backgroundColor: 'rgba(0, 0, 0, 0.04)',
                },
                transition: 'all 0.2s ease-in-out'
              }}
            >
              {page.name}
            </Button>
          ))}
        </Box>

        {/* Spacer for desktop to balance the layout */}
        <Box 
          sx={{ 
            display: { xs: 'none', md: 'block' }, 
            width: '40px',
            flexShrink: 0,
          }} 
        />

        {/* Mobile Menu - Updated with circle animation */}
        <Box 
          sx={{ 
            display: { xs: 'flex', md: 'none' },
            alignItems: 'center',
            justifyContent: 'center',
            width: '40px',
            height: '40px',
            flexShrink: 0,
            marginRight: '15px', // Move hamburger button inward
            position: 'relative'
          }}
        >
          {/* Animated circle background */}
          <Box
            sx={{
              position: 'absolute',
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              border: '2px solid rgba(26, 26, 26, 0.1)',
              animation: 'pulse 2s infinite',
              '@keyframes pulse': {
                '0%': {
                  transform: 'scale(0.8)',
                  opacity: 0.5,
                },
                '50%': {
                  transform: 'scale(1.1)',
                  opacity: 0.8,
                },
                '100%': {
                  transform: 'scale(0.8)',
                  opacity: 0.5,
                }
              }
            }}
          />
          <IconButton
            size="small"
            aria-label="menu"
            onClick={handleOpenNavMenu}
            sx={{
              color: '#1a1a1a',
              padding: '6px',
              width: '36px',
              height: '36px',
              zIndex: 1,
              backgroundColor: 'rgba(255, 255, 255, 0.9)',
              border: '1px solid rgba(0, 0, 0, 0.05)',
              borderRadius: '50%',
              '& .MuiSvgIcon-root': {
                fontSize: '1.3rem'
              },
              '&:hover': {
                backgroundColor: 'rgba(26, 26, 26, 0.05)',
                transform: 'scale(1.05)',
              },
              transition: 'all 0.2s ease-in-out'
            }}
          >
            <MenuIcon />
          </IconButton>
          <Menu
            anchorEl={anchorElNav}
            open={Boolean(anchorElNav)}
            onClose={handleCloseNavMenu}
            anchorOrigin={{
              vertical: 'bottom',
              horizontal: 'right',
            }}
            transformOrigin={{
              vertical: 'top',
              horizontal: 'right',
            }}
            sx={{
              '& .MuiPaper-root': {
                borderRadius: '12px',
                marginTop: '8px',
                minWidth: '160px',
                boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
              }
            }}
          >
            {pages.map((page) => (
              <MenuItem
                key={page.name}
                onClick={() => handleNavigation(page.path)}
                sx={{
                  fontWeight: window.location.pathname === page.path ? '600' : '500',
                  color: window.location.pathname === page.path ? '#1a1a1a' : '#666666',
                  fontSize: '16px',
                  padding: '12px 20px',
                  '&:hover': { 
                    color: '#1a1a1a',
                    backgroundColor: 'rgba(0, 0, 0, 0.04)'
                  },
                }}
              >
                {page.name}
              </MenuItem>
            ))}
          </Menu>
        </Box>
      </Toolbar>
    </AppBar>
  );
}

export default Navbar;