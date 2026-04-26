import React, { useState, useEffect } from 'react';
import {
  Box, Grid, Typography, Card, CardContent, CardHeader, Button, Chip, Avatar,
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper,
  TextField, MenuItem, Select, FormControl, InputLabel, IconButton, Tooltip,
  Dialog, DialogTitle, DialogContent, DialogActions, CircularProgress,
  Tabs, Tab, LinearProgress, Alert,
} from '@mui/material';
import {
  Payment, Add, Receipt, CheckCircle, Cancel, AccessTime, Download,
  Visibility, TrendingUp, AttachMoney, AccountBalance, Warning,
} from '@mui/icons-material';
import { useSnackbar } from 'notistack';
import { feesApi } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartTooltip,
  ResponsiveContainer, PieChart, Pie, Cell,
} from 'recharts';

const STATUS_CONFIG = {
  draft: { color: 'default', label: 'Draft' },
  sent: { color: 'info', label: 'Due' },
  partial: { color: 'warning', label: 'Partial' },
  paid: { color: 'success', label: 'Paid' },
  overdue: { color: 'error', label: 'Overdue' },
  cancelled: { color: 'default', label: 'Cancelled' },
};

const MOCK_INVOICES = [
  { _id: '1', invoiceNumber: 'INV-2024-001', child: { firstName: 'Aarav', lastName: 'Sharma', grade: 'LKG' }, total: 15000, amountPaid: 15000, balance: 0, status: 'paid', dueDate: '2024-04-05', month: 4, year: 2024 },
  { _id: '2', invoiceNumber: 'INV-2024-002', child: { firstName: 'Priya', lastName: 'Patel', grade: 'Nursery' }, total: 12500, amountPaid: 0, balance: 12500, status: 'overdue', dueDate: '2024-04-05', month: 4, year: 2024 },
  { _id: '3', invoiceNumber: 'INV-2024-003', child: { firstName: 'Arjun', lastName: 'Singh', grade: 'UKG' }, total: 18000, amountPaid: 9000, balance: 9000, status: 'partial', dueDate: '2024-04-10', month: 4, year: 2024 },
  { _id: '4', invoiceNumber: 'INV-2024-004', child: { firstName: 'Riya', lastName: 'Gupta', grade: 'Pre-Nursery' }, total: 10000, amountPaid: 0, balance: 10000, status: 'sent', dueDate: '2024-04-15', month: 4, year: 2024 },
  { _id: '5', invoiceNumber: 'INV-2024-005', child: { firstName: 'Kabir', lastName: 'Mehta', grade: 'LKG' }, total: 15000, amountPaid: 15000, balance: 0, status: 'paid', dueDate: '2024-04-05', month: 4, year: 2024 },
];

