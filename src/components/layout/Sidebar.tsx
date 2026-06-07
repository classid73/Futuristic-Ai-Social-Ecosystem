import React, { useState } from 'react';
import {
  Box, Drawer, List, ListItemButton, ListItemIcon, ListItemText,
  Avatar, Typography, Divider, Chip, Tooltip, IconButton, Badge,
} from '@mui/material';
import {
  HomeRounded, ExploreRounded, NotificationsRounded, MailRounded,
  BookmarkRounded, PersonRounded, AnalyticsRounded, CalendarMonthRounded,
  MedicationRounded, BiotechRounded, GroupsRounded, AdminPanelSettingsRounded,
  SmartToyRounded, KeyboardArrowLeftRounded, KeyboardArrowRightRounded,
  TrendingUpRounded, LocalHospitalRounded, SettingsRounded,
} from '@mui/icons-material';
import { useTheme, alpha } from '@mui/material/styles';
import { useAppStore } from '../../store/appStore';
import GradientText from '../common/GradientText';

const DRAWER_WIDTH = 260;
const DRAWER_COLLAPSED_WIDTH = 72;

interface NavItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  badge?: number;
  roles?: string[];
  dividerBefore?: boolean;
  gradient?: string;
}

const navItems: NavItem[] = [
  { id: 'home', label: 'Home Feed', icon: <HomeRounded />, gradient: 'linear-gradient(135deg, #6C63FF, #8B85FF)' },
  { id: 'explore', label: 'Explore & Trends', icon: <ExploreRounded /> },
  { id: 'notifications', label: 'Notifications', icon: <NotificationsRounded />, badge: 3 },
  { id: 'messages', label: 'Messages', icon: <MailRounded />, badge: 4 },
  { id: 'bookmarks', label: 'Bookmarks', icon: <BookmarkRounded /> },
  { id: 'profile', label: 'My Profile', icon: <PersonRounded /> },
  { id: 'analytics', label: 'AI Analytics', icon: <AnalyticsRounded />, dividerBefore: true, gradient: 'linear-gradient(135deg, #00C9FF, #6C63FF)' },
  { id: 'activity', label: 'Activity Timeline', icon: <TrendingUpRounded /> },
  { id: 'calendar', label: 'Calendar', icon: <CalendarMonthRounded /> },
  { id: 'patients', label: 'Patient Management', icon: <LocalHospitalRounded />, dividerBefore: true, roles: ['super_admin', 'admin'], gradient: 'linear-gradient(135deg, #00E5A0, #00C9FF)' },
  { id: 'medicine', label: 'Medicine Inventory', icon: <MedicationRounded />, roles: ['super_admin', 'admin'] },
  { id: 'lab', label: 'Lab Reports', icon: <BiotechRounded />, roles: ['super_admin', 'admin'] },
  { id: 'users', label: 'User Management', icon: <GroupsRounded />, dividerBefore: true, roles: ['super_admin', 'admin'], gradient: 'linear-gradient(135deg, #FF6B9D, #FF4D6A)' },
  { id: 'admin', label: 'Admin Panel', icon: <AdminPanelSettingsRounded />, roles: ['super_admin'] },
  { id: 'settings', label: 'Settings', icon: <SettingsRounded />, dividerBefore: true },
];

