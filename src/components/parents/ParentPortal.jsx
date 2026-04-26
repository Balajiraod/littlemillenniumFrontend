import React, { useState } from 'react';
import {
  Box, Grid, Typography, Card, CardContent, CardHeader, Avatar, Chip, Button,
  List, ListItem, ListItemAvatar, ListItemText, Divider, TextField, Paper,
  IconButton, Badge, Tab, Tabs, LinearProgress, CircularProgress,
} from '@mui/material';
import {
  Send, Notifications, Chat, PhotoLibrary, Assessment, Payment,
  EventNote, LocalActivity, FamilyRestroom, CheckCircle, AccessTime,
} from '@mui/icons-material';

const ACTIVITY_FEED = [
  { id: 1, type: 'activity', time: '10:30 AM', title: 'Finger Painting 🎨', desc: 'Aarav participated enthusiastically in today\'s art activity!', media: null, mood: 'happy' },
  { id: 2, type: 'meal', time: '12:15 PM', title: 'Lunch Time 🍱', desc: 'Ate full lunch today including vegetables. 👏', mood: 'happy', mealDetails: { lunch: 'Full plate eaten' } },
  { id: 3, type: 'activity', time: '11:00 AM', title: 'Story Time 📚', desc: 'Listened attentively and answered questions correctly.', mood: 'excited' },
  { id: 4, type: 'nap', time: '1:00 PM', title: 'Nap Time 😴', desc: 'Slept for 45 minutes. Woke up refreshed.', mood: 'calm' },
  { id: 5, type: 'observation', time: '3:00 PM', title: 'Teacher Observation 📝', desc: 'Helped a friend with puzzle today. Shows great empathy!', mood: 'happy' },
];

const MESSAGES = [
  { id: 1, from: 'teacher', name: 'Ms. Priya Verma', text: 'Good morning! Aarav had a wonderful day today.', time: '3:45 PM', avatar: 'PV' },
  { id: 2, from: 'me', text: 'Thank you! He was very excited this morning.', time: '4:02 PM' },
  { id: 3, from: 'teacher', name: 'Ms. Priya Verma', text: 'He completed his art project independently today 🎨', time: '4:05 PM', avatar: 'PV' },
];

const MOOD_CONFIG = { happy: { emoji: '😊', color: '#66BB6A' }, excited: { emoji: '🤩', color: '#FFB300' }, calm: { emoji: '😌', color: '#29B6F6' }, tired: { emoji: '😴', color: '#AB47BC' } };
const TYPE_COLORS = { activity: '#FFB300', meal: '#66BB6A', nap: '#AB47BC', observation: '#29B6F6' };

