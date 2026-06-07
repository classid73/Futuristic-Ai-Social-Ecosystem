import React, { useState } from 'react';
import {
  Box, Typography, Grid, Tabs, Tab, Chip, LinearProgress,
} from '@mui/material';
import {
  PeopleRounded, VisibilityRounded, FavoriteRounded,
  AutoAwesomeRounded, BarChartRounded, ShowChartRounded, DonutLargeRounded,
} from '@mui/icons-material';
import { useTheme, alpha } from '@mui/material/styles';
import {
  AreaChart, Area, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip as ReTooltip, ResponsiveContainer, Legend,
} from 'recharts';
import { analyticsData } from '../data/mockData';
import GlassCard from '../components/common/GlassCard';
import GradientText from '../components/common/GradientText';

interface MetricCardProps {
  label: string;
  value: string;
  change: string;
  positive?: boolean;
  icon: React.ReactNode;
  color: string;
}

const MetricCard: React.FC<MetricCardProps> = ({ label, value, change, positive = true, icon, color }) => {
  const theme = useTheme();
  return (
    <GlassCard sx={{ p: 2.5 }} glow glowColor={color}>
      <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', mb: 2 }}>
        <Box sx={{
          width: 44, height: 44, borderRadius: '14px',
          background: alpha(color, 0.15),
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color, border: `1px solid ${alpha(color, 0.25)}`,
        }}>
          {icon}
        </Box>
        <Chip
          label={change}
          size="small"
          sx={{
            fontWeight: 700, fontSize: '0.72rem', height: 22,
            background: alpha(positive ? theme.palette.success.main : theme.palette.error.main, 0.12),
            color: positive ? theme.palette.success.main : theme.palette.error.main,
            border: `1px solid ${alpha(positive ? theme.palette.success.main : theme.palette.error.main, 0.25)}`,
          }}
        />
      </Box>
      <Typography variant="h4" sx={{ fontWeight: 800, fontFamily: '"Space Grotesk", sans-serif', color }}>
        {value}
      </Typography>
      <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 500 }}>
        {label}
      </Typography>
    </GlassCard>
  );
};

const COLORS = ['#6C63FF', '#FF6B9D', '#00C9FF', '#00E5A0', '#FFB800'];

