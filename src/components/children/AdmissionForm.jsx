import React, { useState } from 'react';
import {
  Box, Grid, Typography, Card, CardContent, CardHeader, TextField, Button,
  MenuItem, FormControl, InputLabel, Select, FormHelperText, Stepper,
  Step, StepLabel, Alert, CircularProgress, Divider, Chip, Avatar,
  IconButton, Paper,
} from '@mui/material';
import { ArrowBack, ArrowForward, Save, ChildCare, FamilyRestroom, MedicalServices, Upload } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useSnackbar } from 'notistack';
import { childrenApi } from '../../services/api';

const STEPS = ['Child Info', 'Parent Details', 'Medical Info', 'Review & Submit'];

const GRADE_OPTIONS = ['Pre-Nursery', 'Nursery', 'LKG', 'UKG'];
const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-', 'Unknown'];

const INITIAL_FORM = {
  firstName: '', lastName: '', dateOfBirth: '', gender: '', grade: '',
  section: 'A', academicYear: `${new Date().getFullYear()}-${new Date().getFullYear() + 1}`,
  address: { street: '', city: '', state: '', pincode: '' },
  parents: [{ relation: 'Father', name: '', phone: '', email: '', occupation: '', isPrimary: true }],
  medical: { bloodGroup: 'Unknown', allergies: '', conditions: '', medications: '', doctorName: '', doctorPhone: '', emergencyContact: { name: '', phone: '', relation: '' } },
  previousSchool: { name: '', class: '', passingYear: '' },
  notes: '',
};

