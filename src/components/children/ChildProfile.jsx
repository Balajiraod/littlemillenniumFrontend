import React, { useState, useEffect } from 'react';
import {
  Box, Grid, Typography, Card, CardContent, CardHeader, Avatar, Chip, Button,
  Tabs, Tab, LinearProgress, Paper, List, ListItem, ListItemText, Divider,
  IconButton, CircularProgress, Rating,
} from '@mui/material';
import { ArrowBack, Edit, QrCode2, Download, MedicalServices, FamilyRestroom, Assessment, EventNote, LocalActivity } from '@mui/icons-material';
import { useNavigate, useParams } from 'react-router-dom';
import { RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import { childrenApi } from '../../services/api';
import { GRADE_COLORS } from '../../theme';

const MOCK_CHILD = {
  _id: '1', firstName: 'Aarav', lastName: 'Sharma', admissionNumber: 'LM2024001',
  dateOfBirth: '2019-03-15', gender: 'Male', grade: 'LKG', section: 'A',
  status: 'active', academicYear: '2024-2025',
  photo: null,
  class: { name: 'LKG-A', grade: 'LKG', section: 'A' },
  branch: { name: 'Koramangala Branch', code: 'KOR', address: { city: 'Bangalore' } },
  parents: [
    { relation: 'Father', name: 'Rajesh Sharma', phone: '9876543210', email: 'rajesh@email.com', occupation: 'Software Engineer', isPrimary: true },
    { relation: 'Mother', name: 'Sunita Sharma', phone: '9876543211', email: 'sunita@email.com', occupation: 'Teacher', isPrimary: false },
  ],
  medical: { bloodGroup: 'B+', allergies: ['Peanuts'], conditions: [], doctorName: 'Dr. Priya Mehta', doctorPhone: '9988776655', emergencyContact: { name: 'Grandma', phone: '9876500001', relation: 'Grandmother' } },
  developmentProfile: { cognitive: 75, motor: 80, emotional: 70, language: 85, social: 78, lastUpdated: new Date() },
  transport: { isEnrolled: true, route: { routeName: 'Route 3 - HSR' }, pickupPoint: 'Near Park', dropPoint: 'Gate 1' },
};

const DEV_TREND = [
  { month: 'Jan', cognitive: 60, motor: 65, language: 70 },
  { month: 'Feb', cognitive: 65, motor: 70, language: 73 },
  { month: 'Mar', cognitive: 70, motor: 75, language: 78 },
  { month: 'Apr', cognitive: 75, motor: 80, language: 85 },
];

export default function ChildProfile() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [child, setChild] = useState(MOCK_CHILD);
  const [loading, setLoading] = useState(false);
  const [tabValue, setTabValue] = useState(0);

  const radarData = child ? [
    { subject: 'Cognitive', score: child.developmentProfile?.cognitive || 0 },
    { subject: 'Motor', score: child.developmentProfile?.motor || 0 },
    { subject: 'Emotional', score: child.developmentProfile?.emotional || 0 },
    { subject: 'Language', score: child.developmentProfile?.language || 0 },
    { subject: 'Social', score: child.developmentProfile?.social || 0 },
  ] : [];

  const getAge = () => {
    const today = new Date();
    const dob = new Date(child.dateOfBirth);
    const y = today.getFullYear() - dob.getFullYear();
    const m = today.getMonth() - dob.getMonth();
    return `${y} yrs ${m < 0 ? m + 12 : m} months`;
  };

  if (loading) return <Box sx={{ display: 'flex', justifyContent: 'center', mt: 8 }}><CircularProgress /></Box>;

  return (
    <Box sx={{ maxWidth: 1000, mx: 'auto' }}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
        <IconButton onClick={() => navigate('/children')}><ArrowBack /></IconButton>
        <Typography variant="h4" fontWeight={800} sx={{ flex: 1 }}>Child Profile</Typography>
        <Button variant="outlined" startIcon={<QrCode2 />}>QR Code</Button>
        <Button variant="contained" startIcon={<Edit />}>Edit</Button>
      </Box>

      <Card sx={{ mb: 3, background: `linear-gradient(135deg, ${GRADE_COLORS[child.grade] || '#FFB300'} 0%, ${GRADE_COLORS[child.grade] || '#FF8F00'}CC 100%)`, color: 'white' }}>
        <CardContent>
          <Box sx={{ display: 'flex', gap: 3, alignItems: 'flex-start', flexWrap: 'wrap' }}>
            <Avatar sx={{ width: 90, height: 90, fontSize: '2.5rem', bgcolor: 'rgba(255,255,255,0.3)', border: '3px solid white', flexShrink: 0 }}>
              {child.gender === 'Female' ? '👧' : '👦'}
            </Avatar>
            <Box sx={{ flex: 1 }}>
              <Typography variant="h4" fontWeight={900}>{child.firstName} {child.lastName}</Typography>
              <Typography sx={{ opacity: 0.85, mb: 1 }}>
                #{child.admissionNumber} · {child.grade} - Section {child.section} · {child.academicYear}
              </Typography>
              <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                <Chip label={child.status} sx={{ bgcolor: 'rgba(255,255,255,0.3)', color: 'white', fontWeight: 700 }} />
                <Chip label={`🎂 Age: ${getAge()}`} sx={{ bgcolor: 'rgba(255,255,255,0.25)', color: 'white', fontWeight: 600 }} />
                <Chip label={`🩸 ${child.medical?.bloodGroup}`} sx={{ bgcolor: 'rgba(255,255,255,0.25)', color: 'white' }} />
                <Chip label={`🏫 ${child.branch?.name}`} sx={{ bgcolor: 'rgba(255,255,255,0.25)', color: 'white' }} />
              </Box>
            </Box>
          </Box>
        </CardContent>
      </Card>

      <Tabs value={tabValue} onChange={(e, v) => setTabValue(v)} sx={{ mb: 2 }}>
        <Tab label="👤 Overview" />
        <Tab label="🧠 Development" />
        <Tab label="👨‍👩‍👧 Parents" />
        <Tab label="🏥 Medical" />
        <Tab label="🚌 Transport" />
      </Tabs>

      {tabValue === 0 && (
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <Card>
              <CardHeader title={<Typography variant="h6" fontWeight={700}>📊 Development Summary</Typography>} />
              <CardContent sx={{ pt: 0 }}>
                <ResponsiveContainer width="100%" height={180}>
                  <RadarChart data={radarData}>
                    <PolarGrid stroke="#f0f0f0" />
                    <PolarAngleAxis dataKey="subject" tick={{ fontSize: 11, fontWeight: 600 }} />
                    <PolarRadiusAxis domain={[0, 100]} tick={false} />
                    <Radar dataKey="score" stroke="#FFB300" fill="#FFB300" fillOpacity={0.25} strokeWidth={2} />
                  </RadarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Card sx={{ height: '100%' }}>
              <CardHeader title={<Typography variant="h6" fontWeight={700}>📈 Progress Trend</Typography>} />
              <CardContent sx={{ pt: 0 }}>
                <ResponsiveContainer width="100%" height={180}>
                  <LineChart data={DEV_TREND}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                    <YAxis domain={[0, 100]} tick={{ fontSize: 11 }} />
                    <Tooltip />
                    <Line type="monotone" dataKey="cognitive" stroke="#FFB300" strokeWidth={2} dot={{ r: 4 }} />
                    <Line type="monotone" dataKey="motor" stroke="#66BB6A" strokeWidth={2} dot={{ r: 4 }} />
                    <Line type="monotone" dataKey="language" stroke="#29B6F6" strokeWidth={2} dot={{ r: 4 }} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      )}

      {tabValue === 1 && (
        <Grid container spacing={2}>
          {[
            { key: 'cognitive', label: 'Cognitive', color: '#FFB300', emoji: '🧠', desc: 'Problem solving, memory, pattern recognition' },
            { key: 'motor', label: 'Motor Skills', color: '#66BB6A', emoji: '🏃', desc: 'Fine and gross motor development' },
            { key: 'emotional', label: 'Emotional', color: '#EF5350', emoji: '❤️', desc: 'Self-regulation, empathy, resilience' },
            { key: 'language', label: 'Language', color: '#29B6F6', emoji: '🗣️', desc: 'Vocabulary, communication, literacy' },
            { key: 'social', label: 'Social', color: '#AB47BC', emoji: '🤝', desc: 'Peer interaction, teamwork, sharing' },
          ].map(area => (
            <Grid item xs={12} sm={6} key={area.key}>
              <Card sx={{ border: `2px solid ${area.color}20` }}>
                <CardContent>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1.5 }}>
                    <Box>
                      <Typography variant="body1" fontWeight={700}>{area.emoji} {area.label}</Typography>
                      <Typography variant="caption" color="text.secondary">{area.desc}</Typography>
                    </Box>
                    <Box sx={{ textAlign: 'right' }}>
                      <Typography variant="h5" fontWeight={800} sx={{ color: area.color }}>
                        {child.developmentProfile?.[area.key] || 0}%
                      </Typography>
                    </Box>
                  </Box>
                  <LinearProgress variant="determinate" value={child.developmentProfile?.[area.key] || 0}
                    sx={{ height: 10, borderRadius: 5, '& .MuiLinearProgress-bar': { bgcolor: area.color } }} />
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}

      {tabValue === 2 && (
        <Grid container spacing={2}>
          {child.parents.map((parent, i) => (
            <Grid item xs={12} sm={6} key={i}>
              <Card sx={{ border: parent.isPrimary ? '2px solid #FFB300' : '1px solid #e0e0e0' }}>
                <CardContent>
                  {parent.isPrimary && <Chip label="Primary Contact" size="small" color="primary" sx={{ mb: 1 }} />}
                  <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
                    <Avatar sx={{ width: 56, height: 56, bgcolor: 'primary.light', fontSize: '1.2rem' }}>
                      {parent.relation === 'Father' ? '👨' : '👩'}
                    </Avatar>
                    <Box>
                      <Typography variant="h6" fontWeight={700}>{parent.name}</Typography>
                      <Chip label={parent.relation} size="small" variant="outlined" />
                    </Box>
                  </Box>
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
                    <Typography variant="body2">📞 {parent.phone}</Typography>
                    <Typography variant="body2">✉️ {parent.email}</Typography>
                    <Typography variant="body2">💼 {parent.occupation}</Typography>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}

      {tabValue === 3 && (
        <Card>
          <CardHeader title={<Typography variant="h6" fontWeight={700}>🏥 Medical Information</Typography>} />
          <CardContent>
            <Grid container spacing={2}>
              <Grid item xs={12} sm={3}><Paper variant="outlined" sx={{ p: 2, textAlign: 'center', borderRadius: 2 }}><Typography variant="h3" sx={{ color: '#EF5350' }}>🩸</Typography><Typography variant="h6" fontWeight={800}>{child.medical?.bloodGroup}</Typography><Typography variant="caption">Blood Group</Typography></Paper></Grid>
              <Grid item xs={12} sm={9}>
                <Grid container spacing={1}>
                  <Grid item xs={12}><Typography variant="subtitle2" fontWeight={700}>Allergies</Typography>{child.medical?.allergies?.length > 0 ? child.medical.allergies.map(a => <Chip key={a} label={a} color="error" size="small" sx={{ mr: 0.5 }} />) : <Typography variant="body2" color="text.secondary">None reported</Typography>}</Grid>
                  <Grid item xs={12}><Divider /></Grid>
                  <Grid item xs={6}><Typography variant="caption" color="text.secondary">Doctor</Typography><Typography variant="body2" fontWeight={600}>{child.medical?.doctorName}</Typography><Typography variant="body2">{child.medical?.doctorPhone}</Typography></Grid>
                  <Grid item xs={6}><Typography variant="caption" color="text.secondary">Emergency Contact</Typography><Typography variant="body2" fontWeight={600}>{child.medical?.emergencyContact?.name}</Typography><Typography variant="body2">{child.medical?.emergencyContact?.phone} ({child.medical?.emergencyContact?.relation})</Typography></Grid>
                </Grid>
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      )}

      {tabValue === 4 && (
        <Card>
          <CardHeader title={<Typography variant="h6" fontWeight={700}>🚌 Transport Details</Typography>} />
          <CardContent>
            {child.transport?.isEnrolled ? (
              <Grid container spacing={2}>
                <Grid item xs={12} sm={4}><Paper variant="outlined" sx={{ p: 2, borderRadius: 2, textAlign: 'center' }}><Typography sx={{ fontSize: '2rem' }}>🚌</Typography><Typography variant="body2" fontWeight={700}>{child.transport?.route?.routeName}</Typography><Typography variant="caption" color="text.secondary">Route</Typography></Paper></Grid>
                <Grid item xs={12} sm={4}><Paper variant="outlined" sx={{ p: 2, borderRadius: 2, textAlign: 'center' }}><Typography sx={{ fontSize: '2rem' }}>📍</Typography><Typography variant="body2" fontWeight={700}>{child.transport?.pickupPoint}</Typography><Typography variant="caption" color="text.secondary">Pickup Point</Typography></Paper></Grid>
                <Grid item xs={12} sm={4}><Paper variant="outlined" sx={{ p: 2, borderRadius: 2, textAlign: 'center' }}><Typography sx={{ fontSize: '2rem' }}>🏠</Typography><Typography variant="body2" fontWeight={700}>{child.transport?.dropPoint}</Typography><Typography variant="caption" color="text.secondary">Drop Point</Typography></Paper></Grid>
              </Grid>
            ) : (
              <Box sx={{ textAlign: 'center', py: 4 }}>
                <Typography sx={{ fontSize: '3rem' }}>🚶</Typography>
                <Typography variant="body1" color="text.secondary">Not enrolled in transport service</Typography>
                <Button variant="outlined" sx={{ mt: 2 }}>Enroll in Transport</Button>
              </Box>
            )}
          </CardContent>
        </Card>
      )}
    </Box>
  );
}
