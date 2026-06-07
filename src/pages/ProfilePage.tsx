import React, { useState } from 'react';
import {
  Box, Typography, Avatar, Button, Tabs, Tab, Chip, Grid,
  LinearProgress,
} from '@mui/material';
import {
  VerifiedRounded, EditRounded, CalendarTodayRounded, LocationOnRounded,
  LinkRounded, AutoAwesomeRounded, PeopleRounded, ArticleRounded,
  BookmarkRounded, FavoriteRounded,
} from '@mui/icons-material';
import { useTheme, alpha } from '@mui/material/styles';
import { useAppStore } from '../store/appStore';
import { mockPosts } from '../data/mockData';
import GlassCard from '../components/common/GlassCard';
import PostCard from '../components/feed/PostCard';

const StatCard: React.FC<{ label: string; value: string | number; color?: string }> = ({
  label, value, color,
}) => {
  const theme = useTheme();
  return (
    <GlassCard sx={{ p: 2, textAlign: 'center' }} intensity="low">
      <Typography variant="h5" sx={{
        fontWeight: 800, fontFamily: '"Space Grotesk", sans-serif',
        color: color || theme.palette.text.primary,
      }}>
        {typeof value === 'number' && value >= 1000 ? `${(value / 1000).toFixed(1)}K` : value}
      </Typography>
      <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 500 }}>
        {label}
      </Typography>
    </GlassCard>
  );
};