interface SidebarProps {
  mobileOpen: boolean;
  onMobileClose: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ mobileOpen, onMobileClose }) => {
  const theme = useTheme();
  const { currentPage, setCurrentPage, sidebarCollapsed, toggleSidebarCollapsed, currentUser, unreadCount, aiChatOpen, setAiChatOpen } = useAppStore();
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);

  const filteredNavItems = navItems.filter(item =>
    !item.roles || item.roles.includes(currentUser.role)
  );

  const notifItem = filteredNavItems.find(i => i.id === 'notifications');
  if (notifItem) notifItem.badge = unreadCount;

  const drawerContent = (collapsed: boolean) => (
    <Box sx={{
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      width: collapsed ? DRAWER_COLLAPSED_WIDTH : DRAWER_WIDTH,
      transition: 'width 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
      overflow: 'hidden',
    }}>
      {/* Logo */}
      <Box sx={{
        px: collapsed ? 1.5 : 3, py: 2.5,
        display: 'flex', alignItems: 'center',
        justifyContent: collapsed ? 'center' : 'space-between',
        minHeight: 72,
      }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
          <Box sx={{
            width: 38, height: 38, borderRadius: '12px',
            background: 'linear-gradient(135deg, #6C63FF, #FF6B9D)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 4px 20px rgba(108,99,255,0.4)',
            flexShrink: 0,
          }}>
            <SmartToyRounded sx={{ color: '#fff', fontSize: 20 }} />
          </Box>
          {!collapsed && (
            <GradientText variant="h6" sx={{ fontWeight: 800, letterSpacing: '-0.02em', whiteSpace: 'nowrap' }}>
              NexusAI
            </GradientText>
          )}
        </Box>
        {!collapsed && (
          <IconButton
            size="small"
            onClick={toggleSidebarCollapsed}
            sx={{
              width: 28, height: 28,
              background: alpha(theme.palette.primary.main, 0.1),
              '&:hover': { background: alpha(theme.palette.primary.main, 0.2) },
            }}
          >
            <KeyboardArrowLeftRounded fontSize="small" />
          </IconButton>
        )}
      </Box>

      {collapsed && (
        <Box sx={{ display: 'flex', justifyContent: 'center', mb: 1 }}>
          <IconButton size="small" onClick={toggleSidebarCollapsed}
            sx={{ background: alpha(theme.palette.primary.main, 0.1) }}>
            <KeyboardArrowRightRounded fontSize="small" />
          </IconButton>
        </Box>
      )}

      {/* Nav Items */}
      <List sx={{ flex: 1, overflowY: 'auto', overflowX: 'hidden', px: collapsed ? 0.5 : 1 }}>
        {filteredNavItems.map((item) => {
          const isActive = currentPage === item.id;
          const isHovered = hoveredItem === item.id;

          return (
            <React.Fragment key={item.id}>
              {item.dividerBefore && (
                <Divider sx={{ my: 1, mx: collapsed ? 0 : 1, borderColor: alpha(theme.palette.divider, 0.5) }} />
              )}
              <Tooltip title={collapsed ? item.label : ''} placement="right" arrow>
                <ListItemButton
                  selected={isActive}
                  onClick={() => { setCurrentPage(item.id); onMobileClose(); }}
                  onMouseEnter={() => setHoveredItem(item.id)}
                  onMouseLeave={() => setHoveredItem(null)}
                  sx={{
                    borderRadius: '14px',
                    mb: 0.5,
                    px: collapsed ? 1.5 : 2,
                    py: 1.2,
                    minHeight: 48,
                    justifyContent: collapsed ? 'center' : 'flex-start',
                    position: 'relative',
                    overflow: 'hidden',
                    '&.Mui-selected': {
                      background: item.gradient
                        ? `${item.gradient}22`
                        : alpha(theme.palette.primary.main, 0.12),
                      '& .MuiListItemIcon-root': { color: theme.palette.primary.main },
                      '&::before': {
                        content: '""', position: 'absolute', left: 0, top: '20%', bottom: '20%',
                        width: 3, borderRadius: '0 4px 4px 0',
                        background: item.gradient || theme.palette.primary.main,
                      },
                    },
                    '&:hover': {
                      background: alpha(theme.palette.primary.main, 0.08),
                    },
                  }}
                >
                  <ListItemIcon sx={{
                    minWidth: collapsed ? 0 : 36,
                    color: isActive
                      ? theme.palette.primary.main
                      : isHovered
                        ? theme.palette.primary.light
                        : theme.palette.text.secondary,
                    transition: 'color 0.2s ease',
                    justifyContent: 'center',
                  }}>
                    {item.badge && item.badge > 0 ? (
                      <Badge badgeContent={item.badge} color="error" max={9}>
                        {item.icon}
                      </Badge>
                    ) : item.icon}
                  </ListItemIcon>
                  {!collapsed && (
                    <ListItemText
                      primary={
                        <Typography sx={{
                          fontSize: '0.875rem',
                          fontWeight: isActive ? 700 : 500,
                          color: isActive ? theme.palette.text.primary : theme.palette.text.secondary,
                          fontFamily: '"Space Grotesk", sans-serif',
                          whiteSpace: 'nowrap',
                        }}>{item.label}</Typography>
                      }
                    />
                  )}
                  {!collapsed && item.badge && item.badge > 0 && (
                    <Chip
                      label={item.badge}
                      size="small"
                      sx={{
                        height: 20, fontSize: '0.7rem', fontWeight: 700,
                        background: 'linear-gradient(135deg, #FF6B9D, #FF4D6A)',
                        color: '#fff',
                        '& .MuiChip-label': { px: 1 },
                      }}
                    />
                  )}
                </ListItemButton>
              </Tooltip>
            </React.Fragment>
          );
        })}
      </List>

      {/* AI Assistant Button */}
      <Box sx={{ px: collapsed ? 0.5 : 1, pb: 1 }}>
        <Tooltip title={collapsed ? 'AI Assistant' : ''} placement="right">
          <ListItemButton
            onClick={() => setAiChatOpen(!aiChatOpen)}
            sx={{
              borderRadius: '14px',
              py: 1.2, px: collapsed ? 1.5 : 2,
              justifyContent: collapsed ? 'center' : 'flex-start',
              background: aiChatOpen
                ? 'linear-gradient(135deg, rgba(108,99,255,0.25), rgba(255,107,157,0.15))'
                : 'linear-gradient(135deg, rgba(108,99,255,0.1), rgba(255,107,157,0.05))',
              border: `1px solid ${alpha(theme.palette.primary.main, aiChatOpen ? 0.4 : 0.15)}`,
              '&:hover': {
                background: 'linear-gradient(135deg, rgba(108,99,255,0.2), rgba(255,107,157,0.1))',
              },
            }}
          >
            <ListItemIcon sx={{ minWidth: collapsed ? 0 : 36, justifyContent: 'center' }}>
              <SmartToyRounded sx={{
                color: theme.palette.primary.main,
                filter: `drop-shadow(0 0 6px ${alpha(theme.palette.primary.main, 0.6)})`,
              }} />
            </ListItemIcon>
            {!collapsed && (
              <ListItemText
                primary={
                  <Typography sx={{
                    fontSize: '0.875rem', fontWeight: 700,
                    background: 'linear-gradient(135deg, #6C63FF, #FF6B9D)',
                    WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
                    fontFamily: '"Space Grotesk", sans-serif',
                  }}>AI Assistant</Typography>
                }
              />
            )}
          </ListItemButton>
        </Tooltip>
      </Box>

      <Divider sx={{ borderColor: alpha(theme.palette.divider, 0.5) }} />

      {/* User Profile */}
      <Box sx={{
        p: collapsed ? 1 : 2,
        display: 'flex', alignItems: 'center',
        gap: collapsed ? 0 : 1.5,
        justifyContent: collapsed ? 'center' : 'flex-start',
        cursor: 'pointer',
        '&:hover': { background: alpha(theme.palette.primary.main, 0.05) },
        borderRadius: 2,
        m: 1,
      }}
        onClick={() => setCurrentPage('profile')}
      >
        <Box sx={{ position: 'relative' }}>
          <Avatar
            src={currentUser.avatar}
            sx={{ width: 38, height: 38, flexShrink: 0 }}
          />
          <Box sx={{
            position: 'absolute', bottom: 0, right: 0,
            width: 10, height: 10, borderRadius: '50%',
            background: '#00E5A0',
            border: `2px solid ${theme.palette.background.default}`,
          }} />
        </Box>
        {!collapsed && (
          <Box sx={{ overflow: 'hidden' }}>
            <Typography variant="body2" sx={{ fontWeight: 700, lineHeight: 1.2, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              {currentUser.displayName}
            </Typography>
            <Typography variant="caption" color="text.secondary" sx={{ whiteSpace: 'nowrap' }}>
              @{currentUser.username}
            </Typography>
          </Box>
        )}
        {!collapsed && (
          <Chip
            label={currentUser.role === 'super_admin' ? 'SA' : currentUser.role === 'admin' ? 'A' : 'U'}
            size="small"
            sx={{
              ml: 'auto', height: 20, fontSize: '0.65rem', fontWeight: 800,
              background: currentUser.role === 'super_admin'
                ? 'linear-gradient(135deg, #6C63FF, #FF6B9D)'
                : currentUser.role === 'admin'
                  ? 'linear-gradient(135deg, #00C9FF, #6C63FF)'
                  : 'linear-gradient(135deg, #00E5A0, #00C9FF)',
              color: '#fff',
              '& .MuiChip-label': { px: 1 },
            }}
          />
        )}
      </Box>
    </Box>
  );

  return (
    <>
      {/* Mobile Drawer */}
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={onMobileClose}
        ModalProps={{ keepMounted: true }}
        sx={{
          display: { xs: 'block', lg: 'none' },
          '& .MuiDrawer-paper': { width: DRAWER_WIDTH, boxSizing: 'border-box' },
        }}
      >
        {drawerContent(false)}
      </Drawer>

      {/* Desktop Drawer */}
      <Drawer
        variant="permanent"
        sx={{
          display: { xs: 'none', lg: 'flex' },
          width: sidebarCollapsed ? DRAWER_COLLAPSED_WIDTH : DRAWER_WIDTH,
          flexShrink: 0,
          transition: 'width 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          '& .MuiDrawer-paper': {
            width: sidebarCollapsed ? DRAWER_COLLAPSED_WIDTH : DRAWER_WIDTH,
            transition: 'width 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
            overflowX: 'hidden',
          },
        }}
      >
        {drawerContent(sidebarCollapsed)}
      </Drawer>
    </>
  );
};

export default Sidebar;
