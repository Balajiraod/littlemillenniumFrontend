import React, { useState } from 'react';
import {
  Box, Grid, Typography, Card, CardContent, Avatar, Chip, Button,
  TextField, InputAdornment, Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, Paper, IconButton, Tooltip, Dialog, DialogTitle,
  DialogContent, DialogActions, LinearProgress, Rating, Divider,
} from '@mui/material';
import { Search, Add, Edit, Visibility, School, Star, Email, Phone } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

const MOCK_TEACHERS = [
  { _id: 't1', user: { firstName: 'Priya', lastName: 'Verma', email: 'priya@school.com', phone: '9876543210', avatar: null }, employeeId: 'EMP001', designation: 'Head Teacher', classes: [{ name: 'LKG-A' }, { name: 'LKG-B' }], subjects: ['Language', 'Arts'], experience: { years: 8 }, isActive: true, rating: 4.5 },
  { _id: 't2', user: { firstName: 'Rahul', lastName: 'Sharma', email: 'rahul@school.com', phone: '9876543211', avatar: null }, employeeId: 'EMP002', designation: 'Senior Teacher', classes: [{ name: 'UKG-A' }], subjects: ['Mathematics', 'Science'], experience: { years: 5 }, isActive: true, rating: 4.2 },
  { _id: 't3', user: { firstName: 'Anita', lastName: 'Singh', email: 'anita@school.com', phone: '9876543212', avatar: null }, employeeId: 'EMP003', designation: 'Teacher', classes: [{ name: 'Nursery-A' }], subjects: ['Music', 'Dance'], experience: { years: 3 }, isActive: true, rating: 4.8 },
  { _id: 't4', user: { firstName: 'Kiran', lastName: 'Kumar', email: 'kiran@school.com', phone: '9876543213', avatar: null }, employeeId: 'EMP004', designation: 'Assistant Teacher', classes: [{ name: 'Pre-Nursery' }], subjects: ['Art', 'Craft'], experience: { years: 2 }, isActive: true, rating: 4.0 },
];

const DESIGNATION_COLORS = {
  'Head Teacher': '#EF5350',
  'Senior Teacher': '#FFB300',
  'Teacher': '#66BB6A',
  'Assistant Teacher': '#29B6F6',
  'Activity Teacher': '#AB47BC',
};

