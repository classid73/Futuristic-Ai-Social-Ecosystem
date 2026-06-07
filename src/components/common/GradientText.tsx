import React from 'react';
import { Typography, TypographyProps } from '@mui/material';

interface GradientTextProps extends TypographyProps {
  gradient?: string;
  children: React.ReactNode;
}

const GradientText: React.FC<GradientTextProps> = ({
  gradient = 'linear-gradient(135deg, #6C63FF 0%, #FF6B9D 50%, #00C9FF 100%)',
  children,
  sx,
  ...props
}) => {
  return (
    <Typography
      sx={{
        background: gradient,
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        backgroundClip: 'text',
        display: 'inline-block',
        ...sx,
      }}
      {...props}
    >
      {children}
    </Typography>
  );
};

export default GradientText;
