import React, { useState } from 'react';
import {
  Box, Typography, Chip, Grid, Button,
  Tabs, Tab,
} from '@mui/material';
import {
  BiotechRounded, WarningRounded, CheckCircleRounded, ErrorRounded,
  HourglassTopRounded, AutoAwesomeRounded, DownloadRounded,
} from '@mui/icons-material';
import { useTheme, alpha } from '@mui/material/styles';
import { labReports, type LabReport } from '../data/mockData';
import GlassCard from '../components/common/GlassCard';
import GradientText from '../components/common/GradientText';

const statusConfig = {
  pending: { label: 'Pending', color: '#8888AA', icon: <HourglassTopRounded sx={{ fontSize: 14 }} /> },
  processing: { label: 'Processing', color: '#FFB800', icon: <HourglassTopRounded sx={{ fontSize: 14 }} /> },
  completed: { label: 'Completed', color: '#00E5A0', icon: <CheckCircleRounded sx={{ fontSize: 14 }} /> },
  critical: { label: 'Critical', color: '#FF4D6A', icon: <ErrorRounded sx={{ fontSize: 14 }} /> },
};

const ResultBar: React.FC<{ report: LabReport }> = ({ report }) => {
  const theme = useTheme();
  if (!report.value || !report.normalMin || !report.normalMax) return null;

  const total = report.normalMax * 1.5;
  const isHigh = report.value > report.normalMax;
  const isLow = report.value < report.normalMin;
  const barColor = isHigh || isLow ? theme.palette.error.main : theme.palette.success.main;
  const normalPercent = ((report.normalMax - report.normalMin) / total) * 100;
  const normalStart = (report.normalMin / total) * 100;
  const valuePercent = Math.min(100, (report.value / total) * 100);

  return (
    <Box sx={{ mt: 1.5 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.75 }}>
        <Typography variant="caption" color="text.secondary">
          Normal: {report.normalMin}–{report.normalMax} {report.unit}
        </Typography>
        <Typography variant="caption" sx={{
          fontWeight: 700,
          color: barColor,
        }}>
          {report.value} {report.unit}
          {isHigh ? ' ↑' : isLow ? ' ↓' : ' ✓'}
        </Typography>
      </Box>
      <Box sx={{ position: 'relative', height: 8, borderRadius: 4, background: alpha(theme.palette.divider, 0.3) }}>
        {/* Normal range band */}
        <Box sx={{
          position: 'absolute',
          left: `${normalStart}%`,
          width: `${normalPercent}%`,
          height: '100%',
          background: alpha(theme.palette.success.main, 0.25),
          borderRadius: 2,
        }} />
        {/* Value indicator */}
        <Box sx={{
          position: 'absolute',
          left: `${valuePercent}%`,
          transform: 'translateX(-50%)',
          width: 14, height: 14,
          background: barColor,
          borderRadius: '50%',
          top: -3,
          border: `2px solid ${theme.palette.background.default}`,
          boxShadow: `0 0 8px ${alpha(barColor, 0.6)}`,
          transition: 'left 0.4s ease',
        }} />
      </Box>
    </Box>
  );
};

