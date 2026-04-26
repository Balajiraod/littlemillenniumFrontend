import React, { useState, useEffect } from 'react';
import {
  Box, Grid, Typography, Card, CardContent, CardHeader, Avatar, Chip, Button,
  LinearProgress, Paper, Divider, Select, MenuItem, FormControl, InputLabel,
  List, ListItem, ListItemText, IconButton, Tooltip, CircularProgress, Rating,
} from '@mui/material';
import {
  Assessment, Download, Publish, CheckCircle, ArrowForward, Star,
  Psychology, DirectionsRun, Favorite, Translate, People,
} from '@mui/icons-material';
import {
  RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip as RechartTooltip,
} from 'recharts';
import { useAuth } from '../../context/AuthContext';

const DEV_AREAS = [
  { key: 'cognitive', label: 'Cognitive', icon: Psychology, color: '#FFB300', emoji: '🧠' },
  { key: 'motor', label: 'Motor Skills', icon: DirectionsRun, color: '#66BB6A', emoji: '🏃' },
  { key: 'emotional', label: 'Emotional', icon: Favorite, color: '#EF5350', emoji: '❤️' },
  { key: 'language', label: 'Language', icon: Translate, color: '#29B6F6', emoji: '🗣️' },
  { key: 'social', label: 'Social', icon: People, color: '#AB47BC', emoji: '🤝' },
];

const MOCK_REPORT = {
  _id: 'r1',
  type: 'weekly',
  period: { from: '2024-04-15', to: '2024-04-19', label: 'Week of Apr 15', week: 3, month: 4, year: 2024 },
  child: { firstName: 'Aarav', lastName: 'Sharma', grade: 'LKG', photo: null, admissionNumber: 'LM2024001' },
  teacher: { firstName: 'Priya', lastName: 'Verma' },
  attendance: { present: 4, absent: 1, late: 0, totalDays: 5, percentage: 80 },
  development: {
    cognitive: { score: 8, observations: 'Shows excellent pattern recognition and problem-solving skills. Completed all puzzles independently.', strengths: ['Pattern recognition', 'Memory recall', 'Counting up to 50'], improvements: ['Shape identification', 'Color mixing concepts'] },
    motor: { score: 7, observations: 'Good control over pencil and scissors. Needs more practice with left-hand coordination.', strengths: ['Pencil grip', 'Running', 'Block building'], improvements: ['Scissor skills', 'Lacing activities'] },
    emotional: { score: 8, observations: 'Very well regulated emotions. Shows empathy towards classmates. Minor adjustment to separation from parents.', strengths: ['Self-regulation', 'Empathy', 'Sharing'], improvements: ['Independence from parents'] },
    language: { score: 9, observations: 'Excellent vocabulary for age. Speaks in complete sentences. Loves storytelling.', strengths: ['Vocabulary', 'Storytelling', 'Following instructions'], improvements: ['Pronunciation of certain sounds'] },
    social: { score: 7, observations: 'Gets along well with most peers. Prefers structured group activities over free play.', strengths: ['Teamwork', 'Classroom rules', 'Helping friends'], improvements: ['Initiating play', 'Conflict resolution'] },
  },
  activities: { participated: 12, totalActivities: 15, highlights: ['Made a paper airplane', 'Sang rhymes solo', 'Completed art project'], favoriteActivities: ['art', 'story', 'music'] },
  overallGrade: 'Very Good',
  teacherComments: 'Aarav has shown remarkable progress this week. His enthusiasm for learning is contagious! He participates actively in all activities and shows great potential. With continued support at home, particularly with reading, he will do wonderfully.',
  recommendations: ['Practice counting objects at home', 'Read picture books together daily', 'Encourage independent dressing and eating', 'Arrange playdates to develop social skills'],
  status: 'published',
};

