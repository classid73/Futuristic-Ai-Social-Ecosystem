import React, { useState, useEffect } from 'react';
import {
  Box, Typography, Tabs, Tab, Chip, Button, Avatar,
} from '@mui/material';
import {
  AutoAwesomeRounded, WhatshotRounded, PeopleRounded, TrendingUpRounded,
} from '@mui/icons-material';
import { useTheme, alpha } from '@mui/material/styles';
import { mockPosts, trendingTopics, suggestedUsers } from '../data/mockData';
import PostCard from '../components/feed/PostCard';
import CreatePost from '../components/feed/CreatePost';
import GlassCard from '../components/common/GlassCard';
import GradientText from '../components/common/GradientText';
import SkeletonLoader from '../components/common/SkeletonLoader';
import type { Post } from '../store/appStore';

const HomePage: React.FC = () => {
  const theme = useTheme();
  const [tab, setTab] = useState(0);
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      setPosts(mockPosts);
      setLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, [tab]);

  const filteredPosts = tab === 0
    ? posts
    : tab === 1
      ? posts.filter(p => p.trending)
      : posts.sort((a, b) => b.aiScore - a.aiScore);

  return (
    <Box sx={{ display: 'flex', gap: 3, maxWidth: 1200, mx: 'auto' }}>
      {/* Main Feed */}
      <Box sx={{ flex: 1, minWidth: 0 }}>
        {/* Header */}
        <Box sx={{ mb: 2 }}>
          <GradientText variant="h5" sx={{ fontWeight: 800, letterSpacing: '-0.01em' }}>
            AI-Powered Feed
          </GradientText>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
            Personalized by NexusAI · Updated in real-time
          </Typography>
        </Box>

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
              '& .MuiTab-root': { fontSize: '0.875rem' },
            }}
          >
            <Tab icon={<PeopleRounded sx={{ fontSize: 16 }} />} iconPosition="start" label="For You" />
            <Tab icon={<WhatshotRounded sx={{ fontSize: 16 }} />} iconPosition="start" label="Trending" />
            <Tab icon={<AutoAwesomeRounded sx={{ fontSize: 16 }} />} iconPosition="start" label="AI Ranked" />
          </Tabs>
        </GlassCard>

        {/* Create Post */}
        <CreatePost />

        {/* Posts */}
        {loading ? (
          <SkeletonLoader type="post" count={4} />
        ) : (
          filteredPosts.map(post => (
            <PostCard key={post.id} post={post} />
          ))
        )}
      </Box>

      {/* Right Sidebar */}
      <Box sx={{
        width: 320, flexShrink: 0,
        display: { xs: 'none', xl: 'block' },
      }}>
        {/* AI Insights Widget */}
        <GlassCard sx={{ p: 2.5, mb: 2 }} glow intensity="medium" glowColor={theme.palette.primary.main}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
            <Box sx={{
              width: 32, height: 32, borderRadius: '10px',
              background: 'linear-gradient(135deg, #6C63FF, #FF6B9D)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <AutoAwesomeRounded sx={{ fontSize: 18, color: '#fff' }} />
            </Box>
            <Typography variant="body2" sx={{ fontWeight: 700, fontFamily: '"Space Grotesk", sans-serif' }}>
              AI Daily Insights
            </Typography>
          </Box>

          {[
            { label: 'Your AI Score', value: '98/100', color: theme.palette.success.main },
            { label: 'Engagement Rate', value: '+34.2%', color: theme.palette.primary.main },
            { label: 'Trending Topics', value: '7 Active', color: '#FFB800' },
            { label: 'Content Quality', value: 'Excellent', color: '#00E5A0' },
          ].map(({ label, value, color }) => (
            <Box key={label} sx={{
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              py: 1, borderBottom: `1px solid ${alpha(theme.palette.divider, 0.4)}`,
              '&:last-child': { borderBottom: 'none' },
            }}>
              <Typography variant="caption" color="text.secondary">{label}</Typography>
              <Typography variant="caption" sx={{ fontWeight: 700, color }}>{value}</Typography>
            </Box>
          ))}
        </GlassCard>

        {/* Trending Topics */}
        <GlassCard sx={{ p: 2.5, mb: 2 }} intensity="low">
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
            <TrendingUpRounded sx={{ color: theme.palette.primary.main }} />
            <Typography variant="body2" sx={{ fontWeight: 700, fontFamily: '"Space Grotesk", sans-serif' }}>
              Trending Now
            </Typography>
          </Box>

          {trendingTopics.slice(0, 6).map((topic, i) => (
            <Box key={topic.tag} sx={{
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              py: 1.2, borderBottom: i < 5 ? `1px solid ${alpha(theme.palette.divider, 0.3)}` : 'none',
              cursor: 'pointer',
              borderRadius: 1,
              px: 0.5,
              '&:hover': { background: alpha(theme.palette.primary.main, 0.05) },
              transition: 'background 0.2s ease',
            }}>
              <Box>
                <Typography variant="body2" sx={{ fontWeight: 700 }}>#{topic.tag}</Typography>
                <Typography variant="caption" color="text.secondary">
                  {(topic.posts / 1000).toFixed(0)}K posts
                </Typography>
              </Box>
              <Box sx={{ textAlign: 'right' }}>
                <Chip
                  label={topic.change}
                  size="small"
                  sx={{
                    height: 20, fontSize: '0.65rem', fontWeight: 700,
                    background: alpha(theme.palette.success.main, 0.12),
                    color: theme.palette.success.main,
                    border: `1px solid ${alpha(theme.palette.success.main, 0.25)}`,
                  }}
                />
                {topic.trending && (
                  <Box sx={{ mt: 0.5 }}>
                    <WhatshotRounded sx={{ fontSize: 12, color: '#FF6B9D' }} />
                  </Box>
                )}
              </Box>
            </Box>
          ))}

          <Button
            fullWidth
            size="small"
            sx={{ mt: 1.5, color: theme.palette.primary.main, fontSize: '0.8rem' }}
          >
            Show More
          </Button>
        </GlassCard>

        {/* Suggested Users */}
        <GlassCard sx={{ p: 2.5 }} intensity="low">
          <Typography variant="body2" sx={{ fontWeight: 700, mb: 2, fontFamily: '"Space Grotesk", sans-serif' }}>
            Who to Follow
          </Typography>

          {suggestedUsers.map((user) => (
            <Box key={user.id} sx={{
              display: 'flex', alignItems: 'center', gap: 1.5,
              py: 1.5, borderBottom: `1px solid ${alpha(theme.palette.divider, 0.3)}`,
              '&:last-child': { borderBottom: 'none', pb: 0 },
            }}>
              <Avatar src={user.avatar} sx={{ width: 40, height: 40 }} />
              <Box sx={{ flex: 1, minWidth: 0 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                  <Typography variant="body2" sx={{ fontWeight: 700, fontSize: '0.8rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {user.displayName}
                  </Typography>
                </Box>
                <Typography variant="caption" color="text.secondary" sx={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', display: 'block' }}>
                  {(user.followers / 1000).toFixed(0)}K followers
                </Typography>
              </Box>
              <Button
                size="small"
                variant="outlined"
                sx={{
                  borderRadius: '10px', px: 1.5, py: 0.5,
                  fontSize: '0.75rem', fontWeight: 700,
                  whiteSpace: 'nowrap',
                }}
              >
                Follow
              </Button>
            </Box>
          ))}
        </GlassCard>
      </Box>
    </Box>
  );
};

export default HomePage;
