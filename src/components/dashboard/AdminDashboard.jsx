import React, { useState, useEffect } from 'react';
import {
  Box, Grid, Typography, Card, CardContent, CardHeader, Avatar,
  Chip, Button, List, ListItem, ListItemAvatar, ListItemText, Divider,
  LinearProgress, CircularProgress, Tab, Tabs, IconButton, Paper,
} from '@mui/material';
import {
  People, School, EventNote, Payment, TrendingUp, ChildCare,
  DirectionsBus, Refresh, ArrowForward, CheckCircle, Cancel,
  AccessTime, Business,
} from '@mui/icons-material';
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
} from 'recharts';
import { useNavigate } from 'react-router-dom';
import { useSnackbar } from 'notistack';
import { dashboardApi } from '../../services/api';
import StatCard from '../common/StatCard';
import { useAuth } from '../../context/AuthContext';

const GRADE_COLORS_MAP = ['#FFB300', '#29B6F6', '#66BB6A', '#FF7043'];
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const MOCK_REVENUE = [
  { month: 'Nov', collected: 420000, target: 500000 },
  { month: 'Dec', collected: 380000, target: 500000 },
  { month: 'Jan', collected: 510000, target: 520000 },
  { month: 'Feb', collected: 495000, target: 520000 },
  { month: 'Mar', collected: 540000, target: 550000 },
  { month: 'Apr', collected: 505000, target: 550000 },
];

const MOCK_ATTENDANCE = [
  { date: 'Mon', present: 142, absent: 18 },
  { date: 'Tue', present: 148, absent: 12 },
  { date: 'Wed', present: 135, absent: 25 },
  { date: 'Thu', present: 150, absent: 10 },
  { date: 'Fri', present: 138, absent: 22 },
];

const RECENT_ACTIVITIES = [
  { child: 'Aarav Sharma', activity: 'Finger Painting', class: 'LKG-A', time: '10:30 AM', emoji: '🎨' },
  { child: 'Priya Patel', activity: 'Story Time', class: 'Nursery-B', time: '11:00 AM', emoji: '📚' },
  { child: 'Riya Gupta', activity: 'Music & Dance', class: 'UKG-A', time: '11:30 AM', emoji: '🎵' },
  { child: 'Arjun Singh', activity: 'Outdoor Play', class: 'Pre-Nursery', time: '12:00 PM', emoji: '⚽' },
];

