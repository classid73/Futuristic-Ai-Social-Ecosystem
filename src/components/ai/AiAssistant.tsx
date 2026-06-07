import React, { useState, useRef, useEffect } from 'react';
import {
  Box, Typography, TextField, IconButton, Avatar, Chip,
  Slide, Paper,
} from '@mui/material';
import {
  CloseRounded, SendRounded, SmartToyRounded,
  AutoAwesomeRounded, ContentCopyRounded, RefreshRounded,
} from '@mui/icons-material';
import { useTheme, alpha } from '@mui/material/styles';
import { useAppStore } from '../../store/appStore';


const quickPrompts = [
  '📝 Write a viral post about AI trends',
  '📊 Analyze my engagement metrics',
  '🔮 Predict trending topics this week',
  '✍️ Improve my last post\'s copy',
  '🎯 Suggest content strategy',
  '🔬 Summarize my top posts',
];

const aiResponses: Record<string, string> = {
  default: `Great question! Based on my analysis of your profile and current trends, here are my recommendations:

**📊 Key Insights:**
• Your AI/Tech content generates 3.2x more engagement
• Thursday posts perform 28% better than average
• Short-form content (under 200 chars) has 45% higher repost rate

**🎯 Action Items:**
1. Post about quantum computing (trending +234% this week)
2. Engage with @tech_oracle's viral thread
3. Use more data-backed claims (trust factor +67%)

Would you like me to draft a post based on these insights? 🚀`,
  viral: `Here's a viral-optimized post for you:

---
🧠 **Breaking: The AI Renaissance is here.**

3 predictions that will reshape everything by 2026:

1. AI will write 60% of all code (already at 40%)
2. Neural interfaces will make keyboards obsolete  
3. Personalized AI will know you better than you know yourself

The question isn't IF this happens — it's whether YOU'RE ready.

Are you building with AI or being disrupted by it? 💭

#FutureTech #AI #Innovation
---

*Estimated reach: 2.4M · Predicted engagement: 98th percentile* ✨`,
  analyze: `📊 **Engagement Analysis — Last 30 Days**

**Performance Summary:**
• Total impressions: 5.2M (+28% MoM)
• Average engagement rate: 8.7% (Industry avg: 2.1%)
• Viral posts: 4 (threshold: >100K impressions)
• AI Score: 98/100 🏆

**Top Performing Content:**
1. NexusAI milestone post — 12M views
2. Quantum computing thread — 4.8M views  
3. AI Ethics piece — 3.2M views

**Recommendation:** Post more multi-part threads. Your thread completion rate is 78% vs 45% avg.`,
};

const getAiResponse = (input: string): string => {
  const lower = input.toLowerCase();
  if (lower.includes('viral') || lower.includes('write') || lower.includes('post')) return aiResponses.viral;
  if (lower.includes('analyz') || lower.includes('metric') || lower.includes('insight')) return aiResponses.analyze;
  return aiResponses.default;
};