const AnalyticsPage: React.FC = () => {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const [tab, setTab] = useState(0);

  const axisStyle = {
    fontSize: 11,
    fill: theme.palette.text.secondary,
    fontFamily: '"Inter", sans-serif',
  };

  const gridStyle = {
    stroke: alpha(theme.palette.divider, 0.4),
    strokeDasharray: '3 3',
  };

  const tooltipStyle = {
    background: isDark ? 'rgba(13,13,26,0.95)' : 'rgba(255,255,255,0.95)',
    border: `1px solid ${alpha(theme.palette.divider, 0.5)}`,
    borderRadius: '12px',
    backdropFilter: 'blur(20px)',
  };

  return (
    <Box sx={{ maxWidth: 1100, mx: 'auto' }}>
      {/* Header */}
      <Box sx={{ mb: 3 }}>
        <GradientText variant="h5" sx={{ fontWeight: 800 }}>
          AI Analytics & Insights
        </GradientText>
        <Typography variant="body2" color="text.secondary">
          Real-time intelligence powered by NexusAI · Last updated: just now
        </Typography>
      </Box>

      {/* AI Insight Banner */}
      <GlassCard sx={{ p: 2.5, mb: 3 }} glow glowColor="#00C9FF" intensity="medium">
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Box sx={{
            width: 44, height: 44, borderRadius: '14px',
            background: 'linear-gradient(135deg, rgba(0,201,255,0.2), rgba(108,99,255,0.1))',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            border: '1px solid rgba(0,201,255,0.3)',
          }}>
            <AutoAwesomeRounded sx={{ color: '#00C9FF' }} />
          </Box>
          <Box>
            <Typography variant="body2" sx={{ fontWeight: 700 }}>
              🚀 AI Weekly Insight
            </Typography>
            <Typography variant="caption" color="text.secondary">
              Your engagement rate is 34% above average. Posts about AI trends get 2.8x more engagement.
              Optimal posting time: Tuesday-Thursday 10AM-2PM PST. Your audience is growing 12% faster than last month.
            </Typography>
          </Box>
        </Box>
      </GlassCard>

      {/* Metric Cards */}
      <Grid container spacing={2} sx={{ mb: 3 }}>
        {[
          { label: 'Total Followers', value: '248.5K', change: '+12.3%', icon: <PeopleRounded />, color: theme.palette.primary.main },
          { label: 'Total Impressions', value: '5.2M', change: '+28.1%', icon: <VisibilityRounded />, color: '#00C9FF' },
          { label: 'Engagement Rate', value: '8.7%', change: '+34.2%', icon: <FavoriteRounded />, color: theme.palette.secondary.main },
          { label: 'AI Quality Score', value: '98/100', change: '+2pts', icon: <AutoAwesomeRounded />, color: theme.palette.success.main },
        ].map((m) => (
          <Grid size={{ xs: 12, sm: 6, lg: 3 }} key={m.label}>
            <MetricCard {...m} />
          </Grid>
        ))}
      </Grid>

      {/* Charts */}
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
          <Tab icon={<ShowChartRounded sx={{ fontSize: 16 }} />} iconPosition="start" label="Engagement" />
          <Tab icon={<BarChartRounded sx={{ fontSize: 16 }} />} iconPosition="start" label="Audience Growth" />
          <Tab icon={<DonutLargeRounded sx={{ fontSize: 16 }} />} iconPosition="start" label="Topics" />
        </Tabs>
      </GlassCard>

      {/* Engagement Chart */}
      {tab === 0 && (
        <GlassCard sx={{ p: 3, mb: 3 }} hover={false} intensity="medium">
          <Typography variant="body1" sx={{ fontWeight: 700, mb: 3, fontFamily: '"Space Grotesk", sans-serif' }}>
            Engagement Metrics (2024)
          </Typography>
          <ResponsiveContainer width="100%" height={320}>
            <AreaChart data={analyticsData.engagement}>
              <defs>
                {['likes', 'reposts', 'replies', 'views'].map((key, i) => (
                  <linearGradient key={key} id={`gradient-${key}`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={COLORS[i]} stopOpacity={0.3} />
                    <stop offset="95%" stopColor={COLORS[i]} stopOpacity={0} />
                  </linearGradient>
                ))}
              </defs>
              <CartesianGrid {...gridStyle} />
              <XAxis dataKey="date" tick={axisStyle} />
              <YAxis tick={axisStyle} />
              <ReTooltip contentStyle={tooltipStyle} />
              <Legend />
              {[
                { key: 'likes', color: COLORS[0] },
                { key: 'reposts', color: COLORS[1] },
                { key: 'replies', color: COLORS[2] },
              ].map(({ key, color }) => (
                <Area
                  key={key}
                  type="monotone"
                  dataKey={key}
                  stroke={color}
                  strokeWidth={2}
                  fill={`url(#gradient-${key})`}
                />
              ))}
            </AreaChart>
          </ResponsiveContainer>
        </GlassCard>
      )}

      {/* Audience Growth Chart */}
      {tab === 1 && (
        <GlassCard sx={{ p: 3, mb: 3 }} hover={false} intensity="medium">
          <Typography variant="body1" sx={{ fontWeight: 700, mb: 3, fontFamily: '"Space Grotesk", sans-serif' }}>
            Audience Growth (2024)
          </Typography>
          <ResponsiveContainer width="100%" height={320}>
            <AreaChart data={analyticsData.audienceGrowth}>
              <defs>
                <linearGradient id="grad-followers" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6C63FF" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#6C63FF" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid {...gridStyle} />
              <XAxis dataKey="date" tick={axisStyle} />
              <YAxis tick={axisStyle} tickFormatter={(v) => `${(v / 1000).toFixed(0)}K`} />
              <ReTooltip contentStyle={tooltipStyle} formatter={(v) => [`${(Number(v) / 1000).toFixed(1)}K`, 'Followers']} />
              <Area
                type="monotone"
                dataKey="followers"
                stroke="#6C63FF"
                strokeWidth={3}
                fill="url(#grad-followers)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </GlassCard>
      )}

      {/* Topics Pie */}
      {tab === 2 && (
        <Grid container spacing={3} sx={{ mb: 3 }}>
          <Grid size={{ xs: 12, md: 6 }}>
            <GlassCard sx={{ p: 3 }} hover={false} intensity="medium">
              <Typography variant="body1" sx={{ fontWeight: 700, mb: 3, fontFamily: '"Space Grotesk", sans-serif' }}>
                Content Reach by Topic
              </Typography>
              <ResponsiveContainer width="100%" height={280}>
                <PieChart>
                  <Pie
                    data={analyticsData.topicsReach}
                    cx="50%" cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    dataKey="value"
                    nameKey="topic"
                    paddingAngle={4}
                  >
                    {analyticsData.topicsReach.map((_, i) => (
                      <Cell key={i} fill={COLORS[i]} />
                    ))}
                  </Pie>
                  <ReTooltip contentStyle={tooltipStyle} />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </GlassCard>
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <GlassCard sx={{ p: 3 }} hover={false} intensity="medium">
              <Typography variant="body1" sx={{ fontWeight: 700, mb: 3, fontFamily: '"Space Grotesk", sans-serif' }}>
                Topic Performance Details
              </Typography>
              {analyticsData.topicsReach.map((item, i) => (
                <Box key={item.topic} sx={{ mb: 2.5 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.75 }}>
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>{item.topic}</Typography>
                    <Typography variant="body2" sx={{ fontWeight: 700, color: COLORS[i] }}>
                      {item.value}%
                    </Typography>
                  </Box>
                  <LinearProgress
                    variant="determinate"
                    value={item.value}
                    sx={{
                      height: 8, borderRadius: 4,
                      background: alpha(COLORS[i], 0.1),
                      '& .MuiLinearProgress-bar': { background: COLORS[i], borderRadius: 4 },
                    }}
                  />
                </Box>
              ))}
            </GlassCard>
          </Grid>
        </Grid>
      )}

      {/* Bottom Stats */}
      <Grid container spacing={2}>
        {[
          { label: 'Best Performing Post', value: '12M views', sub: 'NexusAI Milestone post', color: '#6C63FF' },
          { label: 'Peak Engagement Day', value: 'Thursday', sub: '2.4x avg engagement', color: '#FF6B9D' },
          { label: 'Top Audience Region', value: 'US & EU', sub: '67% of total reach', color: '#00C9FF' },
          { label: 'AI Recommendations Used', value: '82%', sub: 'Of all posts used AI assist', color: '#00E5A0' },
        ].map((s) => (
          <Grid size={{ xs: 6, md: 3 }} key={s.label}>
            <GlassCard sx={{ p: 2 }} intensity="low">
              <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 0.5 }}>
                {s.label}
              </Typography>
              <Typography variant="h6" sx={{ fontWeight: 800, color: s.color, fontFamily: '"Space Grotesk", sans-serif' }}>
                {s.value}
              </Typography>
              <Typography variant="caption" color="text.disabled">{s.sub}</Typography>
            </GlassCard>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default AnalyticsPage;