export default function TeacherManagement() {
  const [search, setSearch] = useState('');
  const [teachers] = useState(MOCK_TEACHERS);
  const [selectedTeacher, setSelectedTeacher] = useState(null);

  const filtered = teachers.filter(t =>
    `${t.user.firstName} ${t.user.lastName}`.toLowerCase().includes(search.toLowerCase()) ||
    t.employeeId.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Box>
          <Typography variant="h4" fontWeight={800}>👩‍🏫 Teachers</Typography>
          <Typography variant="body2" color="text.secondary">{teachers.length} teachers on staff</Typography>
        </Box>
        <Button variant="contained" startIcon={<Add />}>Add Teacher</Button>
      </Box>

      <Grid container spacing={2} sx={{ mb: 3 }}>
        {[
          { label: 'Total Teachers', value: teachers.length, color: '#FFB300', emoji: '👩‍🏫' },
          { label: 'Head Teachers', value: teachers.filter(t => t.designation === 'Head Teacher').length, color: '#EF5350', emoji: '⭐' },
          { label: 'Avg Experience', value: `${Math.round(teachers.reduce((s, t) => s + t.experience.years, 0) / teachers.length)}y`, color: '#66BB6A', emoji: '🎓' },
          { label: 'Active', value: teachers.filter(t => t.isActive).length, color: '#29B6F6', emoji: '✅' },
        ].map(stat => (
          <Grid item xs={6} sm={3} key={stat.label}>
            <Card sx={{ textAlign: 'center', py: 1.5, border: `2px solid ${stat.color}20`, '&:hover': { border: `2px solid ${stat.color}` } }}>
              <Typography sx={{ fontSize: '1.8rem' }}>{stat.emoji}</Typography>
              <Typography variant="h5" fontWeight={800} sx={{ color: stat.color }}>{stat.value}</Typography>
              <Typography variant="caption" color="text.secondary" fontWeight={600}>{stat.label}</Typography>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Card>
        <CardContent sx={{ pb: '8px !important' }}>
          <TextField fullWidth placeholder="Search teachers by name or employee ID..." size="small"
            value={search} onChange={e => setSearch(e.target.value)}
            InputProps={{ startAdornment: <InputAdornment position="start"><Search color="action" /></InputAdornment> }}
            sx={{ maxWidth: 400 }} />
        </CardContent>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Teacher</TableCell>
                <TableCell>Employee ID</TableCell>
                <TableCell>Designation</TableCell>
                <TableCell>Classes</TableCell>
                <TableCell>Experience</TableCell>
                <TableCell>Rating</TableCell>
                <TableCell>Status</TableCell>
                <TableCell align="center">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filtered.map(teacher => (
                <TableRow key={teacher._id} hover>
                  <TableCell>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                      <Avatar sx={{ width: 40, height: 40, bgcolor: (DESIGNATION_COLORS[teacher.designation] || '#FFB300') + '30', color: DESIGNATION_COLORS[teacher.designation] || '#FFB300', fontWeight: 700 }}>
                        {teacher.user.firstName[0]}{teacher.user.lastName[0]}
                      </Avatar>
                      <Box>
                        <Typography variant="body2" fontWeight={700}>{teacher.user.firstName} {teacher.user.lastName}</Typography>
                        <Typography variant="caption" color="text.secondary">{teacher.user.email}</Typography>
                      </Box>
                    </Box>
                  </TableCell>
                  <TableCell><Typography variant="body2" fontWeight={600} color="primary">{teacher.employeeId}</Typography></TableCell>
                  <TableCell>
                    <Chip label={teacher.designation} size="small"
                      sx={{ bgcolor: (DESIGNATION_COLORS[teacher.designation] || '#FFB300') + '20', color: DESIGNATION_COLORS[teacher.designation] || '#FFB300', fontWeight: 700, fontSize: '0.7rem' }} />
                  </TableCell>
                  <TableCell>
                    <Box sx={{ display: 'flex', gap: 0.5, flexWrap: 'wrap' }}>
                      {teacher.classes.slice(0, 2).map(cls => (
                        <Chip key={cls.name} label={cls.name} size="small" variant="outlined" sx={{ fontSize: '0.65rem', height: 20 }} />
                      ))}
                      {teacher.classes.length > 2 && <Chip label={`+${teacher.classes.length - 2}`} size="small" sx={{ fontSize: '0.65rem', height: 20 }} />}
                    </Box>
                  </TableCell>
                  <TableCell><Typography variant="body2">{teacher.experience.years} years</Typography></TableCell>
                  <TableCell>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                      <Rating value={teacher.rating} precision={0.5} readOnly size="small" />
                      <Typography variant="caption" fontWeight={700}>({teacher.rating})</Typography>
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Chip label={teacher.isActive ? 'Active' : 'Inactive'} size="small" color={teacher.isActive ? 'success' : 'default'} />
                  </TableCell>
                  <TableCell align="center">
                    <Tooltip title="View Profile">
                      <IconButton size="small" onClick={() => setSelectedTeacher(teacher)}><Visibility fontSize="small" /></IconButton>
                    </Tooltip>
                    <Tooltip title="Edit">
                      <IconButton size="small"><Edit fontSize="small" /></IconButton>
                    </Tooltip>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Card>

      <Dialog open={!!selectedTeacher} onClose={() => setSelectedTeacher(null)} maxWidth="sm" fullWidth PaperProps={{ sx: { borderRadius: 3 } }}>
        {selectedTeacher && (
          <>
            <DialogTitle sx={{ pb: 0 }}>
              <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
                <Avatar sx={{ width: 60, height: 60, bgcolor: (DESIGNATION_COLORS[selectedTeacher.designation] || '#FFB300') + '30', color: DESIGNATION_COLORS[selectedTeacher.designation], fontWeight: 700, fontSize: '1.3rem' }}>
                  {selectedTeacher.user.firstName[0]}{selectedTeacher.user.lastName[0]}
                </Avatar>
                <Box>
                  <Typography variant="h6" fontWeight={800}>{selectedTeacher.user.firstName} {selectedTeacher.user.lastName}</Typography>
                  <Chip label={selectedTeacher.designation} size="small" sx={{ bgcolor: (DESIGNATION_COLORS[selectedTeacher.designation] || '#FFB300') + '20', color: DESIGNATION_COLORS[selectedTeacher.designation], fontWeight: 700 }} />
                </Box>
              </Box>
            </DialogTitle>
            <DialogContent>
              <Grid container spacing={1.5} sx={{ mt: 1 }}>
                <Grid item xs={6}><Paper variant="outlined" sx={{ p: 1.5, borderRadius: 2 }}><Typography variant="caption" color="text.secondary">Employee ID</Typography><Typography variant="body2" fontWeight={700}>{selectedTeacher.employeeId}</Typography></Paper></Grid>
                <Grid item xs={6}><Paper variant="outlined" sx={{ p: 1.5, borderRadius: 2 }}><Typography variant="caption" color="text.secondary">Experience</Typography><Typography variant="body2" fontWeight={700}>{selectedTeacher.experience.years} years</Typography></Paper></Grid>
                <Grid item xs={12}><Paper variant="outlined" sx={{ p: 1.5, borderRadius: 2 }}><Typography variant="caption" color="text.secondary">Contact</Typography><Typography variant="body2">📞 {selectedTeacher.user.phone}</Typography><Typography variant="body2">✉️ {selectedTeacher.user.email}</Typography></Paper></Grid>
                <Grid item xs={12}>
                  <Typography variant="caption" color="text.secondary">Classes</Typography>
                  <Box sx={{ display: 'flex', gap: 0.5, flexWrap: 'wrap', mt: 0.5 }}>
                    {selectedTeacher.classes.map(cls => <Chip key={cls.name} label={cls.name} size="small" color="primary" variant="outlined" />)}
                  </Box>
                </Grid>
                <Grid item xs={12}>
                  <Typography variant="caption" color="text.secondary">Subjects</Typography>
                  <Box sx={{ display: 'flex', gap: 0.5, flexWrap: 'wrap', mt: 0.5 }}>
                    {selectedTeacher.subjects.map(sub => <Chip key={sub} label={sub} size="small" variant="outlined" />)}
                  </Box>
                </Grid>
                <Grid item xs={12}><Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}><Typography variant="body2" fontWeight={600}>Rating:</Typography><Rating value={selectedTeacher.rating} precision={0.5} readOnly /><Typography variant="body2" fontWeight={700}>({selectedTeacher.rating}/5)</Typography></Box></Grid>
              </Grid>
            </DialogContent>
            <DialogActions><Button onClick={() => setSelectedTeacher(null)}>Close</Button><Button variant="contained" startIcon={<Edit />}>Edit Profile</Button></DialogActions>
          </>
        )}
      </Dialog>
    </Box>
  );
}