const AiAssistant: React.FC = () => {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const { aiChatOpen, setAiChatOpen, aiMessages, addAiMessage } = useAppStore();
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [aiMessages]);

  const handleSend = (text?: string) => {
    const msg = text || input.trim();
    if (!msg) return;
    addAiMessage('user', msg);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      addAiMessage('assistant', getAiResponse(msg));
      setIsTyping(false);
    }, 1500 + Math.random() * 800);
  };

  if (!aiChatOpen) return null;

  return (
    <Slide direction="up" in={aiChatOpen} mountOnEnter unmountOnExit>
      <Paper
        elevation={0}
        sx={{
          position: 'fixed',
          bottom: 24, right: 24,
          width: { xs: 'calc(100vw - 48px)', sm: 420 },
          height: { xs: 'calc(100vh - 100px)', sm: 600 },
          zIndex: 9999,
          display: 'flex', flexDirection: 'column',
          backdropFilter: 'blur(30px)',
          background: isDark
            ? 'rgba(8,8,20,0.97)'
            : 'rgba(255,255,255,0.97)',
          border: `1px solid ${alpha(theme.palette.primary.main, 0.25)}`,
          borderRadius: '24px',
          overflow: 'hidden',
          boxShadow: `0 30px 80px ${alpha(theme.palette.primary.main, 0.25)}, 0 0 0 1px ${alpha(theme.palette.primary.main, 0.1)}`,
        }}
      >
        {/* Header */}
        <Box sx={{
          p: 2.5,
          borderBottom: `1px solid ${alpha(theme.palette.divider, 0.4)}`,
          background: isDark
            ? 'linear-gradient(135deg, rgba(108,99,255,0.15), rgba(255,107,157,0.05))'
            : 'linear-gradient(135deg, rgba(108,99,255,0.05), rgba(255,107,157,0.03))',
          display: 'flex', alignItems: 'center', gap: 1.5,
        }}>
          <Box sx={{
            width: 44, height: 44, borderRadius: '14px',
            background: 'linear-gradient(135deg, #6C63FF, #FF6B9D)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 4px 20px rgba(108,99,255,0.4)',
            flexShrink: 0,
          }}>
            <SmartToyRounded sx={{ color: '#fff', fontSize: 22 }} />
          </Box>
          <Box sx={{ flex: 1 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Typography variant="body2" sx={{ fontWeight: 800, fontFamily: '"Space Grotesk"' }}>
                NexusAI Assistant
              </Typography>
              <Box sx={{
                width: 8, height: 8, borderRadius: '50%', background: '#00E5A0',
                boxShadow: '0 0 8px rgba(0,229,160,0.6)',
              }} />
            </Box>
            <Typography variant="caption" color="text.secondary">
              Powered by GPT-NexusV3 · Always thinking 🧠
            </Typography>
          </Box>
          <IconButton
            size="small"
            onClick={() => setAiChatOpen(false)}
            sx={{
              color: theme.palette.text.secondary,
              '&:hover': { color: theme.palette.text.primary, background: alpha(theme.palette.divider, 0.5) },
            }}
          >
            <CloseRounded />
          </IconButton>
        </Box>

        {/* Messages */}
        <Box sx={{ flex: 1, overflowY: 'auto', p: 2, display: 'flex', flexDirection: 'column', gap: 1.5 }}>
          {aiMessages.map((msg, i) => (
            <Box
              key={i}
              sx={{
                display: 'flex',
                justifyContent: msg.role === 'user' ? 'flex-end' : 'flex-start',
                gap: 1,
              }}
            >
              {msg.role === 'assistant' && (
                <Avatar
                  sx={{
                    width: 28, height: 28, flexShrink: 0,
                    background: 'linear-gradient(135deg, #6C63FF, #FF6B9D)',
                  }}
                >
                  <SmartToyRounded sx={{ fontSize: 14 }} />
                </Avatar>
              )}
              <Box
                sx={{
                  maxWidth: '85%',
                  px: 2, py: 1.5,
                  borderRadius: msg.role === 'user'
                    ? '18px 18px 4px 18px'
                    : '18px 18px 18px 4px',
                  background: msg.role === 'user'
                    ? 'linear-gradient(135deg, #6C63FF, #8B85FF)'
                    : isDark
                      ? alpha(theme.palette.background.paper, 0.8)
                      : alpha(theme.palette.grey[100], 0.9),
                  border: msg.role === 'assistant'
                    ? `1px solid ${alpha(theme.palette.divider, 0.5)}`
                    : 'none',
                  boxShadow: msg.role === 'user'
                    ? '0 4px 20px rgba(108,99,255,0.3)'
                    : 'none',
                }}
              >
                <Typography
                  variant="caption"
                  sx={{
                    lineHeight: 1.7,
                    color: msg.role === 'user' ? '#fff' : theme.palette.text.primary,
                    whiteSpace: 'pre-wrap',
                    fontFamily: '"Inter", sans-serif',
                    fontSize: '0.8rem',
                    '& strong': { fontWeight: 700 },
                  }}
                >
                  {msg.content}
                </Typography>
                {msg.role === 'assistant' && (
                  <Box sx={{ display: 'flex', gap: 0.5, mt: 1 }}>
                    <IconButton size="small" sx={{ p: 0.25, color: theme.palette.text.disabled, '&:hover': { color: theme.palette.primary.main } }}>
                      <ContentCopyRounded sx={{ fontSize: 12 }} />
                    </IconButton>
                    <IconButton size="small" sx={{ p: 0.25, color: theme.palette.text.disabled, '&:hover': { color: theme.palette.primary.main } }}>
                      <RefreshRounded sx={{ fontSize: 12 }} />
                    </IconButton>
                  </Box>
                )}
              </Box>
            </Box>
          ))}

          {isTyping && (
            <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
              <Avatar
                sx={{
                  width: 28, height: 28,
                  background: 'linear-gradient(135deg, #6C63FF, #FF6B9D)',
                }}
              >
                <SmartToyRounded sx={{ fontSize: 14 }} />
              </Avatar>
              <Box sx={{
                px: 2, py: 1.5, borderRadius: '18px 18px 18px 4px',
                background: isDark ? alpha(theme.palette.background.paper, 0.8) : alpha(theme.palette.grey[100], 0.9),
                border: `1px solid ${alpha(theme.palette.divider, 0.5)}`,
                display: 'flex', gap: 0.5, alignItems: 'center',
              }}>
                {[0, 1, 2].map(i => (
                  <Box key={i} sx={{
                    width: 6, height: 6, borderRadius: '50%',
                    background: theme.palette.primary.main,
                    animation: 'pulse 1.2s ease-in-out infinite',
                    animationDelay: `${i * 0.2}s`,
                    '@keyframes pulse': {
                      '0%, 100%': { opacity: 0.3, transform: 'scale(0.8)' },
                      '50%': { opacity: 1, transform: 'scale(1.2)' },
                    },
                  }} />
                ))}
              </Box>
            </Box>
          )}

          <div ref={messagesEndRef} />
        </Box>

        {/* Quick Prompts */}
        <Box sx={{ px: 2, pb: 1 }}>
          <Box sx={{ display: 'flex', gap: 0.75, overflowX: 'auto', pb: 0.5 }}>
            {quickPrompts.map(prompt => (
              <Chip
                key={prompt}
                label={prompt}
                size="small"
                onClick={() => handleSend(prompt.slice(2).trim())}
                sx={{
                  cursor: 'pointer', fontSize: '0.72rem', whiteSpace: 'nowrap',
                  background: alpha(theme.palette.primary.main, 0.08),
                  color: theme.palette.primary.light,
                  border: `1px solid ${alpha(theme.palette.primary.main, 0.2)}`,
                  '&:hover': { background: alpha(theme.palette.primary.main, 0.15) },
                  flexShrink: 0,
                }}
              />
            ))}
          </Box>
        </Box>

        {/* Input */}
        <Box sx={{
          p: 2,
          borderTop: `1px solid ${alpha(theme.palette.divider, 0.4)}`,
          display: 'flex', gap: 1, alignItems: 'flex-end',
        }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mb: 0.5 }}>
            <AutoAwesomeRounded sx={{ fontSize: 16, color: theme.palette.primary.main }} />
          </Box>
          <TextField
            fullWidth
            multiline
            maxRows={3}
            placeholder="Ask NexusAI anything..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend(); } }}
            size="small"
            sx={{ flex: 1 }}
          />
          <IconButton
            onClick={() => handleSend()}
            disabled={!input.trim() || isTyping}
            sx={{
              background: input.trim() && !isTyping
                ? 'linear-gradient(135deg, #6C63FF, #8B85FF)'
                : alpha(theme.palette.action.disabled, 0.1),
              color: input.trim() && !isTyping ? '#fff' : theme.palette.text.disabled,
              boxShadow: input.trim() && !isTyping ? '0 4px 16px rgba(108,99,255,0.4)' : 'none',
              transition: 'all 0.25s ease',
              '&:hover': {
                background: input.trim() && !isTyping ? 'linear-gradient(135deg, #5A52E0, #7A74E8)' : undefined,
                transform: input.trim() && !isTyping ? 'translateY(-1px)' : 'none',
              },
              mb: 0.5,
            }}
          >
            <SendRounded />
          </IconButton>
        </Box>
      </Paper>
    </Slide>
  );
};

export default AiAssistant;
