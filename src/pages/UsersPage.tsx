import React, { useState } from 'react';
import {
  Box, Typography, Avatar, Chip, Button, TextField, InputAdornment,
  IconButton, Tooltip, Grid,
} from '@mui/material';
import {
  SearchRounded, PersonAddRounded, MoreVertRounded, VerifiedRounded,
  ShieldRounded, PersonRounded, ManageAccountsRounded, BlockRounded,
  EmailRounded, AutoAwesomeRounded,
} from '@mui/icons-material';
import { useTheme, alpha } from '@mui/material/styles';
import { mockUsers } from '../data/mockData';
import GlassCard from '../components/common/GlassCard';
import GradientText from '../components/common/GradientText';
import type { UserRole } from '../store/appStore';

const roleConfig: Record<UserRole, { label: string; color: string; icon: React.ReactNode }> = {
  super_admin: {
    label: 'Super Admin',
    color: '#6C63FF',
    icon: <ShieldRounded sx={{ fontSize: 12 }} />,
  },
  admin: {
    label: 'Admin',
    color: '#00C9FF',
    icon: <ManageAccountsRounded sx={{ fontSize: 12 }} />,
  },
  user: {
    label: 'User',
    color: '#00E5A0',
    icon: <PersonRounded sx={{ fontSize: 12 }} />,
  },
};

const UserCard: React.FC<{ user: typeof mockUsers[0] }> = ({ user }) => {
  const theme = useTheme();
  const rc = roleConfig[user.role];

  return (
    <GlassCard sx={{ p: 2.5 }} intensity="low">
      <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2, mb: 2 }}>
        <Box sx={{ position: 'relative' }}>
          <Avatar src={user.avatar} sx={{ width: 52, height: 52 }} />
          {user.verified && (
            <Box sx={{
              position: 'absolute', bottom: -2, right: -2,
              width: 18, height: 18, borderRadius: '50%',
              background: 'linear-gradient(135deg, #6C63FF, #00C9FF)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              border: `2px solid ${theme.palette.background.default}`,
            }}>
              <VerifiedRounded sx={{ fontSize: 10, color: '#fff' }} />
            </Box>
          )}
        </Box>
        <Box sx={{ flex: 1, minWidth: 0 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <Box>
              <Typography variant="body2" sx={{ fontWeight: 700 }}>{user.displayName}</Typography>
              <Typography variant="caption" color="text.secondary">@{user.username}</Typography>
            </Box>
            <IconButton size="small" sx={{ color: theme.palette.text.secondary }}>
              <MoreVertRounded sx={{ fontSize: 18 }} />
            </IconButton>
          </Box>
        </Box>
      </Box>

      <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 1.5, lineHeight: 1.5 }}>
        {user.bio}
      </Typography>

      {/* Stats */}
      <Box sx={{
        display: 'flex', gap: 1.5, mb: 2,
        p: 1.5, borderRadius: '12px',
        background: alpha(theme.palette.primary.main, 0.04),
      }}>
        {[
          { label: 'Posts', value: user.posts.toLocaleString() },
          { label: 'Followers', value: `${(user.followers / 1000).toFixed(0)}K` },
          { label: 'AI Score', value: `${user.aiScore}` },
        ].map(s => (
          <Box key={s.label} sx={{ flex: 1, textAlign: 'center' }}>
            <Typography variant="body2" sx={{ fontWeight: 800, fontSize: '0.9rem', fontFamily: '"Space Grotesk"' }}>
              {s.value}
            </Typography>
            <Typography variant="caption" color="text.secondary" sx={{ fontSize: '0.65rem' }}>
              {s.label}
            </Typography>
          </Box>
        ))}
      </Box>

      {/* Role & Actions */}
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 1 }}>
        <Chip
          label={rc.label}
          size="small"
          icon={rc.icon as any}
          sx={{
            height: 24, fontSize: '0.7rem', fontWeight: 700,
            background: `linear-gradient(135deg, ${alpha(rc.color, 0.2)}, ${alpha(rc.color, 0.1)})`,
            color: rc.color,
            border: `1px solid ${alpha(rc.color, 0.35)}`,
            '& .MuiChip-label': { pl: 0.5 },
          }}
        />
        <Box sx={{ display: 'flex', gap: 0.5 }}>
          <Tooltip title="Send Email">
            <IconButton size="small" sx={{ color: theme.palette.primary.main, background: alpha(theme.palette.primary.main, 0.06) }}>
              <EmailRounded sx={{ fontSize: 16 }} />
            </IconButton>
          </Tooltip>
          <Tooltip title="Manage Permissions">
            <IconButton size="small" sx={{ color: '#FFB800', background: alpha('#FFB800', 0.06) }}>
              <ManageAccountsRounded sx={{ fontSize: 16 }} />
            </IconButton>
          </Tooltip>
          <Tooltip title="Block User">
            <IconButton size="small" sx={{ color: theme.palette.error.main, background: alpha(theme.palette.error.main, 0.06) }}>
              <BlockRounded sx={{ fontSize: 16 }} />
            </IconButton>
          </Tooltip>
        </Box>
      </Box>

      {/* AI Score bar */}
      <Box sx={{ mt: 1.5 }}>
        <Box sx={{
          height: 4, borderRadius: 2,
          background: alpha(theme.palette.divider, 0.3),
          position: 'relative', overflow: 'hidden',
        }}>
          <Box sx={{
            height: '100%', borderRadius: 2,
            width: `${user.aiScore}%`,
            background: user.aiScore >= 95
              ? 'linear-gradient(90deg, #00E5A0, #00C9FF)'
              : user.aiScore >= 85
                ? 'linear-gradient(90deg, #6C63FF, #00C9FF)'
                : 'linear-gradient(90deg, #FFB800, #FF6B9D)',
          }} />
        </Box>
      </Box>
    </GlassCard>
  );
};