export default function AdminDashboard() {
  const navigate = useNavigate();
  const { enqueueSnackbar } = useSnackbar();
  const { user, isSuperAdmin } = useAuth();
  const [stats, setStats] = useState(null);
  const [enrollmentData, setEnrollmentData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [tabValue, setTabValue] = useState(0);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [statsRes, enrollmentRes] = await Promise.all([
        dashboardApi.getAdminStats(),
        dashboardApi.getEnrollmentByGrade(),
      ]);
      setStats(statsRes.data.data);
      setEnrollmentData(enrollmentRes.data.data.map((item, i) => ({
        name: item._id,
        value: item.count,
        color: GRADE_COLORS_MAP[i % GRADE_COLORS_MAP.length],
      })));
    } catch (err) {
      enqueueSnackbar('Failed to load dashboard data', { variant: 'error' });
      setStats({
        totalChildren: 248, activeChildren: 235, totalTeachers: 18,
        todayPresent: 198, attendanceRate: 84, monthlyRevenue: 525000,
        pendingFees: 125000, todayActivities: 42,
        recentEnrollments: [],
      });
      setEnrollmentData([
        { name: 'Pre-Nursery', value: 45, color: '#FF7043' },
        { name: 'Nursery', value: 68, color: '#FFB300' },
        { name: 'LKG', value: 72, color: '#66BB6A' },
        { name: 'UKG', value: 63, color: '#29B6F6' },
      ]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchData(); }, []);

  const formatCurrency = (v) => `₹${(v / 1000).toFixed(0)}K`;

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '60vh' }}>
        <CircularProgress size={48} />
      </Box>
    );
  }

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 3 }}>
        <Box>
          <Typography variant="h4" fontWeight={800} gutterBottom>
            📊 Dashboard
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {isSuperAdmin() ? 'System-wide overview' : `${user?.branch?.name || 'Branch'} overview`}
            {' — '}{new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
          </Typography>
        </Box>
        <Button startIcon={<Refresh />} onClick={fetchData} variant="outlined" sx={{ borderRadius: 3 }}>
          Refresh
        </Button>
      </Box>

      <Grid container spacing={2.5} sx={{ mb: 3 }}>
        <Grid item xs={6} sm={3}>
          <StatCard title="Total Children" value={stats?.totalChildren} subtitle={`${stats?.activeChildren} active`}
            icon={ChildCare} color="primary" trend={5} />
        </Grid>
        <Grid item xs={6} sm={3}>
          <StatCard title="Today's Attendance" value={`${stats?.attendanceRate}%`}
            subtitle={`${stats?.todayPresent} present`} icon={EventNote} color="success" trend={2} />
        </Grid>
        <Grid item xs={6} sm={3}>
          <StatCard title="Monthly Revenue" value={formatCurrency(stats?.monthlyRevenue || 0)}
            subtitle="This month" icon={Payment} color="secondary" trend={8} />
        </Grid>
        <Grid item xs={6} sm={3}>
          <StatCard title="Pending Fees" value={formatCurrency(stats?.pendingFees || 0)}
            subtitle="Outstanding" icon={TrendingUp} color="warning" trend={-3} />
        </Grid>
      </Grid>

      <Grid container spacing={2.5} sx={{ mb: 3 }}>
        <Grid item xs={12} md={8}>
          <Card>
            <CardHeader
              title={<Typography variant="h6" fontWeight={700}>📅 Weekly Attendance</Typography>}
              action={
                <Tabs value={tabValue} onChange={(e, v) => setTabValue(v)} sx={{ minHeight: 36 }}>
                  <Tab label="Week" sx={{ minHeight: 36, py: 0 }} />
                  <Tab label="Month" sx={{ minHeight: 36, py: 0 }} />
                </Tabs>
              }
            />
            <CardContent sx={{ pt: 0 }}>
              <ResponsiveContainer width="100%" height={240}>
                <BarChart data={MOCK_ATTENDANCE} margin={{ top: 5, right: 10, left: -10, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="date" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip formatter={(v, n) => [v, n === 'present' ? 'Present' : 'Absent']} />
                  <Legend formatter={(v) => v === 'present' ? 'Present' : 'Absent'} />
                  <Bar dataKey="present" fill="#66BB6A" radius={[6, 6, 0, 0]} name="present" />
                  <Bar dataKey="absent" fill="#EF5350" radius={[6, 6, 0, 0]} name="absent" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card sx={{ height: '100%' }}>
            <CardHeader title={<Typography variant="h6" fontWeight={700}>🎓 Enrollment by Grade</Typography>} />
            <CardContent sx={{ pt: 0 }}>
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie data={enrollmentData} cx="50%" cy="50%" innerRadius={55} outerRadius={85}
                    paddingAngle={4} dataKey="value">
                    {enrollmentData.map((entry, i) => (
                      <Cell key={i} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(v, n) => [v, 'Children']} />
                </PieChart>
              </ResponsiveContainer>
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mt: 1 }}>
                {enrollmentData.map((item) => (
                  <Chip key={item.name} label={`${item.name}: ${item.value}`} size="small"
                    sx={{ bgcolor: `${item.color}20`, color: item.color, fontWeight: 700, fontSize: '0.7rem' }} />
                ))}
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Grid container spacing={2.5}>
        <Grid item xs={12} md={7}>
          <Card>
            <CardHeader
              title={<Typography variant="h6" fontWeight={700}>💰 Fee Collection Trend</Typography>}
              action={<Button size="small" endIcon={<ArrowForward />} onClick={() => navigate('/fees')}>View All</Button>}
            />
            <CardContent sx={{ pt: 0 }}>
              <ResponsiveContainer width="100%" height={220}>
                <AreaChart data={MOCK_REVENUE} margin={{ top: 5, right: 10, left: -10, bottom: 5 }}>
                  <defs>
                    <linearGradient id="collectGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#29B6F6" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#29B6F6" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="targetGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#FFB300" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#FFB300" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                  <YAxis tickFormatter={(v) => `₹${v / 1000}K`} tick={{ fontSize: 11 }} />
                  <Tooltip formatter={(v) => [`₹${(v / 1000).toFixed(0)}K`]} />
                  <Legend />
                  <Area type="monotone" dataKey="target" stroke="#FFB300" fill="url(#targetGradient)" strokeWidth={2} name="Target" />
                  <Area type="monotone" dataKey="collected" stroke="#29B6F6" fill="url(#collectGradient)" strokeWidth={2} name="Collected" />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={5}>
          <Card sx={{ height: '100%' }}>
            <CardHeader
              title={<Typography variant="h6" fontWeight={700}>🎯 Today's Activities</Typography>}
              action={<Button size="small" endIcon={<ArrowForward />}>View All</Button>}
            />
            <CardContent sx={{ pt: 0 }}>
              <List disablePadding>
                {RECENT_ACTIVITIES.map((activity, i) => (
                  <React.Fragment key={i}>
                    <ListItem sx={{ px: 0, py: 1 }}>
                      <ListItemAvatar>
                        <Avatar sx={{ bgcolor: '#FFF3E0', fontSize: '1.2rem', width: 40, height: 40 }}>
                          {activity.emoji}
                        </Avatar>
                      </ListItemAvatar>
                      <ListItemText
                        primary={<Typography variant="body2" fontWeight={700}>{activity.child}</Typography>}
                        secondary={
                          <Box sx={{ display: 'flex', gap: 1, alignItems: 'center', mt: 0.3 }}>
                            <Chip label={activity.activity} size="small" sx={{ fontSize: '0.65rem', height: 18 }} />
                            <Typography variant="caption" color="text.disabled">{activity.class} · {activity.time}</Typography>
                          </Box>
                        }
                      />
                    </ListItem>
                    {i < RECENT_ACTIVITIES.length - 1 && <Divider />}
                  </React.Fragment>
                ))}
              </List>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {isSuperAdmin() && (
        <Grid container spacing={2.5} sx={{ mt: 0.5 }}>
          <Grid item xs={12}>
            <Card>
              <CardHeader title={<Typography variant="h6" fontWeight={700}>🏫 Branch Performance</Typography>} />
              <CardContent sx={{ pt: 0 }}>
                {[
                  { name: 'Koramangala Branch', city: 'Bangalore', children: 248, capacity: 300, revenue: 525000, color: '#FFB300' },
                  { name: 'Indiranagar Branch', city: 'Bangalore', children: 195, capacity: 250, revenue: 412000, color: '#29B6F6' },
                  { name: 'HSR Layout Branch', city: 'Bangalore', children: 312, capacity: 350, revenue: 658000, color: '#66BB6A' },
                  { name: 'Whitefield Branch', city: 'Bangalore', children: 180, capacity: 280, revenue: 385000, color: '#FF7043' },
                ].map((branch) => (
                  <Box key={branch.name} sx={{ mb: 2 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                      <Box>
                        <Typography variant="body2" fontWeight={700}>{branch.name}</Typography>
                        <Typography variant="caption" color="text.secondary">{branch.city} · {branch.children}/{branch.capacity} children</Typography>
                      </Box>
                      <Typography variant="body2" fontWeight={700} color="success.main">
                        ₹{(branch.revenue / 1000).toFixed(0)}K
                      </Typography>
                    </Box>
                    <LinearProgress
                      variant="determinate"
                      value={Math.round((branch.children / branch.capacity) * 100)}
                      sx={{ height: 8, borderRadius: 4, bgcolor: '#f0f0f0', '& .MuiLinearProgress-bar': { bgcolor: branch.color } }}
                    />
                  </Box>
                ))}
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      )}
    </Box>
  );
}