export default function ParentPortal() {
  const [tabValue, setTabValue] = useState(0);
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState(MESSAGES);

  const sendMessage = () => {
    if (!message.trim()) return;
    setMessages(prev => [...prev, { id: prev.length + 1, from: 'me', text: message, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }]);
    setMessage('');
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Box>
          <Typography variant="h4" fontWeight={800}>👨‍👩‍👧 Parent Portal</Typography>
          <Typography variant="body2" color="text.secondary">Stay connected with your child's daily journey</Typography>
        </Box>
        <Badge badgeContent={3} color="error">
          <Button variant="outlined" startIcon={<Notifications />}>Notifications</Button>
        </Badge>
      </Box>

      <Card sx={{ mb: 2, background: 'linear-gradient(135deg, #29B6F6 0%, #0288D1 100%)', color: 'white' }}>
        <CardContent>
          <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
            <Avatar sx={{ width: 64, height: 64, fontSize: '1.8rem', bgcolor: 'rgba(255,255,255,0.3)', border: '2px solid white' }}>👦</Avatar>
            <Box sx={{ flex: 1 }}>
              <Typography variant="h5" fontWeight={800}>Aarav Sharma</Typography>
              <Typography sx={{ opacity: 0.85 }}>LKG - Section A · #LM2024001</Typography>
              <Box sx={{ display: 'flex', gap: 1, mt: 1 }}>
                <Chip label="✅ Present Today" sx={{ bgcolor: 'rgba(255,255,255,0.25)', color: 'white', fontWeight: 700, fontSize: '0.75rem' }} />
                <Chip label="😊 Happy Mood" sx={{ bgcolor: 'rgba(255,255,255,0.25)', color: 'white', fontWeight: 700, fontSize: '0.75rem' }} />
              </Box>
            </Box>
            <Box sx={{ textAlign: 'center' }}>
              <Typography variant="h4" fontWeight={900}>3:45</Typography>
              <Typography variant="caption" sx={{ opacity: 0.8 }}>Check-out time</Typography>
            </Box>
          </Box>
        </CardContent>
      </Card>

      <Tabs value={tabValue} onChange={(e, v) => setTabValue(v)} sx={{ mb: 2 }} variant="scrollable" scrollButtons="auto">
        <Tab label="📖 Daily Feed" />
        <Tab label="💬 Messages" />
        <Tab label="📊 Progress" />
        <Tab label="🖼️ Gallery" />
      </Tabs>

      {tabValue === 0 && (
        <Box>
          <Typography variant="subtitle1" fontWeight={700} gutterBottom>Today's Activities · {new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' })}</Typography>
          {ACTIVITY_FEED.map((item, i) => (
            <Card key={item.id} sx={{ mb: 1.5, border: `2px solid ${TYPE_COLORS[item.type]}20`, '&:hover': { boxShadow: 3 } }}>
              <CardContent sx={{ py: 1.5, px: 2 }}>
                <Box sx={{ display: 'flex', gap: 2, alignItems: 'flex-start' }}>
                  <Avatar sx={{ bgcolor: TYPE_COLORS[item.type] + '25', color: TYPE_COLORS[item.type], width: 44, height: 44, fontSize: '1.3rem' }}>
                    {MOOD_CONFIG[item.mood]?.emoji || '🌟'}
                  </Avatar>
                  <Box sx={{ flex: 1 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                      <Typography variant="body1" fontWeight={700}>{item.title}</Typography>
                      <Typography variant="caption" color="text.secondary">{item.time}</Typography>
                    </Box>
                    <Typography variant="body2" color="text.secondary" sx={{ mt: 0.3 }}>{item.desc}</Typography>
                    {item.type === 'activity' && (
                      <Chip label="🎨 View Photos" size="small" variant="outlined" sx={{ mt: 0.5, fontSize: '0.65rem', height: 20 }} />
                    )}
                  </Box>
                </Box>
              </CardContent>
            </Card>
          ))}
        </Box>
      )}

      {tabValue === 1 && (
        <Box sx={{ height: '60vh', display: 'flex', flexDirection: 'column' }}>
          <Card sx={{ flex: 1, display: 'flex', flexDirection: 'column', mb: 0 }}>
            <CardHeader
              avatar={<Avatar sx={{ bgcolor: 'primary.main', fontSize: '0.9rem' }}>PV</Avatar>}
              title={<Typography fontWeight={700}>Ms. Priya Verma</Typography>}
              subheader="Class Teacher · LKG-A"
              sx={{ borderBottom: '1px solid #f0f0f0' }}
            />
            <Box sx={{ flex: 1, overflowY: 'auto', p: 2, display: 'flex', flexDirection: 'column', gap: 1 }}>
              {messages.map(msg => (
                <Box key={msg.id} sx={{ display: 'flex', justifyContent: msg.from === 'me' ? 'flex-end' : 'flex-start', gap: 1 }}>
                  {msg.from === 'teacher' && (
                    <Avatar sx={{ width: 32, height: 32, bgcolor: 'primary.light', fontSize: '0.7rem' }}>{msg.avatar}</Avatar>
                  )}
                  <Paper sx={{
                    p: 1.5, maxWidth: '70%', borderRadius: msg.from === 'me' ? '18px 18px 4px 18px' : '18px 18px 18px 4px',
                    bgcolor: msg.from === 'me' ? 'primary.main' : '#F5F5F5',
                    color: msg.from === 'me' ? 'white' : 'text.primary',
                  }}>
                    <Typography variant="body2">{msg.text}</Typography>
                    <Typography variant="caption" sx={{ opacity: 0.7, display: 'block', textAlign: 'right', mt: 0.3 }}>{msg.time}</Typography>
                  </Paper>
                </Box>
              ))}
            </Box>
            <Box sx={{ p: 1.5, borderTop: '1px solid #f0f0f0', display: 'flex', gap: 1 }}>
              <TextField fullWidth size="small" placeholder="Type a message..." value={message}
                onChange={e => setMessage(e.target.value)}
                onKeyPress={e => e.key === 'Enter' && sendMessage()} />
              <IconButton color="primary" onClick={sendMessage} disabled={!message.trim()}>
                <Send />
              </IconButton>
            </Box>
          </Card>
        </Box>
      )}

      {tabValue === 2 && (
        <Grid container spacing={2}>
          {[
            { label: 'Cognitive', score: 75, color: '#FFB300', emoji: '🧠' },
            { label: 'Motor', score: 80, color: '#66BB6A', emoji: '🏃' },
            { label: 'Emotional', score: 70, color: '#EF5350', emoji: '❤️' },
            { label: 'Language', score: 85, color: '#29B6F6', emoji: '🗣️' },
            { label: 'Social', score: 78, color: '#AB47BC', emoji: '🤝' },
          ].map(area => (
            <Grid item xs={12} sm={6} key={area.label}>
              <Card>
                <CardContent sx={{ py: 2 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                    <Typography variant="body1" fontWeight={700}>{area.emoji} {area.label}</Typography>
                    <Typography variant="h6" fontWeight={800} sx={{ color: area.color }}>{area.score}%</Typography>
                  </Box>
                  <LinearProgress variant="determinate" value={area.score}
                    sx={{ height: 10, borderRadius: 5, '& .MuiLinearProgress-bar': { bgcolor: area.color } }} />
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}

      {tabValue === 3 && (
        <Grid container spacing={2}>
          {['🎨', '🎵', '⚽', '📚', '🌱', '🦋', '🎠', '🌈'].map((emoji, i) => (
            <Grid item xs={6} sm={4} md={3} key={i}>
              <Card sx={{ aspectRatio: '1', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', transition: 'transform 0.2s', '&:hover': { transform: 'scale(1.05)' } }}>
                <Typography sx={{ fontSize: '3rem' }}>{emoji}</Typography>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}
    </Box>
  );
}