const UsersPage: React.FC = () => {
  const theme = useTheme();
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState<UserRole | null>(null);

  const filtered = mockUsers.filter(u => {
    const matchSearch = !search ||
      u.displayName.toLowerCase().includes(search.toLowerCase()) ||
      u.username.toLowerCase().includes(search.toLowerCase());
    const matchRole = !roleFilter || u.role === roleFilter;
    return matchSearch && matchRole;
  });

  return (
    <Box sx={{ maxWidth: 1100, mx: 'auto' }}>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3, flexWrap: 'wrap', gap: 2 }}>
        <Box>
          <GradientText variant="h5" sx={{ fontWeight: 800 }}>User Management</GradientText>
          <Typography variant="body2" color="text.secondary">
            Role-based access control · {mockUsers.length} platform users
          </Typography>
        </Box>
        <Button startIcon={<PersonAddRounded />} variant="contained" sx={{ borderRadius: '12px' }}>
          Invite User
        </Button>
      </Box>

      {/* Stats */}
      <Box sx={{ display: 'flex', gap: 2, mb: 3, flexWrap: 'wrap' }}>
        {[
          { label: 'Total Users', value: mockUsers.length, color: theme.palette.primary.main },
          { label: 'Super Admins', value: mockUsers.filter(u => u.role === 'super_admin').length, color: '#6C63FF' },
          { label: 'Admins', value: mockUsers.filter(u => u.role === 'admin').length, color: '#00C9FF' },
          { label: 'Users', value: mockUsers.filter(u => u.role === 'user').length, color: '#00E5A0' },
          { label: 'Verified', value: mockUsers.filter(u => u.verified).length, color: '#FFB800' },
        ].map(s => (
          <GlassCard key={s.label} sx={{ p: 2, flex: 1, minWidth: 100, textAlign: 'center' }} intensity="low">
            <Typography variant="h5" sx={{ fontWeight: 800, color: s.color, fontFamily: '"Space Grotesk"' }}>
              {s.value}
            </Typography>
            <Typography variant="caption" color="text.secondary">{s.label}</Typography>
          </GlassCard>
        ))}
      </Box>

      {/* Filters */}
      <GlassCard sx={{ p: 2, mb: 3 }} hover={false} intensity="low">
        <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', alignItems: 'center' }}>
          <TextField
            size="small"
            placeholder="Search users..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            sx={{ flex: 1, minWidth: 200 }}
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
          <Box sx={{ display: 'flex', gap: 0.75 }}>
            {[null, 'super_admin', 'admin', 'user'].map(role => (
              <Chip
                key={role || 'all'}
                label={role ? roleConfig[role as UserRole].label : 'All Roles'}
                onClick={() => setRoleFilter(roleFilter === role ? null : role as UserRole)}
                size="small"
                sx={{
                  cursor: 'pointer', fontWeight: 600,
                  background: roleFilter === role
                    ? alpha(role ? roleConfig[role as UserRole].color : theme.palette.primary.main, 0.2)
                    : alpha(theme.palette.divider, 0.5),
                  color: roleFilter === role
                    ? (role ? roleConfig[role as UserRole].color : theme.palette.primary.main)
                    : theme.palette.text.secondary,
                  border: roleFilter === role
                    ? `1px solid ${role ? roleConfig[role as UserRole].color : theme.palette.primary.main}`
                    : '1px solid transparent',
                }}
              />
            ))}
          </Box>
        </Box>
      </GlassCard>

      {/* AI Insight */}
      <GlassCard sx={{ p: 2, mb: 3, display: 'flex', alignItems: 'center', gap: 1.5 }} hover={false} intensity="low">
        <AutoAwesomeRounded sx={{ color: '#00C9FF', flexShrink: 0 }} />
        <Typography variant="caption" color="text.secondary">
          <strong style={{ color: '#00C9FF' }}>AI Insight:</strong> 3 users have AI scores above 95 — consider promoting them to Community Leaders. @nova_ai has the highest engagement rate at 99/100.
        </Typography>
      </GlassCard>

      {/* Users Grid */}
      <Grid container spacing={2}>
        {filtered.map(user => (
          <Grid size={{ xs: 12, sm: 6, lg: 4 }} key={user.id}>
            <UserCard user={user} />
          </Grid>
        ))}
      </Grid>

      {filtered.length === 0 && (
        <GlassCard sx={{ py: 6, textAlign: 'center' }} hover={false}>
          <Typography color="text.secondary">No users found</Typography>
        </GlassCard>
      )}
    </Box>
  );
};

export default UsersPage;
