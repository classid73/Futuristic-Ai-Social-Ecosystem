import React, { useState } from 'react';
import {
  Box, Typography, Avatar, Chip, Button, TextField, InputAdornment,
  Grid, Tabs, Tab, IconButton, Tooltip,
} from '@mui/material';
import {
  SearchRounded, AddRounded, LocalHospitalRounded,
  ScheduleRounded, CheckCircleRounded, CancelRounded, HourglassTopRounded,
  VisibilityRounded, EditRounded, PhoneRounded, EventRounded,
} from '@mui/icons-material';
import { useTheme, alpha } from '@mui/material/styles';
import { patients, type Patient } from '../data/mockData';
import GlassCard from '../components/common/GlassCard';
import GradientText from '../components/common/GradientText';

const statusConfig = {
  scheduled: { label: 'Scheduled', color: '#6C63FF', icon: <ScheduleRounded sx={{ fontSize: 14 }} /> },
  completed: { label: 'Completed', color: '#00E5A0', icon: <CheckCircleRounded sx={{ fontSize: 14 }} /> },
  cancelled: { label: 'Cancelled', color: '#8888AA', icon: <CancelRounded sx={{ fontSize: 14 }} /> },
  in_progress: { label: 'In Progress', color: '#FFB800', icon: <HourglassTopRounded sx={{ fontSize: 14 }} /> },
};

const priorityConfig = {
  low: { label: 'Low', color: '#00E5A0' },
  medium: { label: 'Medium', color: '#FFB800' },
  high: { label: 'High', color: '#FF6B9D' },
  critical: { label: 'Critical', color: '#FF4D6A' },
};

const PatientCard: React.FC<{ patient: Patient }> = ({ patient }) => {
  const theme = useTheme();
  const sc = statusConfig[patient.status];
  const pc = priorityConfig[patient.priority];

  return (
    <GlassCard sx={{ p: 2.5 }} intensity="low">
      <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2, mb: 2 }}>
        <Avatar src={patient.avatar} sx={{ width: 48, height: 48 }} />
        <Box sx={{ flex: 1, minWidth: 0 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 1, flexWrap: 'wrap' }}>
            <Typography variant="body2" sx={{ fontWeight: 700 }}>{patient.name}</Typography>
            <Chip
              label={pc.label}
              size="small"
              sx={{
                height: 20, fontSize: '0.65rem', fontWeight: 700,
                background: alpha(pc.color, 0.15),
                color: pc.color,
                border: `1px solid ${alpha(pc.color, 0.3)}`,
              }}
            />
          </Box>
          <Typography variant="caption" color="text.secondary">
            {patient.age}y · {patient.gender} · {patient.condition}
          </Typography>
        </Box>
      </Box>

      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, mb: 2 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
          <LocalHospitalRounded sx={{ fontSize: 14, color: theme.palette.text.secondary }} />
          <Typography variant="caption" color="text.secondary">{patient.doctor}</Typography>
        </Box>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
          <EventRounded sx={{ fontSize: 14, color: theme.palette.text.secondary }} />
          <Typography variant="caption" color="text.secondary">
            {patient.appointmentDate} at {patient.appointmentTime}
          </Typography>
        </Box>
      </Box>

      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Chip
          label={sc.label}
          size="small"
          icon={sc.icon as any}
          sx={{
            height: 24, fontSize: '0.72rem', fontWeight: 700,
            background: alpha(sc.color, 0.12),
            color: sc.color,
            border: `1px solid ${alpha(sc.color, 0.3)}`,
            '& .MuiChip-label': { pl: 0.5 },
          }}
        />
        <Box sx={{ display: 'flex', gap: 0.5 }}>
          <Tooltip title="View Details">
            <IconButton size="small" sx={{ color: theme.palette.primary.main }}>
              <VisibilityRounded sx={{ fontSize: 16 }} />
            </IconButton>
          </Tooltip>
          <Tooltip title="Call Patient">
            <IconButton size="small" sx={{ color: theme.palette.success.main }}>
              <PhoneRounded sx={{ fontSize: 16 }} />
            </IconButton>
          </Tooltip>
          <Tooltip title="Edit">
            <IconButton size="small" sx={{ color: theme.palette.text.secondary }}>
              <EditRounded sx={{ fontSize: 16 }} />
            </IconButton>
          </Tooltip>
        </Box>
      </Box>
    </GlassCard>
  );
};

