import React from 'react';
import { Box, Typography, Chip } from '@mui/material';
import {
  FavoriteRounded, PersonAddRounded, ArticleRounded, RepeatRounded,
  TrendingUpRounded, AutoAwesomeRounded, SecurityRounded, RocketLaunchRounded,
  LightbulbRounded,
} from '@mui/icons-material';
import { useTheme, alpha } from '@mui/material/styles';
import GlassCard from '../components/common/GlassCard';
import GradientText from '../components/common/GradientText';

const activityItems = [
  {
    id: 'a1', type: 'viral', icon: <TrendingUpRounded />, color: '#6C63FF',
    title: 'Your post went viral!',
    description: '"NexusAI Platform Milestone" reached 12M views — trending in 14 countries',
    time: '2 minutes ago', isNew: true, aiGenerated: true,
    metric: '+12M views',
  },
  {
    id: 'a2', type: 'follower', icon: <PersonAddRounded />, color: '#00E5A0',
    title: '847 new followers today',
    description: 'Your audience grew significantly after the milestone post. Top demographics: AI Engineers (34%), Researchers (28%)',
    time: '15 minutes ago', isNew: true,
    metric: '+847 followers',
  },
  {
    id: 'a3', type: 'ai_insight', icon: <AutoAwesomeRounded />, color: '#00C9FF',
    title: 'AI Trend Detection',
    description: '#QuantumAI is predicted to reach 1M posts this week. Your content is perfectly positioned to capitalize.',
    time: '1 hour ago', isNew: true, aiGenerated: true,
    metric: '99% confidence',
  },
  {
    id: 'a4', type: 'post', icon: <ArticleRounded />, color: '#FF6B9D',
    title: 'Post published successfully',
    description: 'Your AI-assisted post about consciousness and neural networks is performing in top 5% for engagement',
    time: '2 hours ago',
    metric: '31.2K likes',
  },
  {
    id: 'a5', type: 'security', icon: <SecurityRounded />, color: '#FFB800',
    title: 'Security scan completed',
    description: 'Platform security audit passed with 100% compliance. Zero vulnerabilities detected.',
    time: '3 hours ago',
    metric: 'All clear ✓',
  },
  {
    id: 'a6', type: 'repost', icon: <RepeatRounded />, color: '#6C63FF',
    title: 'Massive repost wave',
    description: 'Your quantum computing post was reposted 8,900 times in the last 24 hours — a personal record!',
    time: '4 hours ago',
    metric: '8.9K reposts',
  },
  {
    id: 'a7', type: 'like', icon: <FavoriteRounded />, color: '#FF4D6A',
    title: 'Engagement milestone',
    description: 'You crossed 2 million total likes — a testament to consistently high-quality content',
    time: '6 hours ago',
    metric: '2M total likes',
  },
  {
    id: 'a8', type: 'launch', icon: <RocketLaunchRounded />, color: '#00E5A0',
    title: 'NexusAI v2.8 deployed',
    description: 'New AI recommendation engine live. 34% improvement in content relevance scores across the platform.',
    time: '8 hours ago',
    metric: '+34% relevance',
  },
  {
    id: 'a9', type: 'insight', icon: <LightbulbRounded />, color: '#FFB800',
    title: 'Weekly AI Insight Ready',
    description: 'Your personalized weekly strategy report is ready. Predicted engagement for next week: +28% above average.',
    time: '12 hours ago', aiGenerated: true,
    metric: 'View Report',
  },
];

