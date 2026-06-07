import React from 'react';
import { Skeleton, Box } from '@mui/material';
import { useTheme, alpha } from '@mui/material/styles';

interface SkeletonLoaderProps {
  type: 'post' | 'profile' | 'notification' | 'card' | 'table-row' | 'message';
  count?: number;
}

const PostSkeleton: React.FC = () => {
  const theme = useTheme();
  return (
    <Box sx={{
      p: 3, borderRadius: '20px', mb: 2,
      background: alpha(theme.palette.background.paper, 0.5),
      border: `1px solid ${alpha(theme.palette.divider, 0.5)}`,
    }}>
      <Box sx={{ display: 'flex', gap: 2, alignItems: 'flex-start' }}>
        <Skeleton variant="circular" width={48} height={48} sx={{ flexShrink: 0 }} />
        <Box sx={{ flex: 1 }}>
          <Box sx={{ display: 'flex', gap: 1, mb: 1 }}>
            <Skeleton variant="text" width={120} height={20} />
            <Skeleton variant="text" width={80} height={20} />
          </Box>
          <Skeleton variant="text" width="100%" height={16} />
          <Skeleton variant="text" width="90%" height={16} />
          <Skeleton variant="text" width="75%" height={16} />
          <Box sx={{ display: 'flex', gap: 3, mt: 2 }}>
            <Skeleton variant="text" width={40} height={16} />
            <Skeleton variant="text" width={40} height={16} />
            <Skeleton variant="text" width={40} height={16} />
            <Skeleton variant="text" width={40} height={16} />
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

const ProfileSkeleton: React.FC = () => (
  <Box sx={{ p: 3 }}>
    <Skeleton variant="rectangular" width="100%" height={120} sx={{ borderRadius: 2, mb: 2 }} />
    <Skeleton variant="circular" width={80} height={80} sx={{ mb: 2 }} />
    <Skeleton variant="text" width={160} height={28} />
    <Skeleton variant="text" width={120} height={20} />
    <Skeleton variant="text" width="100%" height={16} />
    <Skeleton variant="text" width="80%" height={16} />
  </Box>
);

const NotificationSkeleton: React.FC = () => (
  <Box sx={{ display: 'flex', gap: 2, p: 2, alignItems: 'center' }}>
    <Skeleton variant="circular" width={40} height={40} sx={{ flexShrink: 0 }} />
    <Box sx={{ flex: 1 }}>
      <Skeleton variant="text" width={140} height={18} />
      <Skeleton variant="text" width="90%" height={14} />
    </Box>
    <Skeleton variant="text" width={40} height={14} />
  </Box>
);

const CardSkeleton: React.FC = () => (
  <Box sx={{ p: 3, borderRadius: '20px' }}>
    <Skeleton variant="rectangular" width={40} height={40} sx={{ borderRadius: 2, mb: 2 }} />
    <Skeleton variant="text" width={80} height={32} />
    <Skeleton variant="text" width={120} height={16} />
  </Box>
);

const TableRowSkeleton: React.FC = () => (
  <Box sx={{ display: 'flex', gap: 2, px: 2, py: 1.5, alignItems: 'center' }}>
    <Skeleton variant="circular" width={32} height={32} />
    <Skeleton variant="text" width={120} height={16} />
    <Skeleton variant="text" width={80} height={16} />
    <Skeleton variant="text" width={60} height={16} />
    <Skeleton variant="rounded" width={70} height={24} sx={{ borderRadius: 3 }} />
  </Box>
);

const MessageSkeleton: React.FC = () => (
  <Box sx={{ display: 'flex', gap: 1.5, p: 1.5 }}>
    <Skeleton variant="circular" width={36} height={36} sx={{ flexShrink: 0 }} />
    <Box sx={{ flex: 1 }}>
      <Skeleton variant="text" width={100} height={14} />
      <Skeleton variant="rounded" width="70%" height={36} sx={{ borderRadius: 2, mt: 0.5 }} />
    </Box>
  </Box>
);

const SkeletonLoader: React.FC<SkeletonLoaderProps> = ({ type, count = 3 }) => {
  const items = Array.from({ length: count });
  const componentMap: Record<string, React.FC> = {
    post: PostSkeleton,
    profile: ProfileSkeleton,
    notification: NotificationSkeleton,
    card: CardSkeleton,
    'table-row': TableRowSkeleton,
    message: MessageSkeleton,
  };
  const Component = componentMap[type] || PostSkeleton;
  return <>{items.map((_, i) => <Component key={i} />)}</>;
};

export default SkeletonLoader;