const ProfilePage: React.FC = () => {
  const theme = useTheme();
  const { currentUser } = useAppStore();
  const [tab, setTab] = useState(0);

  const userPosts = mockPosts.filter(p => p.authorId === 'u1');

  const skills = ['AI Research', 'Neural Networks', 'Quantum Computing', 'Data Science', 'System Design', 'Leadership'];

  return (
    <Box sx={{ maxWidth: 800, mx: 'auto' }}>
      {/* Cover Image */}
      <GlassCard sx={{
        height: 200, mb: 0, borderRadius: '20px 20px 0 0',
        background: 'linear-gradient(135deg, #6C63FF 0%, #FF6B9D 40%, #00C9FF 80%, #00E5A0 100%)',
        position: 'relative', overflow: 'visible',
      }} hover={false} intensity="high">
        <Box sx={{
          position: 'absolute', inset: 0, borderRadius: '20px 20px 0 0',
          background: 'radial-gradient(ellipse at 30% 60%, rgba(108,99,255,0.4) 0%, transparent 60%), radial-gradient(ellipse at 70% 30%, rgba(255,107,157,0.3) 0%, transparent 60%)',
        }} />
        <Box sx={{
          position: 'absolute', inset: 0, borderRadius: '20px 20px 0 0',
          backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.1) 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }} />

        {/* Edit Cover Button */}
        <Button
          size="small"
          startIcon={<EditRounded />}
          sx={{
            position: 'absolute', top: 16, right: 16,
            background: 'rgba(0,0,0,0.3)', color: '#fff',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(255,255,255,0.2)',
            borderRadius: '10px',
          }}
        >
          Edit Cover
        </Button>
      </GlassCard>

      {/* Profile Info Card */}
      <GlassCard sx={{ p: 3, borderRadius: '0 0 20px 20px', mb: 3 }} hover={false} intensity="medium">
        <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: 2 }}>
          <Box sx={{ display: 'flex', alignItems: 'flex-end', gap: 2, mt: -6 }}>
            <Box sx={{ position: 'relative' }}>
              <Avatar
                src={currentUser.avatar}
                sx={{
                  width: 96, height: 96,
                  border: `4px solid ${theme.palette.background.default}`,
                  boxShadow: `0 0 0 3px ${alpha(theme.palette.primary.main, 0.4)}, 0 8px 30px rgba(108,99,255,0.3)`,
                }}
              />
              <Box sx={{
                position: 'absolute', bottom: 4, right: 4,
                width: 22, height: 22, borderRadius: '50%',
                background: '#00E5A0', border: `3px solid ${theme.palette.background.default}`,
              }} />
            </Box>
            <Box sx={{ mb: 0.5 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Typography variant="h6" sx={{ fontWeight: 800, lineHeight: 1 }}>
                  {currentUser.displayName}
                </Typography>
                {currentUser.verified && (
                  <Box sx={{
                    width: 22, height: 22, borderRadius: '50%',
                    background: 'linear-gradient(135deg, #6C63FF, #00C9FF)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    <VerifiedRounded sx={{ fontSize: 12, color: '#fff' }} />
                  </Box>
                )}
              </Box>
              <Typography variant="body2" color="text.secondary">@{currentUser.username}</Typography>
            </Box>
          </Box>

          <Button
            variant="outlined"
            startIcon={<EditRounded />}
            sx={{ mt: 1, borderRadius: '12px' }}
          >
            Edit Profile
          </Button>
        </Box>

        <Typography variant="body2" sx={{ mt: 2, lineHeight: 1.7 }}>
          {currentUser.bio}
        </Typography>

        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, mt: 1.5 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
            <CalendarTodayRounded sx={{ fontSize: 16, color: theme.palette.text.secondary }} />
            <Typography variant="caption" color="text.secondary">
              Joined January 2022
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
            <LocationOnRounded sx={{ fontSize: 16, color: theme.palette.text.secondary }} />
            <Typography variant="caption" color="text.secondary">San Francisco, CA</Typography>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
            <LinkRounded sx={{ fontSize: 16, color: theme.palette.primary.main }} />
            <Typography variant="caption" sx={{ color: theme.palette.primary.main }}>nexusai.dev</Typography>
          </Box>
        </Box>

        {/* AI Score Bar */}
        <Box sx={{ mt: 2, p: 1.5, borderRadius: '12px', background: alpha(theme.palette.primary.main, 0.06) }}>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
              <AutoAwesomeRounded sx={{ fontSize: 16, color: theme.palette.primary.main }} />
              <Typography variant="caption" sx={{ fontWeight: 700, color: theme.palette.primary.main }}>
                AI Influence Score
              </Typography>
            </Box>
            <Typography variant="caption" sx={{ fontWeight: 800, color: theme.palette.primary.main }}>
              {currentUser.aiScore}/100
            </Typography>
          </Box>
          <LinearProgress
            variant="determinate"
            value={currentUser.aiScore}
            sx={{
              height: 8, borderRadius: 4,
              background: alpha(theme.palette.primary.main, 0.1),
              '& .MuiLinearProgress-bar': {
                background: 'linear-gradient(90deg, #6C63FF, #FF6B9D, #00C9FF)',
              },
            }}
          />
        </Box>

        {/* Skills */}
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75, mt: 2 }}>
          {skills.map(skill => (
            <Chip
              key={skill}
              label={skill}
              size="small"
              sx={{
                fontWeight: 600, fontSize: '0.75rem',
                background: alpha(theme.palette.primary.main, 0.1),
                color: theme.palette.primary.light,
                border: `1px solid ${alpha(theme.palette.primary.main, 0.2)}`,
              }}
            />
          ))}
        </Box>
      </GlassCard>

      {/* Stats */}
      <Grid container spacing={2} sx={{ mb: 3 }}>
        {[
          { label: 'Posts', value: currentUser.posts, color: theme.palette.primary.main },
          { label: 'Followers', value: currentUser.followers, color: theme.palette.secondary.main },
          { label: 'Following', value: currentUser.following },
          { label: 'AI Score', value: `${currentUser.aiScore}`, color: theme.palette.success.main },
        ].map(stat => (
          <Grid size={{ xs: 6, sm: 3 }} key={stat.label}>
            <StatCard {...stat} />
          </Grid>
        ))}
      </Grid>

      {/* Content Tabs */}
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
          <Tab icon={<ArticleRounded sx={{ fontSize: 16 }} />} iconPosition="start" label="Posts" />
          <Tab icon={<FavoriteRounded sx={{ fontSize: 16 }} />} iconPosition="start" label="Likes" />
          <Tab icon={<BookmarkRounded sx={{ fontSize: 16 }} />} iconPosition="start" label="Bookmarks" />
          <Tab icon={<PeopleRounded sx={{ fontSize: 16 }} />} iconPosition="start" label="Following" />
        </Tabs>
      </GlassCard>

      {tab === 0 && userPosts.map(post => <PostCard key={post.id} post={post} />)}
      {tab === 1 && mockPosts.filter(p => p.liked).map(post => <PostCard key={post.id} post={post} />)}
      {tab === 2 && mockPosts.filter(p => p.bookmarked).map(post => <PostCard key={post.id} post={post} />)}
      {tab === 3 && (
        <GlassCard sx={{ p: 3 }} hover={false}>
          <Typography variant="body2" color="text.secondary" sx={{ textAlign: 'center' }}>
            Following list coming soon...
          </Typography>
        </GlassCard>
      )}
    </Box>
  );
};

export default ProfilePage;
