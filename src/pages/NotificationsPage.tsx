import React, { useState } from 'react';
import {
  Box, Typography, IconButton, Avatar, Chip, Button, Tabs, Tab,
} from '@mui/material';
import {
  FavoriteRounded, PersonAddRounded, ChatRounded, RepeatRounded,
  AlternateEmailRounded, AutoAwesomeRounded, NotificationsRounded,
  DoneAllRounded, FilterListRounded,
} from '@mui/icons-material';
import { useTheme, alpha } from '@mui/material/styles';
import { useAppStore } from '../store/appStore';
import GlassCard from '../components/common/GlassCard';
import GradientText from '../components/common/GradientText';

const notifIcons: Record<string, { icon: React.ReactNode; color: string; bg: string }> = {
  like: { icon: <FavoriteRounded sx={{ fontSize: 16 }} />, color: '#FF4D6A', bg: 'rgba(255,77,106,0.12)' },
  follow: { icon: <PersonAddRounded sx={{ fontSize: 16 }} />, color: '#6C63FF', bg: 'rgba(108,99,255,0.12)' },
  reply: { icon: <ChatRounded sx={{ fontSize: 16 }} />, color: '#00C9FF', bg: 'rgba(0,201,255,0.12)' },
  repost: { icon: <RepeatRounded sx={{ fontSize: 16 }} />, color: '#00E5A0', bg: 'rgba(0,229,160,0.12)' },
  mention: { icon: <AlternateEmailRounded sx={{ fontSize: 16 }} />, color: '#FFB800', bg: 'rgba(255,184,0,0.12)' },
  ai_insight: { icon: <AutoAwesomeRounded sx={{ fontSize: 16 }} />, color: '#6C63FF', bg: 'rgba(108,99,255,0.12)' },
  system: { icon: <NotificationsRounded sx={{ fontSize: 16 }} />, color: '#8888AA', bg: 'rgba(136,136,170,0.12)' },
};

const NotificationsPage: React.FC = () => {
  const theme = useTheme();
  const { notifications, markNotificationRead, markAllRead, unreadCount } = useAppStore();
  const [tab, setTab] = useState(0);

  const filteredNotifs = tab === 0
    ? notifications
    : tab === 1
      ? notifications.filter(n => !n.read)
      : notifications.filter(n => n.type === 'ai_insight' || n.type === 'system');

  return (
    <Box sx={{ maxWidth: 700, mx: 'auto' }}>
      {/* Header */}
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3 }}>
        <Box>
          <GradientText variant="h5" sx={{ fontWeight: 800 }}>
            Notifications
          </GradientText>
          <Typography variant="body2" color="text.secondary">
            {unreadCount} unread · Powered by NexusAI
          </Typography>
        </Box>
        <Box sx={{ display: 'flex', gap: 1 }}>
          <Button
            size="small"
            startIcon={<DoneAllRounded />}
            onClick={markAllRead}
            disabled={unreadCount === 0}
            sx={{ borderRadius: '10px', fontSize: '0.8rem' }}
          >
            Mark all read
          </Button>
          <IconButton size="small" sx={{
            background: alpha(theme.palette.primary.main, 0.06),
            color: theme.palette.text.secondary,
          }}>
            <FilterListRounded />
          </IconButton>
        </Box>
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
          }}
        >
          <Tab label="All" />
          <Tab label={`Unread (${unreadCount})`} />
          <Tab label="AI & System" />
        </Tabs>
      </GlassCard>

      {/* Notification List */}
      <GlassCard hover={false} intensity="low" sx={{ overflow: 'hidden' }}>
        {filteredNotifs.length === 0 ? (
          <Box sx={{ py: 6, textAlign: 'center' }}>
            <NotificationsRounded sx={{ fontSize: 48, color: theme.palette.text.disabled, mb: 2 }} />
            <Typography color="text.secondary">No notifications here</Typography>
          </Box>
        ) : filteredNotifs.map((notif, index) => {
          const config = notifIcons[notif.type] || notifIcons.system;
          return (
            <Box
              key={notif.id}
              onClick={() => markNotificationRead(notif.id)}
              sx={{
                display: 'flex', alignItems: 'flex-start', gap: 2,
                p: 2.5,
                cursor: 'pointer',
                borderBottom: index < filteredNotifs.length - 1
                  ? `1px solid ${alpha(theme.palette.divider, 0.4)}`
                  : 'none',
                background: !notif.read
                  ? alpha(theme.palette.primary.main, 0.04)
                  : 'transparent',
                '&:hover': {
                  background: alpha(theme.palette.primary.main, 0.06),
                },
                transition: 'background 0.2s ease',
                position: 'relative',
              }}
            >
              {/* Unread Indicator */}
              {!notif.read && (
                <Box sx={{
                  position: 'absolute', left: 8, top: '50%', transform: 'translateY(-50%)',
                  width: 6, height: 6, borderRadius: '50%',
                  background: theme.palette.primary.main,
                  boxShadow: `0 0 8px ${alpha(theme.palette.primary.main, 0.6)}`,
                }} />
              )}

              {/* Icon */}
              <Box sx={{
                width: 40, height: 40, borderRadius: '12px',
                background: config.bg,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: config.color,
                flexShrink: 0,
                border: `1px solid ${alpha(config.color, 0.2)}`,
              }}>
                {config.icon}
              </Box>

              {/* Content */}
              <Box sx={{ flex: 1, minWidth: 0 }}>
                <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 1 }}>
                  <Box>
                    <Typography variant="body2" sx={{ fontWeight: notif.read ? 500 : 700 }}>
                      {notif.title}
                    </Typography>
                    <Typography variant="caption" color="text.secondary" sx={{ lineHeight: 1.5 }}>
                      {notif.message}
                    </Typography>
                  </Box>
                  <Box sx={{ textAlign: 'right', flexShrink: 0 }}>
                    <Typography variant="caption" color="text.disabled">{notif.timestamp}</Typography>
                    {!notif.read && (
                      <Box sx={{ mt: 0.5, display: 'flex', justifyContent: 'flex-end' }}>
                        <Chip
                          label="NEW"
                          size="small"
                          sx={{
                            height: 16, fontSize: '0.55rem', fontWeight: 800,
                            background: 'linear-gradient(135deg, #6C63FF, #FF6B9D)',
                            color: '#fff',
                            '& .MuiChip-label': { px: 1 },
                          }}
                        />
                      </Box>
                    )}
                  </Box>
                </Box>

                {/* Avatar for social notifications */}
                {notif.avatar && (
                  <Avatar src={notif.avatar} sx={{ width: 28, height: 28, mt: 1 }} />
                )}

                {/* AI Insight Action */}
                {notif.type === 'ai_insight' && (
                  <Box sx={{ mt: 1 }}>
                    <Button
                      size="small"
                      sx={{
                        borderRadius: '8px', fontSize: '0.72rem', px: 1.5, py: 0.5,
                        background: alpha(theme.palette.primary.main, 0.1),
                        color: theme.palette.primary.main,
                      }}
                    >
                      View Insights
                    </Button>
                  </Box>
                )}
              </Box>
            </Box>
          );
        })}
      </GlassCard>
    </Box>
  );
};

export default NotificationsPage;
