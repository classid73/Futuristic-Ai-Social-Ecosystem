import React from 'react';
import { Box, BoxProps } from '@mui/material';
import { useTheme, alpha } from '@mui/material/styles';

interface GlassCardProps extends BoxProps {
  glow?: boolean;
  glowColor?: string;
  intensity?: 'low' | 'medium' | 'high';
  hover?: boolean;
  children: React.ReactNode;
}

const GlassCard: React.FC<GlassCardProps> = ({
  glow = false,
  glowColor,
  intensity = 'medium',
  hover = true,
  children,
  sx,
  ...props
}) => {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const color = glowColor || theme.palette.primary.main;

  const intensityMap = {
    low: { blur: '10px', opacity: 0.04, border: 0.06 },
    medium: { blur: '20px', opacity: 0.07, border: 0.1 },
    high: { blur: '30px', opacity: 0.12, border: 0.15 },
  };

  const cfg = intensityMap[intensity];

  return (
    <Box
      sx={{
        backdropFilter: `blur(${cfg.blur})`,
        WebkitBackdropFilter: `blur(${cfg.blur})`,
        background: isDark
          ? `linear-gradient(135deg, rgba(13,13,26,${0.7 + cfg.opacity}) 0%, rgba(20,10,40,${0.5 + cfg.opacity}) 100%)`
          : `linear-gradient(135deg, rgba(255,255,255,${0.7 + cfg.opacity * 2}) 0%, rgba(240,240,255,${0.6 + cfg.opacity}) 100%)`,
        border: `1px solid ${alpha(isDark ? '#ffffff' : color, cfg.border)}`,
        borderRadius: '20px',
        position: 'relative',
        overflow: 'hidden',
        transition: 'all 0.35s cubic-bezier(0.4, 0, 0.2, 1)',
        ...(glow && {
          boxShadow: `0 0 30px ${alpha(color, 0.2)}, 0 8px 40px ${alpha(color, 0.1)}`,
        }),
        ...(hover && {
          '&:hover': {
            transform: 'translateY(-3px)',
            borderColor: alpha(color, 0.3),
            boxShadow: glow
              ? `0 0 50px ${alpha(color, 0.35)}, 0 20px 60px ${alpha(color, 0.2)}`
              : `0 20px 60px ${alpha(color, 0.15)}`,
          },
        }),
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '1px',
          background: `linear-gradient(90deg, transparent, ${alpha(color, 0.3)}, transparent)`,
          pointerEvents: 'none',
        },
        ...sx,
      }}
      {...props}
    >
      {children}
    </Box>
  );
};

export default GlassCard;