export default function AdmissionForm() {
  const navigate = useNavigate();
  const { enqueueSnackbar } = useSnackbar();
  const [activeStep, setActiveStep] = useState(0);
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [photoPreview, setPhotoPreview] = useState(null);

  const updateForm = (path, value) => {
    setForm(prev => {
      const keys = path.split('.');
      const result = { ...prev };
      let obj = result;
      for (let i = 0; i < keys.length - 1; i++) {
        obj[keys[i]] = { ...obj[keys[i]] };
        obj = obj[keys[i]];
      }
      obj[keys[keys.length - 1]] = value;
      return result;
    });
    if (errors[path]) setErrors(prev => ({ ...prev, [path]: '' }));
  };

  const validateStep = () => {
    const newErrors = {};
    if (activeStep === 0) {
      if (!form.firstName.trim()) newErrors.firstName = 'First name is required';
      if (!form.lastName.trim()) newErrors.lastName = 'Last name is required';
      if (!form.dateOfBirth) newErrors.dateOfBirth = 'Date of birth is required';
      if (!form.gender) newErrors.gender = 'Gender is required';
      if (!form.grade) newErrors.grade = 'Grade is required';
    }
    if (activeStep === 1) {
      if (!form.parents[0].name.trim()) newErrors['parents.0.name'] = 'Parent name is required';
      if (!form.parents[0].phone.trim()) newErrors['parents.0.phone'] = 'Phone number is required';
      if (!form.parents[0].email.trim()) newErrors['parents.0.email'] = 'Email is required';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => { if (validateStep()) setActiveStep(s => s + 1); };

  const handleSubmit = async () => {
    if (!validateStep()) return;
    setLoading(true);
    try {
      const payload = {
        ...form,
        medical: { ...form.medical, allergies: form.medical.allergies.split(',').map(s => s.trim()).filter(Boolean), conditions: form.medical.conditions.split(',').map(s => s.trim()).filter(Boolean) },
      };
      await childrenApi.create(payload);
      enqueueSnackbar('🎉 Child admitted successfully!', { variant: 'success' });
      navigate('/children');
    } catch (err) {
      enqueueSnackbar(err.response?.data?.message || 'Admission failed', { variant: 'error' });
    } finally {
      setLoading(false);
    }
  };

  const getAge = () => {
    if (!form.dateOfBirth) return '';
    const today = new Date();
    const dob = new Date(form.dateOfBirth);
    const years = today.getFullYear() - dob.getFullYear();
    const months = today.getMonth() - dob.getMonth();
    return `${years} years ${months < 0 ? months + 12 : months} months`;
  };

  return (
    <Box sx={{ maxWidth: 800, mx: 'auto' }}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
        <IconButton onClick={() => navigate('/children')}><ArrowBack /></IconButton>
        <Box>
          <Typography variant="h4" fontWeight={800}>📋 New Admission</Typography>
          <Typography variant="body2" color="text.secondary">Fill in the child's details to complete admission</Typography>
        </Box>
      </Box>

      <Stepper activeStep={activeStep} sx={{ mb: 4 }}>
        {STEPS.map((label, i) => (
          <Step key={label} completed={activeStep > i}>
            <StepLabel>{label}</StepLabel>
          </Step>
        ))}
      </Stepper>

      {activeStep === 0 && (
        <Card>
          <CardHeader avatar={<Avatar sx={{ bgcolor: 'primary.main' }}><ChildCare /></Avatar>}
            title={<Typography variant="h6" fontWeight={700}>Child Information</Typography>} />
          <CardContent>
            <Box sx={{ display: 'flex', justifyContent: 'center', mb: 3 }}>
              <Box sx={{ position: 'relative', cursor: 'pointer' }}>
                <Avatar sx={{ width: 90, height: 90, fontSize: '2.5rem', bgcolor: 'primary.light' }}>
                  {photoPreview ? <img src={photoPreview} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : '🧒'}
                </Avatar>
                <Paper sx={{ position: 'absolute', bottom: -4, right: -4, borderRadius: '50%', width: 28, height: 28, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', bgcolor: 'white', boxShadow: 2 }}>
                  <Upload sx={{ fontSize: 16 }} />
                </Paper>
              </Box>
            </Box>
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6}>
                <TextField fullWidth label="First Name *" value={form.firstName} onChange={e => updateForm('firstName', e.target.value)} error={!!errors.firstName} helperText={errors.firstName} />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField fullWidth label="Last Name *" value={form.lastName} onChange={e => updateForm('lastName', e.target.value)} error={!!errors.lastName} helperText={errors.lastName} />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField fullWidth label="Date of Birth *" type="date" value={form.dateOfBirth}
                  onChange={e => updateForm('dateOfBirth', e.target.value)} InputLabelProps={{ shrink: true }}
                  helperText={getAge() ? `Age: ${getAge()}` : errors.dateOfBirth} error={!!errors.dateOfBirth} />
              </Grid>
              <Grid item xs={12} sm={6}>
                <FormControl fullWidth error={!!errors.gender}>
                  <InputLabel>Gender *</InputLabel>
                  <Select value={form.gender} onChange={e => updateForm('gender', e.target.value)} label="Gender *">
                    <MenuItem value="Male">👦 Male</MenuItem>
                    <MenuItem value="Female">👧 Female</MenuItem>
                    <MenuItem value="Other">🧒 Other</MenuItem>
                  </Select>
                  {errors.gender && <FormHelperText>{errors.gender}</FormHelperText>}
                </FormControl>
              </Grid>
              <Grid item xs={12} sm={6}>
                <FormControl fullWidth error={!!errors.grade}>
                  <InputLabel>Grade *</InputLabel>
                  <Select value={form.grade} onChange={e => updateForm('grade', e.target.value)} label="Grade *">
                    {GRADE_OPTIONS.map(g => <MenuItem key={g} value={g}>{g}</MenuItem>)}
                  </Select>
                  {errors.grade && <FormHelperText>{errors.grade}</FormHelperText>}
                </FormControl>
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField fullWidth label="Section" value={form.section} onChange={e => updateForm('section', e.target.value)} select>
                  {['A', 'B', 'C'].map(s => <MenuItem key={s} value={s}>Section {s}</MenuItem>)}
                </TextField>
              </Grid>
              <Grid item xs={12}><Divider><Chip label="Address" size="small" /></Divider></Grid>
              <Grid item xs={12}><TextField fullWidth label="Street Address" value={form.address.street} onChange={e => updateForm('address.street', e.target.value)} /></Grid>
              <Grid item xs={12} sm={4}><TextField fullWidth label="City" value={form.address.city} onChange={e => updateForm('address.city', e.target.value)} /></Grid>
              <Grid item xs={12} sm={4}><TextField fullWidth label="State" value={form.address.state} onChange={e => updateForm('address.state', e.target.value)} /></Grid>
              <Grid item xs={12} sm={4}><TextField fullWidth label="Pincode" value={form.address.pincode} onChange={e => updateForm('address.pincode', e.target.value)} /></Grid>
            </Grid>
          </CardContent>
        </Card>
      )}

      {activeStep === 1 && (
        <Card>
          <CardHeader avatar={<Avatar sx={{ bgcolor: 'secondary.main' }}><FamilyRestroom /></Avatar>}
            title={<Typography variant="h6" fontWeight={700}>Parent/Guardian Details</Typography>} />
          <CardContent>
            <Grid container spacing={2}>
              {['Father', 'Mother'].map((relation, idx) => (
                <Grid item xs={12} key={relation}>
                  <Typography variant="subtitle2" fontWeight={700} gutterBottom>{relation === 'Father' ? '👨' : '👩'} {relation}</Typography>
                  <Grid container spacing={2}>
                    <Grid item xs={12} sm={6}><TextField fullWidth label="Full Name" value={form.parents[idx]?.name || ''} onChange={e => { const ps = [...form.parents]; if (!ps[idx]) ps[idx] = { relation, isPrimary: idx === 0 }; ps[idx].name = e.target.value; updateForm('parents', ps); }} error={!!errors[`parents.${idx}.name`]} helperText={errors[`parents.${idx}.name`]} /></Grid>
                    <Grid item xs={12} sm={6}><TextField fullWidth label="Phone Number" value={form.parents[idx]?.phone || ''} onChange={e => { const ps = [...form.parents]; if (!ps[idx]) ps[idx] = { relation }; ps[idx].phone = e.target.value; updateForm('parents', ps); }} /></Grid>
                    <Grid item xs={12} sm={6}><TextField fullWidth label="Email" type="email" value={form.parents[idx]?.email || ''} onChange={e => { const ps = [...form.parents]; if (!ps[idx]) ps[idx] = { relation }; ps[idx].email = e.target.value; updateForm('parents', ps); }} /></Grid>
                    <Grid item xs={12} sm={6}><TextField fullWidth label="Occupation" value={form.parents[idx]?.occupation || ''} onChange={e => { const ps = [...form.parents]; if (!ps[idx]) ps[idx] = { relation }; ps[idx].occupation = e.target.value; updateForm('parents', ps); }} /></Grid>
                  </Grid>
                  {idx === 0 && <Divider sx={{ my: 2 }} />}
                </Grid>
              ))}
            </Grid>
          </CardContent>
        </Card>
      )}

      {activeStep === 2 && (
        <Card>
          <CardHeader avatar={<Avatar sx={{ bgcolor: 'error.light' }}><MedicalServices /></Avatar>}
            title={<Typography variant="h6" fontWeight={700}>Medical Information</Typography>} />
          <CardContent>
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6}><FormControl fullWidth><InputLabel>Blood Group</InputLabel><Select value={form.medical.bloodGroup} onChange={e => updateForm('medical.bloodGroup', e.target.value)} label="Blood Group">{BLOOD_GROUPS.map(bg => <MenuItem key={bg} value={bg}>{bg}</MenuItem>)}</Select></FormControl></Grid>
              <Grid item xs={12} sm={6}><TextField fullWidth label="Allergies (comma separated)" value={form.medical.allergies} onChange={e => updateForm('medical.allergies', e.target.value)} placeholder="e.g., Peanuts, Dairy" /></Grid>
              <Grid item xs={12} sm={6}><TextField fullWidth label="Medical Conditions" value={form.medical.conditions} onChange={e => updateForm('medical.conditions', e.target.value)} placeholder="e.g., Asthma, Diabetes" /></Grid>
              <Grid item xs={12} sm={6}><TextField fullWidth label="Current Medications" value={form.medical.medications} onChange={e => updateForm('medical.medications', e.target.value)} /></Grid>
              <Grid item xs={12}><Divider><Chip label="Doctor & Emergency Contact" size="small" /></Divider></Grid>
              <Grid item xs={12} sm={6}><TextField fullWidth label="Doctor Name" value={form.medical.doctorName} onChange={e => updateForm('medical.doctorName', e.target.value)} /></Grid>
              <Grid item xs={12} sm={6}><TextField fullWidth label="Doctor Phone" value={form.medical.doctorPhone} onChange={e => updateForm('medical.doctorPhone', e.target.value)} /></Grid>
              <Grid item xs={12} sm={4}><TextField fullWidth label="Emergency Contact Name" value={form.medical.emergencyContact.name} onChange={e => updateForm('medical.emergencyContact.name', e.target.value)} /></Grid>
              <Grid item xs={12} sm={4}><TextField fullWidth label="Emergency Phone" value={form.medical.emergencyContact.phone} onChange={e => updateForm('medical.emergencyContact.phone', e.target.value)} /></Grid>
              <Grid item xs={12} sm={4}><TextField fullWidth label="Relation" value={form.medical.emergencyContact.relation} onChange={e => updateForm('medical.emergencyContact.relation', e.target.value)} /></Grid>
            </Grid>
          </CardContent>
        </Card>
      )}

      {activeStep === 3 && (
        <Card>
          <CardHeader title={<Typography variant="h6" fontWeight={700}>✅ Review & Submit</Typography>} />
          <CardContent>
            <Alert severity="info" sx={{ mb: 2 }}>Please review all information before submitting.</Alert>
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6}>
                <Paper variant="outlined" sx={{ p: 2, borderRadius: 2 }}>
                  <Typography variant="subtitle2" fontWeight={700} color="primary.main" gutterBottom>Child Details</Typography>
                  <Typography variant="body2"><strong>Name:</strong> {form.firstName} {form.lastName}</Typography>
                  <Typography variant="body2"><strong>DOB:</strong> {form.dateOfBirth}</Typography>
                  <Typography variant="body2"><strong>Gender:</strong> {form.gender}</Typography>
                  <Typography variant="body2"><strong>Grade:</strong> {form.grade} - Section {form.section}</Typography>
                  <Typography variant="body2"><strong>Blood Group:</strong> {form.medical.bloodGroup}</Typography>
                </Paper>
              </Grid>
              <Grid item xs={12} sm={6}>
                <Paper variant="outlined" sx={{ p: 2, borderRadius: 2 }}>
                  <Typography variant="subtitle2" fontWeight={700} color="secondary.main" gutterBottom>Parent Details</Typography>
                  {form.parents.filter(p => p.name).map((p, i) => (
                    <Box key={i} sx={{ mb: 1 }}>
                      <Typography variant="body2"><strong>{p.relation}:</strong> {p.name}</Typography>
                      <Typography variant="body2">📞 {p.phone} · ✉️ {p.email}</Typography>
                    </Box>
                  ))}
                </Paper>
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      )}

      <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 3 }}>
        <Button variant="outlined" onClick={() => activeStep === 0 ? navigate('/children') : setActiveStep(s => s - 1)}
          startIcon={<ArrowBack />}>
          {activeStep === 0 ? 'Cancel' : 'Back'}
        </Button>
        {activeStep < STEPS.length - 1 ? (
          <Button variant="contained" onClick={handleNext} endIcon={<ArrowForward />}>Continue</Button>
        ) : (
          <Button variant="contained" onClick={handleSubmit} disabled={loading} startIcon={loading ? <CircularProgress size={20} color="inherit" /> : <Save />}
            sx={{ background: 'linear-gradient(135deg, #66BB6A, #388E3C)', color: 'white' }}>
            {loading ? 'Submitting...' : 'Submit Admission'}
          </Button>
        )}
      </Box>
    </Box>
  );
}