const LabReportCard: React.FC<{ report: LabReport }> = ({ report }) => {
  const theme = useTheme();
  const sc = statusConfig[report.status];

  return (
    <GlassCard sx={{ p: 2.5 }} intensity="low" glow={report.status === 'critical'} glowColor="#FF4D6A">
      <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', mb: 1.5, gap: 1 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
          <Box sx={{
            width: 40, height: 40, borderRadius: '12px',
            background: alpha(sc.color, 0.12),
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            border: `1px solid ${alpha(sc.color, 0.25)}`,
          }}>
            <BiotechRounded sx={{ fontSize: 20, color: sc.color }} />
          </Box>
          <Box>
            <Typography variant="body2" sx={{ fontWeight: 700, fontSize: '0.85rem' }}>
              {report.testType}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              {report.patientName} · {report.date}
            </Typography>
          </Box>
        </Box>
        <Chip
          label={sc.label}
          size="small"
          icon={sc.icon as any}
          sx={{
            height: 22, fontSize: '0.68rem', fontWeight: 700,
            background: alpha(sc.color, 0.12),
            color: sc.color,
            border: `1px solid ${alpha(sc.color, 0.3)}`,
            '& .MuiChip-label': { pl: 0.5 },
            flexShrink: 0,
          }}
        />
      </Box>

      {report.result && (
        <Chip
          label={report.result}
          size="small"
          sx={{
            mb: 1, fontWeight: 700, fontSize: '0.72rem',
            background: report.result === 'Normal'
              ? alpha(theme.palette.success.main, 0.1)
              : alpha(theme.palette.error.main, 0.1),
            color: report.result === 'Normal'
              ? theme.palette.success.main
              : theme.palette.error.main,
          }}
        />
      )}

      <ResultBar report={report} />

      {report.aiFlag && (
        <Box sx={{
          mt: 1.5, p: 1.5, borderRadius: '10px',
          background: alpha('#00C9FF', 0.06),
          border: `1px solid ${alpha('#00C9FF', 0.2)}`,
          display: 'flex', alignItems: 'flex-start', gap: 0.75,
        }}>
          <AutoAwesomeRounded sx={{ fontSize: 14, color: '#00C9FF', flexShrink: 0, mt: 0.1 }} />
          <Typography variant="caption" sx={{ color: '#00C9FF', lineHeight: 1.5 }}>
            {report.aiFlag}
          </Typography>
        </Box>
      )}

      <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 1.5 }}>
        <Button
          size="small"
          startIcon={<DownloadRounded />}
          disabled={report.status === 'pending' || report.status === 'processing'}
          sx={{ borderRadius: '8px', fontSize: '0.72rem', px: 1.5 }}
          variant="outlined"
        >
          {report.status === 'pending' ? 'Awaiting' : report.status === 'processing' ? 'Processing...' : 'Download'}
        </Button>
      </Box>
    </GlassCard>
  );
};

const LabPage: React.FC = () => {
  const theme = useTheme();
  const [tab, setTab] = useState(0);

  const filtered = tab === 0 ? labReports
    : tab === 1 ? labReports.filter(r => r.status === 'critical')
    : tab === 2 ? labReports.filter(r => r.status === 'completed')
    : labReports.filter(r => r.status === 'pending' || r.status === 'processing');

  const stats = {
    total: labReports.length,
    critical: labReports.filter(r => r.status === 'critical').length,
    completed: labReports.filter(r => r.status === 'completed').length,
    pending: labReports.filter(r => r.status === 'pending' || r.status === 'processing').length,
    aiFlags: labReports.filter(r => r.aiFlag).length,
  };

  return (
    <Box sx={{ maxWidth: 1100, mx: 'auto' }}>
      <Box sx={{ mb: 3 }}>
        <GradientText variant="h5" sx={{ fontWeight: 800 }}>Lab Report Visualization</GradientText>
        <Typography variant="body2" color="text.secondary">
          AI-powered diagnostic analysis · {stats.aiFlags} reports flagged by AI
        </Typography>
      </Box>

      {/* Stats */}
      <Grid container spacing={2} sx={{ mb: 3 }}>
        {[
          { label: 'Total Reports', value: stats.total, color: theme.palette.primary.main },
          { label: '⚠ Critical', value: stats.critical, color: '#FF4D6A' },
          { label: 'Completed', value: stats.completed, color: '#00E5A0' },
          { label: 'Pending/Processing', value: stats.pending, color: '#FFB800' },
          { label: 'AI Flagged', value: stats.aiFlags, color: '#00C9FF' },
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

      {/* Tabs */}
      <GlassCard sx={{ mb: 2, p: 0.5 }} hover={false} intensity="low">
        <Tabs
          value={tab}
          onChange={(_, v) => setTab(v)}
          sx={{
            '& .MuiTabs-indicator': {
              background: 'linear-gradient(90deg, #6C63FF, #FF6B9D)',
              borderRadius: '4px',
            },
          }}
        >
          <Tab label={`All (${stats.total})`} />
          <Tab icon={<WarningRounded sx={{ fontSize: 14, color: '#FF4D6A' }} />} iconPosition="start" label={`Critical (${stats.critical})`} />
          <Tab label={`Completed (${stats.completed})`} />
          <Tab label={`Pending (${stats.pending})`} />
        </Tabs>
      </GlassCard>

      {/* Reports Grid */}
      <Grid container spacing={2}>
        {filtered.map(report => (
          <Grid size={{ xs: 12, md: 6 }} key={report.id}>
            <LabReportCard report={report} />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default LabPage;