export default function ProgressReport() {
  const { isParent, isAdmin, isTeacher } = useAuth();
  const [reports, setReports] = useState([MOCK_REPORT]);
  const [selected, setSelected] = useState(MOCK_REPORT);
  const [loading, setLoading] = useState(false);
  const [typeFilter, setTypeFilter] = useState('weekly');

  const radarData = DEV_AREAS.map(area => ({
    subject: area.label,
    score: selected?.development?.[area.key]?.score * 10 || 0,
  }));

  const attendanceChartData = [
    { name: 'Present', value: selected?.attendance?.present || 0, fill: '#66BB6A' },
    { name: 'Absent', value: selected?.attendance?.absent || 0, fill: '#EF5350' },
    { name: 'Late', value: selected?.attendance?.late || 0, fill: '#FFA726' },
  ];

  const GRADE_COLORS = {
    'Excellent': '#66BB6A',
    'Very Good': '#FFB300',
    'Good': '#29B6F6',
    'Satisfactory': '#FFA726',
    'Needs Improvement': '#EF5350',
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Box>
          <Typography variant="h4" fontWeight={800}>📊 Progress Reports</Typography>
          <Typography variant="body2" color="text.secondary">Track child development and learning milestones</Typography>
        </Box>
        <Box sx={{ display: 'flex', gap: 1 }}>
          <Button variant="outlined" startIcon={<Download />}>Download PDF</Button>
          {(isAdmin() || isTeacher()) && (
            <Button variant="contained" startIcon={<Publish />}>Generate Report</Button>
          )}
        </Box>
      </Box>

      <Grid container spacing={2.5}>
        <Grid item xs={12} md={4}>
          <Card sx={{ mb: 2 }}>
            <CardContent sx={{ p: 2 }}>
              <FormControl fullWidth size="small" sx={{ mb: 1.5 }}>
                <InputLabel>Report Type</InputLabel>
                <Select value={typeFilter} onChange={e => setTypeFilter(e.target.value)} label="Report Type">
                  <MenuItem value="weekly">Weekly</MenuItem>
                  <MenuItem value="monthly">Monthly</MenuItem>
                  <MenuItem value="quarterly">Quarterly</MenuItem>
                  <MenuItem value="annual">Annual</MenuItem>
                </Select>
              </FormControl>
            </CardContent>
          </Card>

          {reports.map(report => (
            <Card key={report._id} sx={{
              mb: 1.5, cursor: 'pointer', border: selected?._id === report._id ? '2px solid #FFB300' : '2px solid transparent',
              '&:hover': { borderColor: '#FFB300' },
            }} onClick={() => setSelected(report)}>
              <CardContent sx={{ p: 2 }}>
                <Box sx={{ display: 'flex', gap: 1.5, alignItems: 'center' }}>
                  <Avatar sx={{ bgcolor: '#FFF8E1', fontSize: '1.2rem' }}>
                    {report.child?.gender === 'Female' ? '👧' : '👦'}
                  </Avatar>
                  <Box sx={{ flex: 1 }}>
                    <Typography variant="body2" fontWeight={700}>{report.child?.firstName} {report.child?.lastName}</Typography>
                    <Typography variant="caption" color="text.secondary">{report.period?.label} · {report.type}</Typography>
                    <Box sx={{ mt: 0.5 }}>
                      <Chip label={report.status} size="small" color={report.status === 'published' ? 'success' : 'default'} sx={{ height: 18, fontSize: '0.6rem' }} />
                    </Box>
                  </Box>
                  <Chip label={report.overallGrade} size="small"
                    sx={{ bgcolor: (GRADE_COLORS[report.overallGrade] || '#FFB300') + '20', color: GRADE_COLORS[report.overallGrade] || '#FFB300', fontWeight: 700, fontSize: '0.65rem' }} />
                </Box>
              </CardContent>
            </Card>
          ))}
        </Grid>

        <Grid item xs={12} md={8}>
          {selected && (
            <Box>
              <Card sx={{ mb: 2, background: 'linear-gradient(135deg, #FFB300 0%, #FF8F00 100%)', color: 'white' }}>
                <CardContent>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
                      <Avatar sx={{ width: 60, height: 60, bgcolor: 'rgba(255,255,255,0.3)', fontSize: '1.4rem', border: '2px solid white' }}>
                        {selected.child?.firstName?.[0]}{selected.child?.lastName?.[0]}
                      </Avatar>
                      <Box>
                        <Typography variant="h5" fontWeight={800}>{selected.child?.firstName} {selected.child?.lastName}</Typography>
                        <Typography sx={{ opacity: 0.85 }}>{selected.child?.grade} · #{selected.child?.admissionNumber}</Typography>
                        <Typography variant="caption" sx={{ opacity: 0.7 }}>{selected.period?.label}</Typography>
                      </Box>
                    </Box>
                    <Box sx={{ textAlign: 'right' }}>
                      <Chip label={`⭐ ${selected.overallGrade}`} sx={{ bgcolor: 'rgba(255,255,255,0.3)', color: 'white', fontWeight: 800, fontSize: '0.85rem' }} />
                      <Typography variant="caption" display="block" sx={{ mt: 0.5, opacity: 0.8 }}>
                        By: {selected.teacher?.firstName} {selected.teacher?.lastName}
                      </Typography>
                    </Box>
                  </Box>
                </CardContent>
              </Card>

              <Grid container spacing={2} sx={{ mb: 2 }}>
                <Grid item xs={12} sm={5}>
                  <Card>
                    <CardHeader title={<Typography variant="subtitle1" fontWeight={700}>🧠 Development Radar</Typography>} />
                    <CardContent sx={{ pt: 0 }}>
                      <ResponsiveContainer width="100%" height={180}>
                        <RadarChart data={radarData}>
                          <PolarGrid stroke="#f0f0f0" />
                          <PolarAngleAxis dataKey="subject" tick={{ fontSize: 10, fontWeight: 600 }} />
                          <PolarRadiusAxis domain={[0, 100]} tick={false} />
                          <Radar dataKey="score" stroke="#FFB300" fill="#FFB300" fillOpacity={0.25} strokeWidth={2} />
                        </RadarChart>
                      </ResponsiveContainer>
                    </CardContent>
                  </Card>
                </Grid>
                <Grid item xs={12} sm={7}>
                  <Card sx={{ height: '100%' }}>
                    <CardHeader title={<Typography variant="subtitle1" fontWeight={700}>📅 Attendance Summary</Typography>} />
                    <CardContent sx={{ pt: 0 }}>
                      <Box sx={{ display: 'flex', gap: 2, mb: 1 }}>
                        {attendanceChartData.map(item => (
                          <Box key={item.name} sx={{ flex: 1, textAlign: 'center', p: 1, borderRadius: 2, bgcolor: item.fill + '15' }}>
                            <Typography variant="h5" fontWeight={800} sx={{ color: item.fill }}>{item.value}</Typography>
                            <Typography variant="caption" color="text.secondary">{item.name}</Typography>
                          </Box>
                        ))}
                      </Box>
                      <LinearProgress variant="determinate" value={selected.attendance?.percentage || 0}
                        sx={{ mb: 0.5, height: 10, '& .MuiLinearProgress-bar': { bgcolor: '#66BB6A' } }} />
                      <Typography variant="caption" color="text.secondary">Attendance: {selected.attendance?.percentage}%</Typography>
                    </CardContent>
                  </Card>
                </Grid>
              </Grid>

              <Card sx={{ mb: 2 }}>
                <CardHeader title={<Typography variant="subtitle1" fontWeight={700}>📈 Development Details</Typography>} />
                <CardContent sx={{ pt: 0 }}>
                  {DEV_AREAS.map(area => {
                    const dev = selected.development?.[area.key];
                    return (
                      <Box key={area.key} sx={{ mb: 2 }}>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 0.5 }}>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                            <Typography sx={{ fontSize: '1.1rem' }}>{area.emoji}</Typography>
                            <Typography variant="body2" fontWeight={700}>{area.label}</Typography>
                          </Box>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <Rating value={dev?.score / 2 || 0} precision={0.5} readOnly size="small" />
                            <Typography variant="body2" fontWeight={700} sx={{ color: area.color, minWidth: 24 }}>{dev?.score || 0}/10</Typography>
                          </Box>
                        </Box>
                        <LinearProgress variant="determinate" value={(dev?.score || 0) * 10}
                          sx={{ mb: 0.5, height: 6, '& .MuiLinearProgress-bar': { bgcolor: area.color } }} />
                        <Typography variant="caption" color="text.secondary">{dev?.observations}</Typography>
                        {dev?.strengths?.length > 0 && (
                          <Box sx={{ mt: 0.5, display: 'flex', gap: 0.5, flexWrap: 'wrap' }}>
                            {dev.strengths.map(s => <Chip key={s} label={s} size="small" color="success" variant="outlined" sx={{ fontSize: '0.6rem', height: 18 }} />)}
                          </Box>
                        )}
                      </Box>
                    );
                  })}
                </CardContent>
              </Card>

              <Card>
                <CardHeader title={<Typography variant="subtitle1" fontWeight={700}>👩‍🏫 Teacher's Comments</Typography>} />
                <CardContent sx={{ pt: 0 }}>
                  <Paper sx={{ p: 2, bgcolor: '#FFF8E1', borderRadius: 2, mb: 2 }}>
                    <Typography variant="body2" fontStyle="italic">"{selected.teacherComments}"</Typography>
                  </Paper>
                  <Typography variant="subtitle2" fontWeight={700} gutterBottom>💡 Recommendations for Home</Typography>
                  {selected.recommendations?.map((rec, i) => (
                    <Box key={i} sx={{ display: 'flex', gap: 1, mb: 0.5 }}>
                      <Typography variant="body2" color="primary.main">•</Typography>
                      <Typography variant="body2">{rec}</Typography>
                    </Box>
                  ))}
                </CardContent>
              </Card>
            </Box>
          )}
        </Grid>
      </Grid>
    </Box>
  );
}
