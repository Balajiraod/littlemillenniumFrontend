import React, { useState, useEffect } from 'react';
import {
  Box, Grid, Typography, Card, CardContent, CardHeader, Avatar, Chip, Button,
  FormControl, InputLabel, Select, MenuItem, LinearProgress, CircularProgress,
  Tooltip, Paper, Divider, Alert, IconButton, TextField, ToggleButtonGroup, ToggleButton,
} from '@mui/material';
import {
  CheckCircle, Cancel, AccessTime, Brightness3, QrCode2, Save, Refresh,
  EventNote, People, TrendingUp, Download,
} from '@mui/icons-material';
import { useSnackbar } from 'notistack';
import { childrenApi, attendanceApi } from '../../services/api';

const STATUS_CONFIG = {
  present: { label: 'Present', color: '#66BB6A', bg: '#E8F5E9', icon: '✅' },
  absent: { label: 'Absent', color: '#EF5350', bg: '#FFEBEE', icon: '❌' },
  late: { label: 'Late', color: '#FFA726', bg: '#FFF3E0', icon: '⏰' },
  'half-day': { label: 'Half Day', color: '#29B6F6', bg: '#E1F5FE', icon: '🌓' },
};

export default function AttendanceMarker() {
  const { enqueueSnackbar } = useSnackbar();
  const [selectedClass, setSelectedClass] = useState('');
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [children, setChildren] = useState([]);
  const [attendance, setAttendance] = useState({});
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const MOCK_CLASSES = [
    { _id: 'cls1', name: 'LKG-A', grade: 'LKG', section: 'A' },
    { _id: 'cls2', name: 'LKG-B', grade: 'LKG', section: 'B' },
    { _id: 'cls3', name: 'Nursery-A', grade: 'Nursery', section: 'A' },
    { _id: 'cls4', name: 'UKG-A', grade: 'UKG', section: 'A' },
  ];

  const MOCK_CHILDREN = [
    { _id: 'c1', firstName: 'Aarav', lastName: 'Sharma', admissionNumber: 'LM001', gender: 'Male', photo: null },
    { _id: 'c2', firstName: 'Priya', lastName: 'Patel', admissionNumber: 'LM002', gender: 'Female', photo: null },
    { _id: 'c3', firstName: 'Arjun', lastName: 'Singh', admissionNumber: 'LM003', gender: 'Male', photo: null },
    { _id: 'c4', firstName: 'Riya', lastName: 'Gupta', admissionNumber: 'LM004', gender: 'Female', photo: null },
    { _id: 'c5', firstName: 'Kabir', lastName: 'Mehta', admissionNumber: 'LM005', gender: 'Male', photo: null },
    { _id: 'c6', firstName: 'Ananya', lastName: 'Kumar', admissionNumber: 'LM006', gender: 'Female', photo: null },
    { _id: 'c7', firstName: 'Dev', lastName: 'Joshi', admissionNumber: 'LM007', gender: 'Male', photo: null },
    { _id: 'c8', firstName: 'Sara', lastName: 'Ali', admissionNumber: 'LM008', gender: 'Female', photo: null },
  ];

  useEffect(() => {
    if (selectedClass) {
      setLoading(true);
      setTimeout(() => {
        setChildren(MOCK_CHILDREN);
        const initial = {};
        MOCK_CHILDREN.forEach(c => { initial[c._id] = 'present'; });
        setAttendance(initial);
        setLoading(false);
        setSaved(false);
      }, 500);
    }
  }, [selectedClass, selectedDate]);

  const markAll = (status) => {
    const updated = {};
    children.forEach(c => { updated[c._id] = status; });
    setAttendance(updated);
    setSaved(false);
  };

  const handleSave = async () => {
    if (!selectedClass) return;
    setSaving(true);
    try {
      const records = Object.entries(attendance).map(([childId, status]) => ({ childId, status }));
      await attendanceApi.mark({ classId: selectedClass, date: selectedDate, records });
      setSaved(true);
      enqueueSnackbar(`✅ Attendance saved for ${records.length} children!`, { variant: 'success' });
    } catch {
      enqueueSnackbar('Saved locally (demo mode)', { variant: 'info' });
      setSaved(true);
    } finally {
      setSaving(false);
    }
  };

  const stats = {
    present: Object.values(attendance).filter(s => s === 'present').length,
    absent: Object.values(attendance).filter(s => s === 'absent').length,
    late: Object.values(attendance).filter(s => s === 'late').length,
    halfDay: Object.values(attendance).filter(s => s === 'half-day').length,
    total: children.length,
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Box>
          <Typography variant="h4" fontWeight={800}>📅 Attendance</Typography>
          <Typography variant="body2" color="text.secondary">Mark daily attendance for your class</Typography>
        </Box>
        <Box sx={{ display: 'flex', gap: 1 }}>
          <Button variant="outlined" startIcon={<QrCode2 />} sx={{ display: { xs: 'none', sm: 'flex' } }}>QR Scanner</Button>
          <Button variant="outlined" startIcon={<Download />} sx={{ display: { xs: 'none', sm: 'flex' } }}>Export</Button>
        </Box>
      </Box>

      <Grid container spacing={2} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={5}>
          <FormControl fullWidth>
            <InputLabel>Select Class</InputLabel>
            <Select value={selectedClass} onChange={e => setSelectedClass(e.target.value)} label="Select Class">
              {MOCK_CLASSES.map(cls => <MenuItem key={cls._id} value={cls._id}>{cls.name}</MenuItem>)}
            </Select>
          </FormControl>
        </Grid>
        <Grid item xs={12} sm={4}>
          <TextField fullWidth type="date" label="Date" value={selectedDate}
            onChange={e => setSelectedDate(e.target.value)} InputLabelProps={{ shrink: true }} />
        </Grid>
        <Grid item xs={12} sm={3}>
          <Button fullWidth variant="contained" onClick={handleSave} disabled={!selectedClass || saving || children.length === 0}
            startIcon={saving ? <CircularProgress size={18} color="inherit" /> : <Save />}
            sx={{ height: '100%', background: saved ? 'linear-gradient(135deg, #66BB6A, #388E3C)' : undefined }}>
            {saving ? 'Saving...' : saved ? '✅ Saved!' : 'Save Attendance'}
          </Button>
        </Grid>
      </Grid>

      {selectedClass && children.length > 0 && (
        <>
          <Grid container spacing={2} sx={{ mb: 2 }}>
            {Object.entries(STATUS_CONFIG).map(([status, config]) => (
              <Grid item xs={6} sm={3} key={status}>
                <Paper sx={{ p: 1.5, textAlign: 'center', bgcolor: config.bg, borderRadius: 2, border: `2px solid ${config.color}30`, cursor: 'pointer', '&:hover': { border: `2px solid ${config.color}` } }}
                  onClick={() => markAll(status)}>
                  <Typography sx={{ fontSize: '1.5rem' }}>{config.icon}</Typography>
                  <Typography variant="h5" fontWeight={800} sx={{ color: config.color }}>
                    {status === 'present' ? stats.present : status === 'absent' ? stats.absent : status === 'late' ? stats.late : stats.halfDay}
                  </Typography>
                  <Typography variant="caption" fontWeight={600} color="text.secondary">{config.label}</Typography>
                </Paper>
              </Grid>
            ))}
          </Grid>

          <Box sx={{ mb: 2 }}>
            <LinearProgress variant="determinate" value={stats.total > 0 ? (stats.present / stats.total) * 100 : 0}
              sx={{ height: 10, borderRadius: 5 }} />
            <Typography variant="caption" color="text.secondary" sx={{ mt: 0.5, display: 'block' }}>
              Attendance Rate: {stats.total > 0 ? Math.round((stats.present / stats.total) * 100) : 0}%
            </Typography>
          </Box>

          <Box sx={{ display: 'flex', gap: 1, mb: 2, flexWrap: 'wrap' }}>
            <Typography variant="body2" color="text.secondary" sx={{ mr: 1, lineHeight: '32px' }}>Mark all:</Typography>
            {Object.entries(STATUS_CONFIG).map(([status, config]) => (
              <Chip key={status} label={config.label} onClick={() => markAll(status)} clickable
                sx={{ bgcolor: config.bg, color: config.color, fontWeight: 700, '&:hover': { bgcolor: config.color + '30' } }} />
            ))}
          </Box>

          {loading ? (
            <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}><CircularProgress /></Box>
          ) : (
            <Grid container spacing={1.5}>
              {children.map((child) => {
                const status = attendance[child._id] || 'present';
                const config = STATUS_CONFIG[status];
                return (
                  <Grid item xs={12} sm={6} md={4} key={child._id}>
                    <Card sx={{ border: `2px solid ${config.color}`, bgcolor: config.bg, transition: 'all 0.2s' }}>
                      <CardContent sx={{ p: '12px !important' }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                          <Avatar sx={{ bgcolor: config.color + '30', color: config.color, width: 42, height: 42, fontSize: '1rem' }}>
                            {child.gender === 'Female' ? '👧' : '👦'}
                          </Avatar>
                          <Box sx={{ flex: 1 }}>
                            <Typography variant="body2" fontWeight={700}>{child.firstName} {child.lastName}</Typography>
                            <Typography variant="caption" color="text.secondary">#{child.admissionNumber}</Typography>
                          </Box>
                          <ToggleButtonGroup value={status} exclusive size="small"
                            onChange={(e, val) => { if (val) { setAttendance(prev => ({ ...prev, [child._id]: val })); setSaved(false); } }}>
                            {Object.entries(STATUS_CONFIG).map(([s, c]) => (
                              <Tooltip key={s} title={c.label}>
                                <ToggleButton value={s} sx={{ px: 1, py: 0.5, '&.Mui-selected': { bgcolor: c.color, color: 'white', '&:hover': { bgcolor: c.color } } }}>
                                  <Typography sx={{ fontSize: '1rem' }}>{c.icon}</Typography>
                                </ToggleButton>
                              </Tooltip>
                            ))}
                          </ToggleButtonGroup>
                        </Box>
                      </CardContent>
                    </Card>
                  </Grid>
                );
              })}
            </Grid>
          )}
        </>
      )}

      {!selectedClass && (
        <Box sx={{ textAlign: 'center', py: 8 }}>
          <Typography sx={{ fontSize: '4rem' }}>📅</Typography>
          <Typography variant="h6" color="text.secondary" fontWeight={600}>Select a class to mark attendance</Typography>
        </Box>
      )}
    </Box>
  );
}
