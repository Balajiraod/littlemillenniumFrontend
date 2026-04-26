import React, { useState, useEffect } from 'react';
import {
  Box, Grid, Typography, Card, CardContent, Avatar, Chip, Button,
  TextField, InputAdornment, MenuItem, Select, FormControl, InputLabel,
  IconButton, Tooltip, LinearProgress, Pagination, CircularProgress,
} from '@mui/material';
import {
  Search, Add, FilterList, QrCode2, ChildCare, Edit, Visibility,
  PersonAdd, Download,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useSnackbar } from 'notistack';
import { childrenApi } from '../../services/api';
import { GRADE_COLORS } from '../../theme';

const STATUS_COLORS = { active: 'success', inactive: 'default', graduated: 'info', withdrawn: 'warning', suspended: 'error' };
const GENDER_EMOJI = { Male: '👦', Female: '👧', Other: '🧒' };

export default function ChildList() {
  const navigate = useNavigate();
  const { enqueueSnackbar } = useSnackbar();
  const [children, setChildren] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [gradeFilter, setGradeFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('active');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [viewMode, setViewMode] = useState('grid');

  const fetchChildren = async () => {
    setLoading(true);
    try {
      const { data } = await childrenApi.getAll({
        page, limit: 12, search, grade: gradeFilter, status: statusFilter,
      });
      setChildren(data.data);
      setTotalPages(data.pagination.pages);
      setTotal(data.pagination.total);
    } catch {
      enqueueSnackbar('Failed to load children', { variant: 'error' });
      setChildren(MOCK_CHILDREN);
      setTotalPages(1);
      setTotal(MOCK_CHILDREN.length);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchChildren(); }, [page, search, gradeFilter, statusFilter]);

  const getAge = (dob) => {
    if (!dob) return '-';
    const today = new Date();
    const birth = new Date(dob);
    const y = today.getFullYear() - birth.getFullYear();
    const m = today.getMonth() - birth.getMonth();
    return `${y}y ${m < 0 ? m + 12 : m}m`;
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Box>
          <Typography variant="h4" fontWeight={800}>👶 Children</Typography>
          <Typography variant="body2" color="text.secondary">{total} children enrolled</Typography>
        </Box>
        <Box sx={{ display: 'flex', gap: 1 }}>
          <Button variant="outlined" startIcon={<Download />} sx={{ display: { xs: 'none', sm: 'flex' } }}>Export</Button>
          <Button variant="contained" startIcon={<Add />} onClick={() => navigate('/children/new')}>Admit Child</Button>
        </Box>
      </Box>

      <Card sx={{ mb: 3 }}>
        <CardContent sx={{ pb: '12px !important' }}>
          <Grid container spacing={2} alignItems="center">
            <Grid item xs={12} sm={4}>
              <TextField fullWidth placeholder="Search by name or admission no..." size="small"
                value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }}
                InputProps={{ startAdornment: <InputAdornment position="start"><Search color="action" /></InputAdornment> }} />
            </Grid>
            <Grid item xs={6} sm={2}>
              <FormControl fullWidth size="small">
                <InputLabel>Grade</InputLabel>
                <Select value={gradeFilter} onChange={(e) => { setGradeFilter(e.target.value); setPage(1); }} label="Grade">
                  <MenuItem value="">All Grades</MenuItem>
                  {['Pre-Nursery', 'Nursery', 'LKG', 'UKG'].map(g => <MenuItem key={g} value={g}>{g}</MenuItem>)}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={6} sm={2}>
              <FormControl fullWidth size="small">
                <InputLabel>Status</InputLabel>
                <Select value={statusFilter} onChange={(e) => { setStatusFilter(e.target.value); setPage(1); }} label="Status">
                  <MenuItem value="">All</MenuItem>
                  {['active', 'inactive', 'graduated', 'withdrawn'].map(s => <MenuItem key={s} value={s} sx={{ textTransform: 'capitalize' }}>{s}</MenuItem>)}
                </Select>
              </FormControl>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 6 }}><CircularProgress /></Box>
      ) : children.length === 0 ? (
        <Box sx={{ textAlign: 'center', py: 8 }}>
          <Typography sx={{ fontSize: '4rem' }}>👶</Typography>
          <Typography variant="h6" color="text.secondary" fontWeight={600}>No children found</Typography>
          <Button variant="contained" startIcon={<Add />} onClick={() => navigate('/children/new')} sx={{ mt: 2 }}>
            Admit First Child
          </Button>
        </Box>
      ) : (
        <>
          <Grid container spacing={2}>
            {children.map((child) => (
              <Grid item xs={12} sm={6} md={4} key={child._id}>
                <Card sx={{
                  cursor: 'pointer', transition: 'all 0.2s',
                  '&:hover': { transform: 'translateY(-4px)', boxShadow: 4 },
                  border: `2px solid ${GRADE_COLORS[child.grade] || '#FFB300'}20`,
                }} onClick={() => navigate(`/children/${child._id}`)}>
                  <CardContent sx={{ pb: '12px !important' }}>
                    <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5 }}>
                      <Avatar sx={{
                        width: 56, height: 56, fontSize: '1.3rem',
                        bgcolor: (GRADE_COLORS[child.grade] || '#FFB300') + '25',
                        color: GRADE_COLORS[child.grade] || '#FFB300',
                        border: `2px solid ${GRADE_COLORS[child.grade] || '#FFB300'}50`,
                        flexShrink: 0,
                      }}>
                        {child.photo
                          ? <img src={child.photo} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                          : GENDER_EMOJI[child.gender] || '🧒'
                        }
                      </Avatar>
                      <Box sx={{ flex: 1, minWidth: 0 }}>
                        <Typography variant="subtitle1" fontWeight={700} noWrap>
                          {child.firstName} {child.lastName}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          #{child.admissionNumber} · {getAge(child.dateOfBirth)}
                        </Typography>
                        <Box sx={{ display: 'flex', gap: 0.5, mt: 0.5, flexWrap: 'wrap' }}>
                          <Chip label={child.grade} size="small"
                            sx={{ bgcolor: (GRADE_COLORS[child.grade] || '#FFB300') + '20', color: GRADE_COLORS[child.grade] || '#FFB300', fontWeight: 700, fontSize: '0.65rem', height: 20 }} />
                          <Chip label={child.class?.section || 'A'} size="small" variant="outlined" sx={{ fontSize: '0.65rem', height: 20 }} />
                          <Chip label={child.status} size="small" color={STATUS_COLORS[child.status] || 'default'} sx={{ fontSize: '0.65rem', height: 20 }} />
                        </Box>
                      </Box>
                    </Box>

                    {child.developmentProfile && (
                      <Box sx={{ mt: 1.5 }}>
                        <Typography variant="caption" color="text.secondary" fontWeight={600}>Development</Typography>
                        <Box sx={{ display: 'flex', gap: 0.5, mt: 0.5 }}>
                          {['cognitive', 'motor', 'emotional', 'language', 'social'].map(area => (
                            <Tooltip key={area} title={`${area}: ${child.developmentProfile[area] || 0}%`}>
                              <Box sx={{ flex: 1, height: 4, borderRadius: 2, bgcolor: '#f0f0f0' }}>
                                <Box sx={{ width: `${child.developmentProfile[area] || 0}%`, height: '100%', borderRadius: 2, bgcolor: '#FFB300' }} />
                              </Box>
                            </Tooltip>
                          ))}
                        </Box>
                      </Box>
                    )}

                    <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 0.5, mt: 1 }}>
                      <Tooltip title="View Profile">
                        <IconButton size="small" onClick={(e) => { e.stopPropagation(); navigate(`/children/${child._id}`); }}>
                          <Visibility fontSize="small" />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title="QR Code">
                        <IconButton size="small" onClick={(e) => e.stopPropagation()}>
                          <QrCode2 fontSize="small" />
                        </IconButton>
                      </Tooltip>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>

          {totalPages > 1 && (
            <Box sx={{ display: 'flex', justifyContent: 'center', mt: 3 }}>
              <Pagination count={totalPages} page={page} onChange={(e, v) => setPage(v)} color="primary" />
            </Box>
          )}
        </>
      )}
    </Box>
  );
}

