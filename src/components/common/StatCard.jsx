import React from 'react';
import { Card, CardContent, Box, Typography, Avatar, LinearProgress, Chip } from '@mui/material';
import { TrendingUp, TrendingDown } from '@mui/icons-material';

export default function StatCard({ title, value, subtitle, icon: Icon, color = 'primary', trend, progress, chip }) {
  const colorMap = {
    primary: { bg: '#FFF8E1', icon: '#FFB300', text: '#FF8F00' },
    secondary: { bg: '#E1F5FE', icon: '#29B6F6', text: '#0288D1' },
    success: { bg: '#E8F5E9', icon: '#66BB6A', text: '#388E3C' },
    warning: { bg: '#FFF3E0', icon: '#FFA726', text: '#F57C00' },
    error: { bg: '#FFEBEE', icon: '#EF5350', text: '#C62828' },
    info: { bg: '#E0F7FA', icon: '#26C6DA', text: '#00838F' },
    purple: { bg: '#F3E5F5', icon: '#AB47BC', text: '#6A1B9A' },
  };

  const c = colorMap[color] || colorMap.primary;

  return (
    <Card sx={{ height: '100%', position: 'relative', overflow: 'visible', transition: 'transform 0.2s, box-shadow 0.2s', '&:hover': { transform: 'translateY(-4px)', boxShadow: 4 } }}>
      <CardContent sx={{ p: 3 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
          <Box sx={{ flex: 1 }}>
            <Typography variant="body2" color="text.secondary" fontWeight={600} gutterBottom sx={{ textTransform: 'uppercase', letterSpacing: '0.5px', fontSize: '0.75rem' }}>
              {title}
            </Typography>
            <Typography variant="h4" fontWeight={800} color={c.text} sx={{ lineHeight: 1.2 }}>
              {typeof value === 'number' ? value.toLocaleString() : value}
            </Typography>
            {subtitle && (
              <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                {subtitle}
              </Typography>
            )}
          </Box>
          <Avatar sx={{ bgcolor: c.bg, width: 56, height: 56, ml: 2 }}>
            {Icon && <Icon sx={{ color: c.icon, fontSize: 28 }} />}
          </Avatar>
        </Box>

        {trend !== undefined && (
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
            {trend >= 0 ? (
              <TrendingUp sx={{ fontSize: 18, color: 'success.main' }} />
            ) : (
              <TrendingDown sx={{ fontSize: 18, color: 'error.main' }} />
            )}
            <Typography variant="caption" color={trend >= 0 ? 'success.main' : 'error.main'} fontWeight={700}>
              {Math.abs(trend)}% vs last month
            </Typography>
          </Box>
        )}

        {progress !== undefined && (
          <Box sx={{ mt: 2 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
              <Typography variant="caption" color="text.secondary">Progress</Typography>
              <Typography variant="caption" fontWeight={700} color={c.text}>{progress}%</Typography>
            </Box>
            <LinearProgress variant="determinate" value={progress} sx={{ '& .MuiLinearProgress-bar': { bgcolor: c.icon } }} />
          </Box>
        )}

        {chip && (
          <Box sx={{ mt: 1.5 }}>
            <Chip label={chip.label} size="small" sx={{ bgcolor: c.bg, color: c.text, fontWeight: 700 }} />
          </Box>
        )}
      </CardContent>
    </Card>
  );
}