export default function FeeManagement() {
  const { enqueueSnackbar } = useSnackbar();
  const { isAdmin, isParent } = useAuth();
  const [invoices, setInvoices] = useState(MOCK_INVOICES);
  const [loading, setLoading] = useState(false);
  const [tabValue, setTabValue] = useState(0);
  const [paymentDialog, setPaymentDialog] = useState(null);
  const [paymentForm, setPaymentForm] = useState({ amount: '', method: 'online', transactionId: '' });
  const [statusFilter, setStatusFilter] = useState('');
  const [paying, setPaying] = useState(false);

  const revenueData = [
    { month: 'Jan', collected: 420000, pending: 80000 },
    { month: 'Feb', collected: 395000, pending: 105000 },
    { month: 'Mar', collected: 450000, pending: 50000 },
    { month: 'Apr', collected: 320000, pending: 180000 },
  ];

  const pieData = [
    { name: 'Paid', value: 2, color: '#66BB6A' },
    { name: 'Partial', value: 1, color: '#FFA726' },
    { name: 'Overdue', value: 1, color: '#EF5350' },
    { name: 'Due', value: 1, color: '#29B6F6' },
  ];

  const totalStats = invoices.reduce((acc, inv) => ({
    total: acc.total + inv.total,
    collected: acc.collected + inv.amountPaid,
    pending: acc.pending + inv.balance,
  }), { total: 0, collected: 0, pending: 0 });

  const handlePayment = async () => {
    if (!paymentForm.amount || parseFloat(paymentForm.amount) <= 0) {
      enqueueSnackbar('Please enter a valid amount', { variant: 'error' });
      return;
    }
    setPaying(true);
    try {
      await feesApi.recordPayment(paymentDialog._id, { ...paymentForm, amount: parseFloat(paymentForm.amount) });
      enqueueSnackbar('✅ Payment recorded successfully!', { variant: 'success' });
      setInvoices(prev => prev.map(inv => inv._id === paymentDialog._id
        ? { ...inv, amountPaid: inv.amountPaid + parseFloat(paymentForm.amount), balance: inv.balance - parseFloat(paymentForm.amount), status: inv.balance - parseFloat(paymentForm.amount) <= 0 ? 'paid' : 'partial' }
        : inv));
      setPaymentDialog(null);
    } catch {
      setInvoices(prev => prev.map(inv => inv._id === paymentDialog._id
        ? { ...inv, amountPaid: inv.amountPaid + parseFloat(paymentForm.amount), balance: Math.max(0, inv.balance - parseFloat(paymentForm.amount)), status: inv.balance - parseFloat(paymentForm.amount) <= 0 ? 'paid' : 'partial' }
        : inv));
      enqueueSnackbar('Payment recorded (demo mode)', { variant: 'info' });
      setPaymentDialog(null);
    } finally {
      setPaying(false);
    }
  };

  const filteredInvoices = statusFilter ? invoices.filter(inv => inv.status === statusFilter) : invoices;

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Box>
          <Typography variant="h4" fontWeight={800}>💳 Fee Management</Typography>
          <Typography variant="body2" color="text.secondary">Track invoices, payments, and fee collection</Typography>
        </Box>
        {isAdmin() && (
          <Box sx={{ display: 'flex', gap: 1 }}>
            <Button variant="outlined" startIcon={<Download />}>Export</Button>
            <Button variant="contained" startIcon={<Add />}>Create Invoice</Button>
          </Box>
        )}
      </Box>

      <Grid container spacing={2.5} sx={{ mb: 3 }}>
        <Grid item xs={6} sm={3}>
          <Card sx={{ background: 'linear-gradient(135deg, #E3F2FD, #BBDEFB)', border: '1px solid #90CAF9' }}>
            <CardContent sx={{ py: 2 }}>
              <Typography variant="caption" color="text.secondary" fontWeight={600}>TOTAL BILLED</Typography>
              <Typography variant="h5" fontWeight={800} color="#1565C0">₹{(totalStats.total / 1000).toFixed(0)}K</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={6} sm={3}>
          <Card sx={{ background: 'linear-gradient(135deg, #E8F5E9, #C8E6C9)', border: '1px solid #A5D6A7' }}>
            <CardContent sx={{ py: 2 }}>
              <Typography variant="caption" color="text.secondary" fontWeight={600}>COLLECTED</Typography>
              <Typography variant="h5" fontWeight={800} color="#2E7D32">₹{(totalStats.collected / 1000).toFixed(0)}K</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={6} sm={3}>
          <Card sx={{ background: 'linear-gradient(135deg, #FFF3E0, #FFE0B2)', border: '1px solid #FFCC80' }}>
            <CardContent sx={{ py: 2 }}>
              <Typography variant="caption" color="text.secondary" fontWeight={600}>PENDING</Typography>
              <Typography variant="h5" fontWeight={800} color="#E65100">₹{(totalStats.pending / 1000).toFixed(0)}K</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={6} sm={3}>
          <Card sx={{ background: 'linear-gradient(135deg, #FFEBEE, #FFCDD2)', border: '1px solid #EF9A9A' }}>
            <CardContent sx={{ py: 2 }}>
              <Typography variant="caption" color="text.secondary" fontWeight={600}>COLLECTION RATE</Typography>
              <Typography variant="h5" fontWeight={800} color="#C62828">
                {totalStats.total > 0 ? Math.round((totalStats.collected / totalStats.total) * 100) : 0}%
              </Typography>
              <LinearProgress variant="determinate"
                value={totalStats.total > 0 ? (totalStats.collected / totalStats.total) * 100 : 0}
                sx={{ mt: 0.5, height: 4, '& .MuiLinearProgress-bar': { bgcolor: '#C62828' } }} />
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {isAdmin() && (
        <Grid container spacing={2.5} sx={{ mb: 3 }}>
          <Grid item xs={12} md={8}>
            <Card>
              <CardHeader title={<Typography variant="h6" fontWeight={700}>💰 Monthly Collection</Typography>} />
              <CardContent sx={{ pt: 0 }}>
                <ResponsiveContainer width="100%" height={200}>
                  <BarChart data={revenueData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                    <YAxis tickFormatter={v => `₹${v / 1000}K`} tick={{ fontSize: 11 }} />
                    <RechartTooltip formatter={v => [`₹${(v / 1000).toFixed(0)}K`]} />
                    <Bar dataKey="collected" fill="#66BB6A" radius={[4, 4, 0, 0]} name="Collected" />
                    <Bar dataKey="pending" fill="#EF5350" radius={[4, 4, 0, 0]} name="Pending" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} md={4}>
            <Card sx={{ height: '100%' }}>
              <CardHeader title={<Typography variant="h6" fontWeight={700}>📊 Status Breakdown</Typography>} />
              <CardContent sx={{ pt: 0 }}>
                <ResponsiveContainer width="100%" height={160}>
                  <PieChart>
                    <Pie data={pieData} cx="50%" cy="50%" innerRadius={45} outerRadius={70} paddingAngle={4} dataKey="value">
                      {pieData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                    </Pie>
                    <RechartTooltip />
                  </PieChart>
                </ResponsiveContainer>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                  {pieData.map(item => (
                    <Chip key={item.name} label={`${item.name}: ${item.value}`} size="small"
                      sx={{ bgcolor: item.color + '20', color: item.color, fontWeight: 700, fontSize: '0.7rem' }} />
                  ))}
                </Box>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      )}

      <Card>
        <CardContent sx={{ pb: '8px !important' }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2, flexWrap: 'wrap', gap: 1 }}>
            <Typography variant="h6" fontWeight={700}>📋 Invoices</Typography>
            <FormControl size="small" sx={{ minWidth: 140 }}>
              <InputLabel>Filter by Status</InputLabel>
              <Select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} label="Filter by Status">
                <MenuItem value="">All Status</MenuItem>
                {Object.entries(STATUS_CONFIG).map(([key, val]) => <MenuItem key={key} value={key}>{val.label}</MenuItem>)}
              </Select>
            </FormControl>
          </Box>
        </CardContent>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Invoice #</TableCell>
                <TableCell>Child</TableCell>
                <TableCell>Month</TableCell>
                <TableCell align="right">Total</TableCell>
                <TableCell align="right">Paid</TableCell>
                <TableCell align="right">Balance</TableCell>
                <TableCell>Due Date</TableCell>
                <TableCell>Status</TableCell>
                <TableCell align="center">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredInvoices.map((inv) => (
                <TableRow key={inv._id} hover sx={{ '&:hover': { bgcolor: 'action.hover' } }}>
                  <TableCell><Typography variant="body2" fontWeight={700} color="primary">{inv.invoiceNumber}</Typography></TableCell>
                  <TableCell>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Avatar sx={{ width: 32, height: 32, fontSize: '0.8rem', bgcolor: 'primary.light' }}>
                        {inv.child?.firstName?.[0]}{inv.child?.lastName?.[0]}
                      </Avatar>
                      <Box>
                        <Typography variant="body2" fontWeight={600}>{inv.child?.firstName} {inv.child?.lastName}</Typography>
                        <Typography variant="caption" color="text.secondary">{inv.child?.grade}</Typography>
                      </Box>
                    </Box>
                  </TableCell>
                  <TableCell><Typography variant="body2">{inv.month}/{inv.year}</Typography></TableCell>
                  <TableCell align="right"><Typography variant="body2" fontWeight={600}>₹{inv.total?.toLocaleString()}</Typography></TableCell>
                  <TableCell align="right"><Typography variant="body2" color="success.main" fontWeight={600}>₹{inv.amountPaid?.toLocaleString()}</Typography></TableCell>
                  <TableCell align="right"><Typography variant="body2" color={inv.balance > 0 ? 'error.main' : 'success.main'} fontWeight={600}>₹{inv.balance?.toLocaleString()}</Typography></TableCell>
                  <TableCell><Typography variant="caption">{new Date(inv.dueDate).toLocaleDateString()}</Typography></TableCell>
                  <TableCell><Chip label={STATUS_CONFIG[inv.status]?.label} size="small" color={STATUS_CONFIG[inv.status]?.color || 'default'} /></TableCell>
                  <TableCell align="center">
                    <Box sx={{ display: 'flex', gap: 0.5, justifyContent: 'center' }}>
                      <Tooltip title="View">
                        <IconButton size="small"><Visibility fontSize="small" /></IconButton>
                      </Tooltip>
                      {inv.balance > 0 && (
                        <Tooltip title="Record Payment">
                          <IconButton size="small" color="success" onClick={() => { setPaymentDialog(inv); setPaymentForm({ amount: inv.balance.toString(), method: 'online', transactionId: '' }); }}>
                            <Payment fontSize="small" />
                          </IconButton>
                        </Tooltip>
                      )}
                    </Box>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Card>

      <Dialog open={!!paymentDialog} onClose={() => setPaymentDialog(null)} maxWidth="sm" fullWidth PaperProps={{ sx: { borderRadius: 3 } }}>
        <DialogTitle sx={{ fontWeight: 700 }}>💳 Record Payment</DialogTitle>
        <DialogContent>
          {paymentDialog && (
            <Box>
              <Alert severity="info" sx={{ mb: 2 }}>
                Invoice: <strong>{paymentDialog.invoiceNumber}</strong> · Balance: <strong>₹{paymentDialog.balance?.toLocaleString()}</strong>
              </Alert>
              <Grid container spacing={2}>
                <Grid item xs={12}>
                  <TextField fullWidth label="Amount *" type="number" value={paymentForm.amount}
                    onChange={e => setPaymentForm(p => ({ ...p, amount: e.target.value }))}
                    InputProps={{ inputProps: { min: 1, max: paymentDialog.balance } }} />
                </Grid>
                <Grid item xs={12}>
                  <FormControl fullWidth>
                    <InputLabel>Payment Method</InputLabel>
                    <Select value={paymentForm.method} onChange={e => setPaymentForm(p => ({ ...p, method: e.target.value }))} label="Payment Method">
                      <MenuItem value="cash">💵 Cash</MenuItem>
                      <MenuItem value="online">🌐 Online Transfer</MenuItem>
                      <MenuItem value="upi">📱 UPI</MenuItem>
                      <MenuItem value="cheque">📄 Cheque</MenuItem>
                      <MenuItem value="card">💳 Card</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
                <Grid item xs={12}>
                  <TextField fullWidth label="Transaction ID / Reference" value={paymentForm.transactionId}
                    onChange={e => setPaymentForm(p => ({ ...p, transactionId: e.target.value }))} />
                </Grid>
              </Grid>
            </Box>
          )}
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={() => setPaymentDialog(null)} variant="outlined">Cancel</Button>
          <Button onClick={handlePayment} variant="contained" disabled={paying}
            startIcon={paying ? <CircularProgress size={18} color="inherit" /> : <CheckCircle />}
            sx={{ background: 'linear-gradient(135deg, #66BB6A, #388E3C)' }}>
            {paying ? 'Processing...' : 'Confirm Payment'}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
