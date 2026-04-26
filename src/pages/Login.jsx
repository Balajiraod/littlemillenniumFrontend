import React, { useState } from 'react';
import {
  Box, Card, CardContent, TextField, Button, Typography, InputAdornment,
  IconButton, Alert, CircularProgress, Divider, Chip,
} from '@mui/material';
import { Visibility, VisibilityOff, Lock, Email } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useSnackbar } from 'notistack';
import { useAuth } from '../context/AuthContext';
import logo from '@assets/images/logo.png';
import smallLogo from '@assets/images/smalllogo.png';

const DEMO_ACCOUNTS = [
  { label: 'Super Admin',  email: 'admin@littlemillennium.com',  password: 'Admin@123456', color: '#EF5350' },
  { label: 'Branch Admin', email: 'branch@littlemillennium.com', password: 'Branch@123',   color: '#FFA726' },
  { label: 'Teacher',      email: 'teacher@littlemillennium.com',password: 'Teacher@123',  color: '#66BB6A' },
  { label: 'Parent',       email: 'parent@littlemillennium.com', password: 'Parent@123',   color: '#29B6F6' },
];

const FLOATING = ['⭐', '🌟', '🎠', '🌈', '🎪', '🦋', '🌸', '🎨'];

export default function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const { enqueueSnackbar } = useSnackbar();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const user = await login(email, password);
      enqueueSnackbar(`Welcome back, ${user.firstName}! 🎉`, { variant: 'success' });
      navigate('/dashboard');
    } catch (err) {
      const msg = err.response?.data?.message || 'Login failed. Please try again.';
      setError(msg);
      enqueueSnackbar(msg, { variant: 'error' });
    } finally {
      setLoading(false);
    }
  };

  const fillDemo = (account) => {
    setEmail(account.email);
    setPassword(account.password);
    setError('');
  };

  return (
    <Box sx={{
      minHeight: '100vh',
      display: 'flex',
      background: 'linear-gradient(135deg, #FFB300 0%, #FF8F00 30%, #29B6F6 70%, #0288D1 100%)',
      position: 'relative',
      overflow: 'hidden',
      fontFamily: 'Poppins',
    }}>
      {/* Floating decorative emojis */}
      {FLOATING.map((emoji, i) => (
        <Box key={i} sx={{
          position: 'absolute',
          fontSize: '2rem',
          opacity: 0.12,
          top: `${10 + (i * 11) % 80}%`,
          left: `${5 + (i * 13) % 85}%`,
          userSelect: 'none',
          pointerEvents: 'none',
        }}>
          {emoji}
        </Box>
      ))}

      {/* ── Left panel (desktop) ── */}
      <Box sx={{
        flex: 1,
        display: { xs: 'none', md: 'flex' },
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        p: 6,
      }}>
        <Box sx={{ textAlign: 'center', color: 'white', maxWidth: 460 }}>
          {/* Logo */}
          <Box
            component="img"
            src={logo}
            alt="Little Millennium"
            sx={{
              height: 90,
              objectFit: 'contain',
              mb: 3,
            }}
          />

          <Typography
            variant="h3"
            fontWeight={700}
            gutterBottom
            sx={{ fontFamily: 'Poppins', textShadow: '1px 2px 8px rgba(0,0,0,0.2)' }}
          >
            Preschool ERP System
          </Typography>

          <Typography variant="body1" sx={{ opacity: 0.88, fontFamily: 'Poppins', lineHeight: 1.8, mb: 4 }}>
            Manage children, teachers, attendance, fees, and more — all in one place.
            Designed with love for early education. 💛
          </Typography>

          <Box sx={{ display: 'flex', gap: 1.5, justifyContent: 'center', flexWrap: 'wrap' }}>
            {['1000+ Schools', '50K+ Children', 'Real-time Tracking', 'Parent Portal'].map(f => (
              <Chip
                key={f}
                label={f}
                sx={{
                  bgcolor: 'rgba(255,255,255,0.22)',
                  color: 'white',
                  fontWeight: 600,
                  fontFamily: 'Poppins',
                  backdropFilter: 'blur(8px)',
                  border: '1px solid rgba(255,255,255,0.3)',
                }}
              />
            ))}
          </Box>
        </Box>
      </Box>

      {/* ── Right panel (login card) ── */}
      <Box sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        p: { xs: 2, md: 4 },
        minWidth: { md: 480 },
      }}>
        <Card sx={{
          width: '100%',
          maxWidth: 440,
          borderRadius: 4,
          boxShadow: '0 24px 64px rgba(0,0,0,0.22)',
        }}>
          <CardContent sx={{ p: { xs: 3, sm: 4 } }}>

            {/* Card header with small logo */}
            <Box sx={{ textAlign: 'center', mb: 3 }}>
              <Box
                component="img"
                src={smallLogo}
                alt="LM"
                sx={{ height: 56, objectFit: 'contain', mb: 1.5 }}
              />
              <Typography variant="h5" fontWeight={700} color="primary.dark" sx={{ fontFamily: 'Poppins' }}>
                Welcome Back!
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ fontFamily: 'Poppins' }}>
                Sign in to your account
              </Typography>
            </Box>

            {error && (
              <Alert severity="error" sx={{ mb: 2, borderRadius: 2, fontFamily: 'Poppins' }}>
                {error}
              </Alert>
            )}

            <Box component="form" onSubmit={handleLogin}>
              <TextField
                fullWidth
                label="Email Address"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start"><Email color="action" /></InputAdornment>
                  ),
                }}
                sx={{ mb: 2, '& *': { fontFamily: 'Poppins !important' } }}
              />
              <TextField
                fullWidth
                label="Password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start"><Lock color="action" /></InputAdornment>
                  ),
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton onClick={() => setShowPassword(!showPassword)} edge="end">
                        {showPassword ? <VisibilityOff /> : <Visibility />}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
                sx={{ mb: 3, '& *': { fontFamily: 'Poppins !important' } }}
              />
              <Button
                fullWidth
                variant="contained"
                type="submit"
                size="large"
                disabled={loading}
                sx={{
                  py: 1.5,
                  fontSize: '1rem',
                  fontFamily: 'Poppins',
                  fontWeight: 600,
                  background: 'linear-gradient(135deg, #FFB300, #FF8F00)',
                  color: 'white',
                  letterSpacing: '0.3px',
                }}
              >
                {loading ? <CircularProgress size={24} color="inherit" /> : 'Sign In 🚀'}
              </Button>
            </Box>

            <Divider sx={{ my: 3 }}>
              <Typography variant="caption" color="text.secondary" sx={{ fontFamily: 'Poppins' }}>
                Demo Accounts
              </Typography>
            </Divider>

            <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 1 }}>
              {DEMO_ACCOUNTS.map((acc) => (
                <Button
                  key={acc.label}
                  variant="outlined"
                  size="small"
                  onClick={() => fillDemo(acc)}
                  sx={{
                    fontSize: '0.7rem',
                    py: 0.75,
                    fontFamily: 'Poppins',
                    fontWeight: 500,
                    borderColor: acc.color,
                    color: acc.color,
                    '&:hover': { borderColor: acc.color, bgcolor: `${acc.color}12` },
                  }}
                >
                  {acc.label}
                </Button>
              ))}
            </Box>
          </CardContent>
        </Card>
      </Box>
    </Box>
  );
}