const ActivityPage: React.FC = () => {
  const theme = useTheme();

  return (
    <Box sx={{ maxWidth: 700, mx: 'auto' }}>
      <Box sx={{ mb: 3 }}>
        <GradientText variant="h5" sx={{ fontWeight: 800 }}>Activity Timeline</GradientText>
        <Typography variant="body2" color="text.secondary">
          Real-time activity monitoring powered by NexusAI
        </Typography>
      </Box>

      {/* Live indicator */}
      <GlassCard sx={{ p: 2, mb: 3, display: 'flex', alignItems: 'center', gap: 1.5 }} hover={false} intensity="low">
        <Box sx={{
          width: 10, height: 10, borderRadius: '50%',
          background: '#00E5A0',
          boxShadow: '0 0 12px rgba(0,229,160,0.8)',
          animation: 'pulse 1.5s ease-in-out infinite',
          '@keyframes pulse': {
            '0%, 100%': { opacity: 1 },
            '50%': { opacity: 0.4 },
          },
        }} />
        <Typography variant="body2" sx={{ fontWeight: 600 }}>
          Live Feed — Updating in real-time
        </Typography>
        <Chip
          label="AI Monitoring Active"
          size="small"
          sx={{
            ml: 'auto', fontWeight: 700, fontSize: '0.7rem',
            background: 'linear-gradient(135deg, rgba(0,201,255,0.15), rgba(108,99,255,0.1))',
            color: '#00C9FF',
            border: '1px solid rgba(0,201,255,0.3)',
          }}
        />
      </GlassCard>

      {/* Timeline */}
      <Box sx={{ position: 'relative' }}>
        {/* Timeline Line */}
        <Box sx={{
          position: 'absolute',
          left: 20, top: 0, bottom: 0, width: 2,
          background: `linear-gradient(180deg, ${theme.palette.primary.main}, ${alpha(theme.palette.primary.main, 0)})`,
          zIndex: 0,
        }} />

        {activityItems.map((item) => (
          <Box key={item.id} sx={{ display: 'flex', gap: 2, mb: 2, position: 'relative', zIndex: 1 }}>
            {/* Icon */}
            <Box sx={{
              width: 42, height: 42, borderRadius: '14px', flexShrink: 0,
              background: alpha(item.color, 0.15),
              border: `2px solid ${alpha(item.color, 0.35)}`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: item.color,
              boxShadow: `0 0 ${item.isNew ? 16 : 0}px ${alpha(item.color, 0.4)}`,
              zIndex: 1,
              position: 'relative',
            }}>
              {item.icon}
            </Box>

            {/* Content */}
            <GlassCard sx={{
              flex: 1, p: 2,
              borderLeft: item.isNew ? `3px solid ${item.color}` : '3px solid transparent',
            }} intensity="low">
              <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 1, flexWrap: 'wrap' }}>
                <Box sx={{ flex: 1 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap', mb: 0.5 }}>
                    <Typography variant="body2" sx={{ fontWeight: 700 }}>
                      {item.title}
                    </Typography>
                    {item.isNew && (
                      <Chip
                        label="NEW"
                        size="small"
                        sx={{
                          height: 16, fontSize: '0.55rem', fontWeight: 800,
                          background: 'linear-gradient(135deg, #6C63FF, #FF6B9D)',
                          color: '#fff', '& .MuiChip-label': { px: 1 },
                        }}
                      />
                    )}
                    {item.aiGenerated && (
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.3 }}>
                        <AutoAwesomeRounded sx={{ fontSize: 12, color: '#00C9FF' }} />
                        <Typography variant="caption" sx={{ color: '#00C9FF', fontWeight: 600, fontSize: '0.68rem' }}>AI</Typography>
                      </Box>
                    )}
                  </Box>
                  <Typography variant="caption" color="text.secondary" sx={{ lineHeight: 1.6 }}>
                    {item.description}
                  </Typography>
                </Box>
                <Box sx={{ textAlign: 'right', flexShrink: 0 }}>
                  <Chip
                    label={item.metric}
                    size="small"
                    sx={{
                      fontWeight: 700, fontSize: '0.7rem', height: 22,
                      background: alpha(item.color, 0.12),
                      color: item.color,
                      border: `1px solid ${alpha(item.color, 0.3)}`,
                      mb: 0.5,
                    }}
                  />
                  <Typography variant="caption" color="text.disabled" sx={{ display: 'block' }}>
                    {item.time}
                  </Typography>
                </Box>
              </Box>
            </GlassCard>
          </Box>
        ))}
      </Box>
    </Box>
  );
};

export default ActivityPage;