const PatientsPage: React.FC = () => {
  const theme = useTheme();
  const [tab, setTab] = useState(0);
  const [search, setSearch] = useState('');

  const filtered = patients.filter(p => {
    const matchSearch = !search || p.name.toLowerCase().includes(search.toLowerCase()) || p.condition.toLowerCase().includes(search.toLowerCase());
    if (tab === 0) return matchSearch;
    if (tab === 1) return matchSearch && p.status === 'scheduled';
    if (tab === 2) return matchSearch && p.status === 'in_progress';
    if (tab === 3) return matchSearch && p.status === 'completed';
    return matchSearch;
  });

  const stats = {
    total: patients.length,
    scheduled: patients.filter(p => p.status === 'scheduled').length,
    inProgress: patients.filter(p => p.status === 'in_progress').length,
    completed: patients.filter(p => p.status === 'completed').length,
    critical: patients.filter(p => p.priority === 'critical').length,
  };

  return (
    <Box sx={{ maxWidth: 1100, mx: 'auto' }}>
      {/* Header */}
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3, flexWrap: 'wrap', gap: 2 }}>
        <Box>
          <GradientText variant="h5" sx={{ fontWeight: 800 }}>Patient Management</GradientText>
          <Typography variant="body2" color="text.secondary">
            AI-assisted appointment & care tracking
          </Typography>
        </Box>
        <Button startIcon={<AddRounded />} variant="contained" sx={{ borderRadius: '12px' }}>
          New Appointment
        </Button>
      </Box>

      {/* Stats */}
      <Grid container spacing={2} sx={{ mb: 3 }}>
        {[
          { label: 'Total Patients', value: stats.total, color: theme.palette.primary.main },
          { label: 'Scheduled', value: stats.scheduled, color: '#6C63FF' },
          { label: 'In Progress', value: stats.inProgress, color: '#FFB800' },
          { label: 'Completed Today', value: stats.completed, color: '#00E5A0' },
          { label: '⚠ Critical', value: stats.critical, color: '#FF4D6A' },
        ].map(s => (
          <Grid size={{ xs: 6, sm: 4, md: 2.4 }} key={s.label}>
            <GlassCard sx={{ p: 2, textAlign: 'center' }} intensity="low">
              <Typography variant="h5" sx={{ fontWeight: 800, color: s.color, fontFamily: '"Space Grotesk"' }}>
                {s.value}
              </Typography>
              <Typography variant="caption" color="text.secondary">{s.label}</Typography>
            </GlassCard>
          </Grid>
        ))}
      </Grid>

      {/* Search & Tabs */}
      <Box sx={{ display: 'flex', gap: 2, mb: 2, flexWrap: 'wrap', alignItems: 'center' }}>
        <TextField
          size="small"
          placeholder="Search patients..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          sx={{ flex: 1, minWidth: 220 }}
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <SearchRounded sx={{ fontSize: 18, color: theme.palette.text.disabled }} />
                </InputAdornment>
              ),
            },
          }}
        />
        <GlassCard sx={{ p: 0.5, flex: '0 0 auto' }} hover={false} intensity="low">
          <Tabs
            value={tab}
            onChange={(_, v) => setTab(v)}
            sx={{
              '& .MuiTabs-indicator': {
                background: 'linear-gradient(90deg, #6C63FF, #FF6B9D)',
                borderRadius: '4px',
              },
              '& .MuiTab-root': { fontSize: '0.8rem', py: 0.75 },
            }}
          >
            <Tab label={`All (${stats.total})`} />
            <Tab label={`Scheduled (${stats.scheduled})`} />
            <Tab label={`In Progress (${stats.inProgress})`} />
            <Tab label={`Completed (${stats.completed})`} />
          </Tabs>
        </GlassCard>
      </Box>

      {/* Patient Cards Grid */}
      <Grid container spacing={2}>
        {filtered.map(patient => (
          <Grid size={{ xs: 12, sm: 6, lg: 4 }} key={patient.id}>
            <PatientCard patient={patient} />
          </Grid>
        ))}
      </Grid>

      {filtered.length === 0 && (
        <GlassCard sx={{ py: 6, textAlign: 'center' }} hover={false}>
          <LocalHospitalRounded sx={{ fontSize: 48, color: theme.palette.text.disabled, mb: 2 }} />
          <Typography color="text.secondary">No patients found</Typography>
        </GlassCard>
      )}
    </Box>
  );
};

export default PatientsPage;