const MOCK_CHILDREN = [
  { _id: '1', firstName: 'Aarav', lastName: 'Sharma', admissionNumber: 'LM2024001', grade: 'LKG', gender: 'Male', status: 'active', class: { section: 'A' }, developmentProfile: { cognitive: 75, motor: 80, emotional: 70, language: 85, social: 78 } },
  { _id: '2', firstName: 'Priya', lastName: 'Patel', admissionNumber: 'LM2024002', grade: 'Nursery', gender: 'Female', status: 'active', class: { section: 'B' }, developmentProfile: { cognitive: 82, motor: 75, emotional: 88, language: 79, social: 90 } },
  { _id: '3', firstName: 'Arjun', lastName: 'Singh', admissionNumber: 'LM2024003', grade: 'UKG', gender: 'Male', status: 'active', class: { section: 'A' }, developmentProfile: { cognitive: 90, motor: 85, emotional: 75, language: 88, social: 82 } },
  { _id: '4', firstName: 'Riya', lastName: 'Gupta', admissionNumber: 'LM2024004', grade: 'Pre-Nursery', gender: 'Female', status: 'active', class: { section: 'A' }, developmentProfile: { cognitive: 65, motor: 70, emotional: 80, language: 72, social: 85 } },
  { _id: '5', firstName: 'Kabir', lastName: 'Mehta', admissionNumber: 'LM2024005', grade: 'LKG', gender: 'Male', status: 'active', class: { section: 'B' }, developmentProfile: { cognitive: 78, motor: 82, emotional: 74, language: 80, social: 77 } },
  { _id: '6', firstName: 'Ananya', lastName: 'Kumar', admissionNumber: 'LM2024006', grade: 'UKG', gender: 'Female', status: 'active', class: { section: 'A' }, developmentProfile: { cognitive: 88, motor: 79, emotional: 92, language: 85, social: 88 } },
];
