import React, { useState } from 'react';
import {
  AppBar, Toolbar, Box, IconButton, Typography, InputBase, Avatar,
  Badge, Tooltip, Menu, MenuItem, Divider, Chip, Switch,
} from '@mui/material';
import {
  SearchRounded, NotificationsRounded, DarkModeRounded, LightModeRounded,
  MenuRounded, SmartToyRounded, SettingsRounded, LogoutRounded,
  PersonRounded, AdminPanelSettingsRounded,
} from '@mui/icons-material';
import { useTheme, alpha } from '@mui/material/styles';
import { useAppStore } from '../../store/appStore';

interface TopbarProps {
  onMobileMenuToggle: () => void;
}

const Topbar: React.FC<TopbarProps> = ({ onMobileMenuToggle }) => {
  const theme = useTheme();
  const { themeMode, toggleTheme, currentUser, unreadCount, setCurrentPage, setAiChatOpen, aiChatOpen, updateUserRole } = useAppStore();
  const [searchFocused, setSearchFocused] = useState(false);
  const [searchValue, setSearchValue] = useState('');
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const isDark = themeMode === 'dark';

  const handleProfileOpen = (e: React.MouseEvent<HTMLElement>) => setAnchorEl(e.currentTarget);
  const handleProfileClose = () => setAnchorEl(null);

  const roleColors = {
    super_admin: 'linear-gradient(135deg, #6C63FF, #FF6B9D)',
    admin: 'linear-gradient(135deg, #00C9FF, #6C63FF)',
    user: 'linear-gradient(135deg, #00E5A0, #00C9FF)',
  };

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        background: isDark
          ? 'rgba(5,5,16,0.85)'
          : 'rgba(248,248,255,0.85)',
        borderBottom: `1px solid ${alpha(theme.palette.divider, 0.5)}`,
        zIndex: theme.zIndex.appBar,
      }}
    >
      <Toolbar sx={{ px: { xs: 2, md: 3 }, gap: 2, minHeight: { xs: 60, sm: 64 } }}>
        {/* Mobile Menu Toggle */}
        <IconButton
          onClick={onMobileMenuToggle}
          sx={{ display: { lg: 'none' }, color: theme.palette.text.secondary }}
        >
          <MenuRounded />
        </IconButton>

        {/* Search Bar */}
        <Box sx={{
          flex: 1, maxWidth: 480,
          display: 'flex', alignItems: 'center',
          background: searchFocused
            ? alpha(theme.palette.primary.main, isDark ? 0.1 : 0.06)
            : isDark ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.04)',
          borderRadius: '14px',
          px: 2, py: 0.75,
          border: `1px solid ${searchFocused
            ? alpha(theme.palette.primary.main, 0.4)
            : alpha(theme.palette.divider, 0.5)}`,
          transition: 'all 0.25s ease',
          boxShadow: searchFocused ? `0 0 0 3px ${alpha(theme.palette.primary.main, 0.1)}` : 'none',
        }}>
          <SearchRounded sx={{ color: searchFocused ? theme.palette.primary.main : theme.palette.text.disabled, mr: 1, fontSize: 20 }} />
          <InputBase
            placeholder="Search NexusAI…"
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            onFocus={() => setSearchFocused(true)}
            onBlur={() => setSearchFocused(false)}
            sx={{
              flex: 1,
              '& input': {
                fontSize: '0.9rem',
                fontFamily: '"Inter", sans-serif',
                color: theme.palette.text.primary,
                '&::placeholder': { color: theme.palette.text.disabled, opacity: 1 },
              },
            }}
          />
          {searchValue && (
            <Chip
              label="⌘K"
              size="small"
              sx={{
                height: 20, fontSize: '0.65rem',
                background: alpha(theme.palette.primary.main, 0.1),
                color: theme.palette.primary.main,
                border: `1px solid ${alpha(theme.palette.primary.main, 0.2)}`,
              }}
            />
          )}
        </Box>

        <Box sx={{ flex: 1 }} />

        {/* AI Toggle */}
        <Tooltip title="AI Assistant">
          <IconButton
            onClick={() => setAiChatOpen(!aiChatOpen)}
            sx={{
              background: aiChatOpen
                ? 'linear-gradient(135deg, rgba(108,99,255,0.2), rgba(255,107,157,0.1))'
                : alpha(theme.palette.primary.main, 0.06),
              border: `1px solid ${alpha(theme.palette.primary.main, aiChatOpen ? 0.4 : 0.1)}`,
              color: theme.palette.primary.main,
              '&:hover': { background: alpha(theme.palette.primary.main, 0.15) },
            }}
          >
            <SmartToyRounded sx={{
              filter: aiChatOpen ? `drop-shadow(0 0 6px ${alpha(theme.palette.primary.main, 0.8)})` : 'none',
              transition: 'filter 0.3s ease',
            }} />
          </IconButton>
        </Tooltip>

        {/* Theme Toggle */}
        <Tooltip title={`Switch to ${isDark ? 'Light' : 'Dark'} Mode`}>
          <IconButton
            onClick={toggleTheme}
            sx={{
              background: alpha(theme.palette.primary.main, 0.06),
              color: isDark ? '#FFB800' : theme.palette.primary.main,
              '&:hover': { background: alpha(theme.palette.primary.main, 0.12) },
            }}
          >
            {isDark ? <LightModeRounded /> : <DarkModeRounded />}
          </IconButton>
        </Tooltip>

        {/* Notifications */}
        <Tooltip title="Notifications">
          <IconButton
            onClick={() => setCurrentPage('notifications')}
            sx={{
              background: alpha(theme.palette.primary.main, 0.06),
              color: theme.palette.text.secondary,
              '&:hover': { background: alpha(theme.palette.primary.main, 0.12) },
            }}
          >
            <Badge badgeContent={unreadCount} color="error" max={9}>
              <NotificationsRounded />
            </Badge>
          </IconButton>
        </Tooltip>

        {/* Profile Menu */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, cursor: 'pointer' }}
          onClick={handleProfileOpen}>
          <Avatar src={currentUser.avatar} sx={{ width: 36, height: 36 }} />
          <Box sx={{ display: { xs: 'none', sm: 'block' } }}>
            <Typography variant="body2" sx={{ fontWeight: 700, lineHeight: 1.2 }}>
              {currentUser.displayName}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              {currentUser.role.replace('_', ' ')}
            </Typography>
          </Box>
        </Box>

        <Menu
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          onClose={handleProfileClose}
          slotProps={{
            paper: {
              sx: {
                mt: 1.5, minWidth: 220,
                backdropFilter: 'blur(20px)',
                border: `1px solid ${alpha(theme.palette.divider, 0.5)}`,
              },
            },
          }}
          transformOrigin={{ horizontal: 'right', vertical: 'top' }}
          anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
        >
          <Box sx={{ px: 2, py: 1.5 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <Avatar src={currentUser.avatar} sx={{ width: 44, height: 44 }} />
              <Box>
                <Typography variant="body2" sx={{ fontWeight: 700 }}>{currentUser.displayName}</Typography>
                <Typography variant="caption" color="text.secondary">@{currentUser.username}</Typography>
              </Box>
            </Box>
            <Chip
              label={currentUser.role.replace('_', ' ').toUpperCase()}
              size="small"
              sx={{
                mt: 1.5, fontWeight: 700, fontSize: '0.7rem',
                background: roleColors[currentUser.role],
                color: '#fff',
              }}
            />
          </Box>
          <Divider sx={{ borderColor: alpha(theme.palette.divider, 0.5) }} />

          {/* Role Switcher for demo */}
          <Box sx={{ px: 2, py: 1 }}>
            <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>DEMO ROLE SWITCH</Typography>
            {(['super_admin', 'admin', 'user'] as const).map(role => (
              <MenuItem
                key={role}
                selected={currentUser.role === role}
                onClick={() => { updateUserRole(role); handleProfileClose(); }}
                sx={{ borderRadius: 2, mb: 0.5, px: 1.5, py: 0.75 }}
              >
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Box sx={{
                    width: 8, height: 8, borderRadius: '50%',
                    background: roleColors[role],
                  }} />
                  <Typography variant="body2" sx={{ fontWeight: currentUser.role === role ? 700 : 400 }}>
                    {role.replace('_', ' ')}
                  </Typography>
                </Box>
              </MenuItem>
            ))}
          </Box>

          <Divider sx={{ borderColor: alpha(theme.palette.divider, 0.5) }} />

          <Box sx={{ display: 'flex', alignItems: 'center', px: 2, py: 1 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              {isDark ? <DarkModeRounded fontSize="small" /> : <LightModeRounded fontSize="small" />}
              <Typography variant="body2">Dark Mode</Typography>
            </Box>
            <Switch
              checked={isDark}
              onChange={toggleTheme}
              size="small"
              sx={{ ml: 'auto' }}
            />
          </Box>

          <MenuItem onClick={() => { setCurrentPage('profile'); handleProfileClose(); }} sx={{ borderRadius: 2, mx: 1 }}>
            <PersonRounded sx={{ mr: 1.5, fontSize: 20 }} /> My Profile
          </MenuItem>
          <MenuItem onClick={() => { setCurrentPage('settings'); handleProfileClose(); }} sx={{ borderRadius: 2, mx: 1 }}>
            <SettingsRounded sx={{ mr: 1.5, fontSize: 20 }} /> Settings
          </MenuItem>
          {currentUser.role === 'super_admin' && (
            <MenuItem onClick={() => { setCurrentPage('admin'); handleProfileClose(); }} sx={{ borderRadius: 2, mx: 1 }}>
              <AdminPanelSettingsRounded sx={{ mr: 1.5, fontSize: 20 }} /> Admin Panel
            </MenuItem>
          )}
          <Divider sx={{ borderColor: alpha(theme.palette.divider, 0.5), my: 0.5 }} />
          <MenuItem sx={{ borderRadius: 2, mx: 1, mb: 1, color: theme.palette.error.main }}>
            <LogoutRounded sx={{ mr: 1.5, fontSize: 20 }} /> Sign Out
          </MenuItem>
        </Menu>
      </Toolbar>
    </AppBar>
  );
};

export default Topbar;
