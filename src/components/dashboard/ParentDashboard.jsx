import React, { useState, useEffect } from 'react';
import {
  Box, Grid, Typography, Card, CardContent, CardHeader, Avatar,
  Chip, Button, List, ListItem, ListItemText, Divider, Paper,
  LinearProgress, CircularProgress, Tab, Tabs, Badge,
} from '@mui/material';
import {
  EventNote, Payment, Assessment, LocalActivity, Mood, Restaurant,
  NightsStay, Wc, DirectionsBus, ArrowForward, CheckCircle, Cancel, AccessTime,
} from '@mui/icons-material';
import { RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts';
import { useNavigate } from 'react-router-dom';
import { dashboardApi } from '../../services/api';
import { useAuth } from '../../context/AuthContext';

const MOOD_COLORS = { happy: '#66BB6A', excited: '#FFB300', calm: '#29B6F6', tired: '#AB47BC', sad: '#EF5350', cranky: '#FF7043', neutral: '#78909C' };
const MOOD_EMOJI = { happy: '😊', excited: '🤩', calm: '😌', tired: '😴', sad: '😢', cranky: '😤', neutral: '😐' };

export default function ParentDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedChild, setSelectedChild] = useState(0);

  useEffect(() => {
    dashboardApi.getParentDashboard()
      .then(res => setData(res.data.data))
      .catch(() => setData({
        children: [{
          child: { firstName: 'Aarav', lastName: 'Sharma', grade: 'LKG', photo: null, admissionNumber: 'LM2024001', developmentProfile: { cognitive: 75, motor: 80, emotional: 70, language: 85, social: 78 } },
          todayAttendance: { status: 'present', checkIn: { time: new Date() } },
          recentActivities: [
            { title: 'Finger Painting', type: 'art', mood: 'happy', date: new Date() },
            { title: 'Story Time', type: 'story', mood: 'excited', date: new Date(Date.now() - 86400000) },
          ],
          pendingFees: [{ invoiceNumber: 'INV-2024-001', balance: 12500, dueDate: new Date(Date.now() + 86400000 * 5), status: 'sent' }],
        }],
        unreadNotifications: 3,
        notifications: [],
      }))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Box sx={{ display: 'flex', justifyContent: 'center', mt: 8 }}><CircularProgress /></Box>;

  const childData = data?.children?.[selectedChild];
  const child = childData?.child;
  const devProfile = child?.developmentProfile;

  const radarData = devProfile ? [
    { subject: 'Cognitive', score: devProfile.cognitive },
    { subject: 'Motor', score: devProfile.motor },
    { subject: 'Emotional', score: devProfile.emotional },
    { subject: 'Language', score: devProfile.language },
    { subject: 'Social', score: devProfile.social },
  ] : [];

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Box>
          <Typography variant="h4" fontWeight={800}>👨‍👩‍👧 Parent Portal</Typography>
          <Typography variant="body2" color="text.secondary">Stay connected with your child's journey</Typography>
        </Box>
        {data?.unreadNotifications > 0 && (
          <Chip icon={<Badge badgeContent={data.unreadNotifications} color="error"><></></Badge>}
            label={`${data.unreadNotifications} New Notifications`} color="error" variant="outlined" />
        )}
      </Box>

      {data?.children?.length > 1 && (
        <Tabs value={selectedChild} onChange={(e, v) => setSelectedChild(v)} sx={{ mb: 2 }}>
          {data.children.map((c, i) => (
            <Tab key={i} label={`${c.child?.firstName} ${c.child?.lastName}`} />
          ))}
        </Tabs>
      )}

      {child && (
        <Grid container spacing={2.5}>
          <Grid item xs={12} md={4}>
            <Card sx={{ background: 'linear-gradient(135deg, #FFB300 0%, #FF8F00 100%)', color: 'white' }}>
              <CardContent sx={{ textAlign: 'center', py: 4 }}>
                <Avatar sx={{ width: 80, height: 80, mx: 'auto', mb: 2, fontSize: '2rem', bgcolor: 'rgba(255,255,255,0.3)', border: '3px solid white' }}>
                  {child.photo ? <img src={child.photo} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : `${child.firstName?.[0]}${child.lastName?.[0]}`}
                </Avatar>
                <Typography variant="h5" fontWeight={800}>{child.firstName} {child.lastName}</Typography>
                <Typography variant="body2" sx={{ opacity: 0.85 }}>{child.grade} · #{child.admissionNumber}</Typography>
                <Box sx={{ mt: 2, display: 'flex', gap: 1, justifyContent: 'center', flexWrap: 'wrap' }}>
                  <Chip label={childData?.todayAttendance?.status === 'present' ? '✅ Present Today' : '❌ Absent Today'}
                    sx={{ bgcolor: 'rgba(255,255,255,0.25)', color: 'white', fontWeight: 700 }} />
                </Box>
              </CardContent>
            </Card>

            {childData?.pendingFees?.length > 0 && (
              <Card sx={{ mt: 2, border: '2px solid #FFA726' }}>
                <CardContent sx={{ py: 2 }}>
                  <Typography variant="subtitle2" fontWeight={700} color="warning.dark" gutterBottom>
                    💳 Pending Fees
                  </Typography>
                  {childData.pendingFees.map((fee, i) => (
                    <Box key={i} sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <Box>
                        <Typography variant="body2" fontWeight={600}>{fee.invoiceNumber}</Typography>
                        <Typography variant="caption" color="text.secondary">
                          Due: {new Date(fee.dueDate).toLocaleDateString()}
                        </Typography>
                      </Box>
                      <Typography variant="body1" fontWeight={800} color="error.main">₹{fee.balance?.toLocaleString()}</Typography>
                    </Box>
                  ))}
                  <Button fullWidth variant="contained" color="warning" size="small" sx={{ mt: 1.5 }}
                    onClick={() => navigate('/fees')}>Pay Now</Button>
                </CardContent>
              </Card>
            )}
          </Grid>

          <Grid item xs={12} md={8}>
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <Card>
                  <CardHeader title={<Typography variant="h6" fontWeight={700}>🧠 Development Profile</Typography>} />
                  <CardContent sx={{ pt: 0 }}>
                    <ResponsiveContainer width="100%" height={200}>
                      <RadarChart data={radarData}>
                        <PolarGrid stroke="#f0f0f0" />
                        <PolarAngleAxis dataKey="subject" tick={{ fontSize: 12, fontWeight: 600 }} />
                        <PolarRadiusAxis domain={[0, 100]} tick={false} />
                        <Radar dataKey="score" stroke="#FFB300" fill="#FFB300" fillOpacity={0.25} strokeWidth={2} />
                      </RadarChart>
                    </ResponsiveContainer>
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mt: 1 }}>
                      {radarData.map(item => (
                        <Box key={item.subject} sx={{ flex: '1 0 30%' }}>
                          <Typography variant="caption" color="text.secondary">{item.subject}</Typography>
                          <LinearProgress variant="determinate" value={item.score}
                            sx={{ mt: 0.3, '& .MuiLinearProgress-bar': { bgcolor: '#FFB300' } }} />
                        </Box>
                      ))}
                    </Box>
                  </CardContent>
                </Card>
              </Grid>

              <Grid item xs={12}>
                <Card>
                  <CardHeader title={<Typography variant="h6" fontWeight={700}>🎯 Recent Activities</Typography>}
                    action={<Button size="small" endIcon={<ArrowForward />}>View All</Button>} />
                  <CardContent sx={{ pt: 0 }}>
                    <List disablePadding>
                      {(childData?.recentActivities || []).map((activity, i) => (
                        <ListItem key={i} sx={{ px: 0, py: 1 }}>
                          <Avatar sx={{ mr: 2, bgcolor: MOOD_COLORS[activity.mood] + '30', width: 40, height: 40 }}>
                            <Typography sx={{ fontSize: '1.2rem' }}>{MOOD_EMOJI[activity.mood] || '😊'}</Typography>
                          </Avatar>
                          <ListItemText
                            primary={<Typography variant="body2" fontWeight={700}>{activity.title}</Typography>}
                            secondary={
                              <Box sx={{ display: 'flex', gap: 1, mt: 0.3 }}>
                                <Chip label={activity.type} size="small" sx={{ fontSize: '0.6rem', height: 18 }} />
                                <Typography variant="caption" color="text.disabled">
                                  {new Date(activity.date).toLocaleDateString()}
                                </Typography>
                              </Box>
                            }
                          />
                        </ListItem>
                      ))}
                    </List>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>
          </Grid>
        </Grid>
      )}
    </Box>
  );
}
