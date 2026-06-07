import React, { useState, useRef, useEffect } from 'react';
import {
  Box, Typography, Avatar, TextField, IconButton, InputAdornment,
  Chip, Badge,
} from '@mui/material';
import {
  SendRounded, SearchRounded, AutoAwesomeRounded, AttachFileRounded,
  EmojiEmotionsRounded, MoreVertRounded, VideoCallRounded, CallRounded,
} from '@mui/icons-material';
import { useTheme, alpha } from '@mui/material/styles';
import { mockConversations } from '../data/mockData';
import GlassCard from '../components/common/GlassCard';
import GradientText from '../components/common/GradientText';
import type { ChatConversation, Message } from '../store/appStore';

const MessagesPage: React.FC = () => {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const [selectedConv, setSelectedConv] = useState<ChatConversation>(mockConversations[0]);
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState<Message[]>(mockConversations[0].messages);
  const [searchQuery, setSearchQuery] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSelectConv = (conv: ChatConversation) => {
    setSelectedConv(conv);
    setMessages(conv.messages);
  };

  const handleSend = () => {
    if (!message.trim()) return;
    const newMsg: Message = {
      id: `m_${Date.now()}`,
      senderId: 'u1',
      receiverId: selectedConv.participant.id,
      content: message,
      timestamp: 'Just now',
      read: true,
      type: 'text',
    };
    setMessages(prev => [...prev, newMsg]);
    setMessage('');

    // Simulate AI reply
    setTimeout(() => {
      const aiReply: Message = {
        id: `m_ai_${Date.now()}`,
        senderId: selectedConv.participant.id,
        receiverId: 'u1',
        content: `Thanks for the message! I'll look into that right away. 🚀`,
        timestamp: 'Just now',
        read: true,
        type: 'text',
      };
      setMessages(prev => [...prev, aiReply]);
    }, 1500);
  };

  const filteredConvs = mockConversations.filter(c =>
    c.participant.displayName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <Box sx={{ display: 'flex', height: 'calc(100vh - 140px)', gap: 2, maxWidth: 1000, mx: 'auto' }}>
      {/* Conversations List */}
      <GlassCard
        sx={{ width: 300, flexShrink: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}
        hover={false}
        intensity="medium"
      >
        <Box sx={{ p: 2, borderBottom: `1px solid ${alpha(theme.palette.divider, 0.5)}` }}>
          <GradientText variant="h6" sx={{ fontWeight: 800, mb: 1.5 }}>Messages</GradientText>
          <TextField
            size="small"
            fullWidth
            placeholder="Search conversations..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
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
        </Box>

        <Box sx={{ flex: 1, overflowY: 'auto' }}>
          {filteredConvs.map((conv) => {
            const isSelected = selectedConv.id === conv.id;
            return (
              <Box
                key={conv.id}
                onClick={() => handleSelectConv(conv)}
                sx={{
                  display: 'flex', alignItems: 'center', gap: 1.5,
                  p: 2, cursor: 'pointer',
                  background: isSelected
                    ? alpha(theme.palette.primary.main, 0.1)
                    : 'transparent',
                  borderLeft: isSelected
                    ? `3px solid ${theme.palette.primary.main}`
                    : '3px solid transparent',
                  '&:hover': { background: alpha(theme.palette.primary.main, 0.06) },
                  transition: 'all 0.2s ease',
                }}
              >
                <Badge
                  badgeContent={conv.unread}
                  color="error"
                  overlap="circular"
                  sx={{ '& .MuiBadge-badge': { fontSize: '0.6rem', minWidth: 16, height: 16 } }}
                >
                  <Avatar src={conv.participant.avatar} sx={{ width: 44, height: 44 }} />
                </Badge>
                <Box sx={{ flex: 1, minWidth: 0 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Typography variant="body2" sx={{ fontWeight: conv.unread > 0 ? 700 : 500, fontSize: '0.85rem' }}>
                      {conv.participant.displayName}
                    </Typography>
                    <Typography variant="caption" color="text.disabled" sx={{ fontSize: '0.7rem' }}>
                      {conv.lastMessageTime}
                    </Typography>
                  </Box>
                  <Typography
                    variant="caption"
                    color={conv.unread > 0 ? 'text.primary' : 'text.secondary'}
                    sx={{
                      display: 'block', whiteSpace: 'nowrap',
                      overflow: 'hidden', textOverflow: 'ellipsis',
                      fontWeight: conv.unread > 0 ? 600 : 400,
                    }}
                  >
                    {conv.lastMessage}
                  </Typography>
                </Box>
              </Box>
            );
          })}
        </Box>
      </GlassCard>

      {/* Chat Window */}
      <GlassCard
        sx={{ flex: 1, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}
        hover={false}
        intensity="low"
      >
        {/* Chat Header */}
        <Box sx={{
          p: 2, borderBottom: `1px solid ${alpha(theme.palette.divider, 0.5)}`,
          display: 'flex', alignItems: 'center', gap: 1.5,
        }}>
          <Avatar src={selectedConv.participant.avatar} sx={{ width: 44, height: 44 }} />
          <Box sx={{ flex: 1 }}>
            <Typography variant="body2" sx={{ fontWeight: 700 }}>
              {selectedConv.participant.displayName}
            </Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
              <Box sx={{ width: 8, height: 8, borderRadius: '50%', background: '#00E5A0' }} />
              <Typography variant="caption" color="text.secondary">Online</Typography>
            </Box>
          </Box>
          <Box sx={{ display: 'flex', gap: 0.5 }}>
            <IconButton size="small" sx={{ color: theme.palette.text.secondary }}>
              <VideoCallRounded />
            </IconButton>
            <IconButton size="small" sx={{ color: theme.palette.text.secondary }}>
              <CallRounded />
            </IconButton>
            <IconButton size="small" sx={{ color: theme.palette.text.secondary }}>
              <MoreVertRounded />
            </IconButton>
          </Box>
        </Box>

        {/* Messages */}
        <Box sx={{
          flex: 1, overflowY: 'auto', p: 2,
          display: 'flex', flexDirection: 'column', gap: 1,
        }}>
          {messages.map((msg) => {
            const isMine = msg.senderId === 'u1';
            return (
              <Box
                key={msg.id}
                sx={{
                  display: 'flex',
                  justifyContent: isMine ? 'flex-end' : 'flex-start',
                  alignItems: 'flex-end',
                  gap: 1,
                }}
              >
                {!isMine && (
                  <Avatar src={selectedConv.participant.avatar} sx={{ width: 28, height: 28, flexShrink: 0 }} />
                )}
                <Box sx={{ maxWidth: '70%' }}>
                  <Box
                    sx={{
                      px: 2, py: 1.25,
                      borderRadius: isMine ? '18px 18px 4px 18px' : '18px 18px 18px 4px',
                      background: isMine
                        ? 'linear-gradient(135deg, #6C63FF, #8B85FF)'
                        : isDark
                          ? alpha(theme.palette.background.paper, 0.8)
                          : alpha(theme.palette.grey[100], 0.9),
                      border: isMine ? 'none' : `1px solid ${alpha(theme.palette.divider, 0.5)}`,
                      boxShadow: isMine ? '0 4px 20px rgba(108,99,255,0.3)' : 'none',
                    }}
                  >
                    <Typography
                      variant="body2"
                      sx={{
                        color: isMine ? '#fff' : theme.palette.text.primary,
                        lineHeight: 1.5, fontSize: '0.875rem',
                      }}
                    >
                      {msg.content}
                    </Typography>
                  </Box>
                  <Typography variant="caption" color="text.disabled" sx={{
                    display: 'block', mt: 0.5,
                    textAlign: isMine ? 'right' : 'left',
                    fontSize: '0.7rem',
                  }}>
                    {msg.timestamp}
                  </Typography>
                </Box>
              </Box>
            );
          })}
          <div ref={messagesEndRef} />
        </Box>

        {/* AI Suggestion */}
        <Box sx={{ px: 2, pb: 1 }}>
          <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
            {['Sounds great! 👍', 'Let me check that', 'Can we schedule a call?'].map(sugg => (
              <Chip
                key={sugg}
                label={sugg}
                size="small"
                onClick={() => setMessage(sugg)}
                sx={{
                  cursor: 'pointer', fontSize: '0.75rem',
                  background: alpha(theme.palette.primary.main, 0.08),
                  color: theme.palette.primary.light,
                  border: `1px solid ${alpha(theme.palette.primary.main, 0.2)}`,
                  '&:hover': { background: alpha(theme.palette.primary.main, 0.15) },
                }}
              />
            ))}
          </Box>
        </Box>

        {/* Input */}
        <Box sx={{
          p: 2, borderTop: `1px solid ${alpha(theme.palette.divider, 0.5)}`,
          display: 'flex', gap: 1, alignItems: 'flex-end',
        }}>
          <Box sx={{ display: 'flex', gap: 0.5 }}>
            <IconButton size="small" sx={{ color: theme.palette.primary.main }}>
              <AttachFileRounded fontSize="small" />
            </IconButton>
            <IconButton size="small" sx={{ color: theme.palette.primary.main }}>
              <EmojiEmotionsRounded fontSize="small" />
            </IconButton>
          </Box>
          <TextField
            fullWidth
            multiline
            maxRows={4}
            placeholder="Type a message..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend(); } }}
            size="small"
            sx={{ flex: 1 }}
          />
          <Box sx={{ display: 'flex', gap: 0.5 }}>
            <IconButton
              size="small"
              sx={{
                color: theme.palette.primary.main,
                background: alpha(theme.palette.primary.main, 0.1),
              }}
            >
              <AutoAwesomeRounded fontSize="small" />
            </IconButton>
            <IconButton
              onClick={handleSend}
              disabled={!message.trim()}
              sx={{
                background: message.trim()
                  ? 'linear-gradient(135deg, #6C63FF, #8B85FF)'
                  : alpha(theme.palette.action.disabled, 0.1),
                color: message.trim() ? '#fff' : theme.palette.text.disabled,
                boxShadow: message.trim() ? '0 4px 16px rgba(108,99,255,0.4)' : 'none',
                transition: 'all 0.2s ease',
                '&:hover': {
                  background: message.trim() ? 'linear-gradient(135deg, #5A52E0, #7A74E8)' : undefined,
                  transform: message.trim() ? 'translateY(-1px)' : 'none',
                },
              }}
            >
              <SendRounded />
            </IconButton>
          </Box>
        </Box>
      </GlassCard>
    </Box>
  );
};

export default MessagesPage;
