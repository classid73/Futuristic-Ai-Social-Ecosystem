import React, { useState } from 'react';
import {
  Box, Avatar, TextField, Button, IconButton, Tooltip,
  Typography, LinearProgress, Divider,
} from '@mui/material';
import {
  ImageRounded, EmojiEmotionsRounded, AutoAwesomeRounded, SendRounded,
  PollRounded, GifBoxRounded, LocationOnRounded, ScheduleRounded,
} from '@mui/icons-material';
import { useTheme, alpha } from '@mui/material/styles';
import GlassCard from '../common/GlassCard';
import { useAppStore } from '../../store/appStore';

const MAX_CHARS = 500;

const aiSuggestions = [
  '🚀 Just discovered that quantum neural networks outperform classical models by 3x on NLP tasks...',
  '💡 The convergence of AI and biotechnology is creating a new paradigm in precision medicine...',
  '🔬 New research shows that distributed computing with AI can solve problems that would take...',
  '🌐 The next wave of the internet won\'t be Web3 — it\'ll be the Semantic Web powered by LLMs...',
];

const CreatePost: React.FC = () => {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const { currentUser } = useAppStore();
  const [content, setContent] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const [aiSuggestionIndex, setAiSuggestionIndex] = useState(0);
  const charsLeft = MAX_CHARS - content.length;
  const progress = (content.length / MAX_CHARS) * 100;

  const handleAiAssist = () => {
    setAiLoading(true);
    setTimeout(() => {
      setContent(aiSuggestions[aiSuggestionIndex % aiSuggestions.length]);
      setAiSuggestionIndex(i => i + 1);
      setAiLoading(false);
    }, 1200);
  };

  const progressColor = charsLeft <= 20 ? theme.palette.error.main
    : charsLeft <= 60 ? theme.palette.warning.main
    : theme.palette.primary.main;

  return (
    <GlassCard sx={{ p: { xs: 2, sm: 3 }, mb: 2 }} hover={false} intensity="low">
      <Box sx={{ display: 'flex', gap: 2, alignItems: 'flex-start' }}>
        <Avatar
          src={currentUser.avatar}
          sx={{ width: 48, height: 48, flexShrink: 0 }}
        />
        <Box sx={{ flex: 1 }}>
          <TextField
            fullWidth
            multiline
            minRows={3}
            placeholder="What's emerging in your AI-verse? Share your insights..."
            value={content}
            onChange={(e) => {
              if (e.target.value.length <= MAX_CHARS) setContent(e.target.value);
            }}
            variant="standard"
            slotProps={{
              input: {
                disableUnderline: true,
                sx: {
                  fontSize: '1rem',
                  fontFamily: '"Inter", sans-serif',
                  lineHeight: 1.6,
                  '& textarea': { resize: 'none' },
                },
              },
            }}
          />

          {aiLoading && (
            <Box sx={{ mt: 1 }}>
              <LinearProgress sx={{ borderRadius: 4 }} />
              <Typography variant="caption" color="text.secondary" sx={{ mt: 0.5, display: 'flex', alignItems: 'center', gap: 0.5 }}>
                <AutoAwesomeRounded sx={{ fontSize: 12 }} /> AI is crafting your post...
              </Typography>
            </Box>
          )}

          <Divider sx={{ my: 1.5, borderColor: alpha(theme.palette.divider, 0.5) }} />

          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 1 }}>
            {/* Media Actions */}
            <Box sx={{ display: 'flex', gap: 0.5 }}>
              {[
                { icon: <ImageRounded sx={{ fontSize: 20 }} />, title: 'Add Image' },
                { icon: <GifBoxRounded sx={{ fontSize: 20 }} />, title: 'Add GIF' },
                { icon: <PollRounded sx={{ fontSize: 20 }} />, title: 'Create Poll' },
                { icon: <EmojiEmotionsRounded sx={{ fontSize: 20 }} />, title: 'Add Emoji' },
                { icon: <LocationOnRounded sx={{ fontSize: 20 }} />, title: 'Add Location' },
                { icon: <ScheduleRounded sx={{ fontSize: 20 }} />, title: 'Schedule' },
              ].map(({ icon, title }) => (
                <Tooltip key={title} title={title}>
                  <IconButton
                    size="small"
                    sx={{
                      color: theme.palette.primary.main,
                      background: alpha(theme.palette.primary.main, 0.06),
                      '&:hover': {
                        background: alpha(theme.palette.primary.main, 0.12),
                        transform: 'translateY(-1px)',
                      },
                      transition: 'all 0.2s ease',
                    }}
                  >
                    {icon}
                  </IconButton>
                </Tooltip>
              ))}
            </Box>

            {/* Right Actions */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              {/* Character counter */}
              {content.length > 0 && (
                <Box sx={{ position: 'relative', width: 28, height: 28 }}>
                  <svg width="28" height="28" viewBox="0 0 28 28">
                    <circle
                      cx="14" cy="14" r="11"
                      fill="none"
                      stroke={alpha(theme.palette.divider, 0.3)}
                      strokeWidth="2"
                    />
                    <circle
                      cx="14" cy="14" r="11"
                      fill="none"
                      stroke={progressColor}
                      strokeWidth="2"
                      strokeDasharray={`${2 * Math.PI * 11}`}
                      strokeDashoffset={`${2 * Math.PI * 11 * (1 - progress / 100)}`}
                      strokeLinecap="round"
                      transform="rotate(-90 14 14)"
                    />
                  </svg>
                  {charsLeft <= 60 && (
                    <Typography
                      variant="caption"
                      sx={{
                        position: 'absolute', top: '50%', left: '50%',
                        transform: 'translate(-50%, -50%)',
                        fontSize: '0.6rem', fontWeight: 700,
                        color: progressColor, lineHeight: 1,
                      }}
                    >
                      {charsLeft}
                    </Typography>
                  )}
                </Box>
              )}

              <Divider orientation="vertical" flexItem sx={{ borderColor: alpha(theme.palette.divider, 0.5) }} />

              {/* AI Assist */}
              <Tooltip title="AI Writing Assistant">
                <Button
                  size="small"
                  startIcon={<AutoAwesomeRounded />}
                  onClick={handleAiAssist}
                  disabled={aiLoading}
                  sx={{
                    px: 1.5,
                    background: isDark
                      ? 'linear-gradient(135deg, rgba(0,201,255,0.1), rgba(108,99,255,0.1))'
                      : alpha('#00C9FF', 0.08),
                    color: '#00C9FF',
                    border: `1px solid ${alpha('#00C9FF', 0.25)}`,
                    borderRadius: '10px',
                    fontSize: '0.8rem',
                    '&:hover': { background: alpha('#00C9FF', 0.15) },
                  }}
                >
                  AI Write
                </Button>
              </Tooltip>

              {/* Post Button */}
              <Button
                variant="contained"
                endIcon={<SendRounded />}
                disabled={!content.trim() || content.length > MAX_CHARS}
                onClick={() => setContent('')}
                sx={{ px: 2.5, borderRadius: '12px' }}
              >
                Post
              </Button>
            </Box>
          </Box>
        </Box>
      </Box>
    </GlassCard>
  );
};

export default CreatePost;
