import React, { useState } from 'react';
import {
  Box, Avatar, Typography, IconButton, Chip, Tooltip, Collapse,
  TextField, Button,
} from '@mui/material';
import {
  FavoriteBorderRounded, FavoriteRounded, RepeatRounded, ChatBubbleOutlineRounded,
  BarChartRounded, BookmarkBorderRounded, BookmarkRounded, ShareRounded,
  VerifiedRounded, AutoAwesomeRounded, TrendingUpRounded, MoreHorizRounded,
  SendRounded,
} from '@mui/icons-material';
import { useTheme, alpha } from '@mui/material/styles';
import type { Post } from '../../store/appStore';
import GlassCard from '../common/GlassCard';

interface PostCardProps {
  post: Post;
  onLike?: (id: string) => void;
  onRepost?: (id: string) => void;
  onBookmark?: (id: string) => void;
}

const formatNumber = (n: number): string => {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K`;
  return n.toString();
};

const PostCard: React.FC<PostCardProps> = ({ post, onLike, onRepost, onBookmark }) => {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const [liked, setLiked] = useState(post.liked);
  const [reposted, setReposted] = useState(post.reposted);
  const [bookmarked, setBookmarked] = useState(post.bookmarked);
  const [likes, setLikes] = useState(post.likes);
  const [reposts, setReposts] = useState(post.reposts);
  const [showReply, setShowReply] = useState(false);
  const [replyText, setReplyText] = useState('');

  const handleLike = () => {
    setLiked(!liked);
    setLikes(l => liked ? l - 1 : l + 1);
    onLike?.(post.id);
  };

  const handleRepost = () => {
    setReposted(!reposted);
    setReposts(r => reposted ? r - 1 : r + 1);
    onRepost?.(post.id);
  };

  const handleBookmark = () => {
    setBookmarked(!bookmarked);
    onBookmark?.(post.id);
  };

  const aiScoreColor = post.aiScore >= 95 ? theme.palette.success.main
    : post.aiScore >= 85 ? theme.palette.warning.main
    : theme.palette.info.main;

  return (
    <GlassCard
      hover
      sx={{ p: 3, mb: 2, cursor: 'pointer' }}
      glow={post.trending}
      glowColor={post.trending ? theme.palette.primary.main : undefined}
    >
      {/* Trending Banner */}
      {post.trending && (
        <Box sx={{
          display: 'flex', alignItems: 'center', gap: 0.75, mb: 1.5,
          px: 1.5, py: 0.5, borderRadius: '8px',
          background: `linear-gradient(135deg, ${alpha(theme.palette.primary.main, 0.15)}, ${alpha(theme.palette.secondary.main, 0.08)})`,
          width: 'fit-content',
        }}>
          <TrendingUpRounded sx={{ fontSize: 14, color: theme.palette.primary.main }} />
          <Typography variant="caption" sx={{ fontWeight: 700, color: theme.palette.primary.main }}>
            Trending Now
          </Typography>
        </Box>
      )}

      {/* AI Badge */}
      {post.aiGenerated && (
        <Box sx={{
          display: 'flex', alignItems: 'center', gap: 0.75, mb: 1.5,
          px: 1.5, py: 0.5, borderRadius: '8px',
          background: alpha('#00C9FF', 0.1), width: 'fit-content',
        }}>
          <AutoAwesomeRounded sx={{ fontSize: 14, color: '#00C9FF' }} />
          <Typography variant="caption" sx={{ fontWeight: 700, color: '#00C9FF' }}>
            AI-Generated Insight
          </Typography>
        </Box>
      )}

      {/* Author Row */}
      <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5 }}>
        <Box sx={{ position: 'relative', flexShrink: 0 }}>
          <Avatar
            src={post.author.avatar}
            sx={{ width: 48, height: 48 }}
          />
          {post.author.verified && (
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

        <Box sx={{ flex: 1 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap' }}>
              <Typography variant="body2" sx={{ fontWeight: 700, fontFamily: '"Space Grotesk", sans-serif' }}>
                {post.author.displayName}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                @{post.author.username}
              </Typography>
              <Typography variant="caption" color="text.disabled">·</Typography>
              <Typography variant="caption" color="text.secondary">{post.timestamp}</Typography>
              <Tooltip title={`AI Quality Score: ${post.aiScore}/100`}>
                <Chip
                  label={`${post.aiScore}`}
                  size="small"
                  icon={<AutoAwesomeRounded style={{ fontSize: 10 }} />}
                  sx={{
                    height: 18, fontSize: '0.65rem', fontWeight: 700,
                    background: alpha(aiScoreColor, 0.15),
                    color: aiScoreColor,
                    border: `1px solid ${alpha(aiScoreColor, 0.3)}`,
                    '& .MuiChip-label': { pl: 0.5 },
                  }}
                />
              </Tooltip>
            </Box>
            <IconButton size="small" sx={{ color: theme.palette.text.disabled }}>
              <MoreHorizRounded fontSize="small" />
            </IconButton>
          </Box>

          {/* Content */}
          <Typography
            variant="body2"
            sx={{
              mt: 1, lineHeight: 1.7,
              color: theme.palette.text.primary,
              whiteSpace: 'pre-wrap',
              '& a': { color: theme.palette.primary.main },
            }}
          >
            {post.content}
          </Typography>

          {/* Tags */}
          {post.tags.length > 0 && (
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75, mt: 1.5 }}>
              {post.tags.map(tag => (
                <Chip
                  key={tag}
                  label={`#${tag}`}
                  size="small"
                  sx={{
                    height: 22, fontSize: '0.72rem', fontWeight: 600,
                    background: alpha(theme.palette.primary.main, isDark ? 0.1 : 0.06),
                    color: theme.palette.primary.light,
                    border: `1px solid ${alpha(theme.palette.primary.main, 0.2)}`,
                    cursor: 'pointer',
                    '&:hover': { background: alpha(theme.palette.primary.main, 0.15) },
                  }}
                />
              ))}
            </Box>
          )}

          {/* Action Row */}
          <Box sx={{
            display: 'flex', alignItems: 'center', gap: { xs: 1, sm: 2 },
            mt: 2, pt: 1.5,
            borderTop: `1px solid ${alpha(theme.palette.divider, 0.5)}`,
          }}>
            {/* Reply */}
            <Tooltip title="Reply">
              <Box
                onClick={() => setShowReply(!showReply)}
                sx={{
                  display: 'flex', alignItems: 'center', gap: 0.5, cursor: 'pointer',
                  color: theme.palette.text.secondary,
                  '&:hover': { color: theme.palette.primary.main },
                  transition: 'color 0.2s ease',
                }}
              >
                <ChatBubbleOutlineRounded sx={{ fontSize: 18 }} />
                <Typography variant="caption" sx={{ fontWeight: 600 }}>{formatNumber(post.replies)}</Typography>
              </Box>
            </Tooltip>

            {/* Repost */}
            <Tooltip title={reposted ? 'Undo Repost' : 'Repost'}>
              <Box
                onClick={handleRepost}
                sx={{
                  display: 'flex', alignItems: 'center', gap: 0.5, cursor: 'pointer',
                  color: reposted ? theme.palette.success.main : theme.palette.text.secondary,
                  '&:hover': { color: theme.palette.success.main },
                  transition: 'color 0.2s ease',
                }}
              >
                <RepeatRounded sx={{ fontSize: 18 }} />
                <Typography variant="caption" sx={{ fontWeight: 600 }}>{formatNumber(reposts)}</Typography>
              </Box>
            </Tooltip>

            {/* Like */}
            <Tooltip title={liked ? 'Unlike' : 'Like'}>
              <Box
                onClick={handleLike}
                sx={{
                  display: 'flex', alignItems: 'center', gap: 0.5, cursor: 'pointer',
                  color: liked ? theme.palette.error.main : theme.palette.text.secondary,
                  '&:hover': { color: theme.palette.error.main },
                  transition: 'all 0.2s ease',
                }}
              >
                {liked
                  ? <FavoriteRounded sx={{ fontSize: 18, filter: `drop-shadow(0 0 6px ${alpha(theme.palette.error.main, 0.6)})` }} />
                  : <FavoriteBorderRounded sx={{ fontSize: 18 }} />
                }
                <Typography variant="caption" sx={{ fontWeight: 600 }}>{formatNumber(likes)}</Typography>
              </Box>
            </Tooltip>

            {/* Views */}
            <Box sx={{
              display: 'flex', alignItems: 'center', gap: 0.5,
              color: theme.palette.text.disabled,
            }}>
              <BarChartRounded sx={{ fontSize: 18 }} />
              <Typography variant="caption" sx={{ fontWeight: 600 }}>{formatNumber(post.views)}</Typography>
            </Box>

            <Box sx={{ flex: 1 }} />

            {/* Bookmark */}
            <Tooltip title={bookmarked ? 'Remove Bookmark' : 'Bookmark'}>
              <IconButton
                size="small"
                onClick={handleBookmark}
                sx={{
                  color: bookmarked ? theme.palette.primary.main : theme.palette.text.secondary,
                  '&:hover': { color: theme.palette.primary.main },
                }}
              >
                {bookmarked ? <BookmarkRounded fontSize="small" /> : <BookmarkBorderRounded fontSize="small" />}
              </IconButton>
            </Tooltip>

            {/* Share */}
            <Tooltip title="Share">
              <IconButton size="small" sx={{ color: theme.palette.text.secondary, '&:hover': { color: theme.palette.primary.main } }}>
                <ShareRounded fontSize="small" />
              </IconButton>
            </Tooltip>
          </Box>

          {/* Reply Box */}
          <Collapse in={showReply}>
            <Box sx={{ mt: 2, display: 'flex', gap: 1.5, alignItems: 'flex-start' }}>
              <Avatar
                src="https://i.pravatar.cc/150?img=11"
                sx={{ width: 32, height: 32, flexShrink: 0 }}
              />
              <Box sx={{ flex: 1 }}>
                <TextField
                  fullWidth
                  multiline
                  minRows={2}
                  placeholder="Post your reply…"
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  size="small"
                  sx={{ mb: 1 }}
                />
                <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
                  <Button
                    variant="contained"
                    size="small"
                    endIcon={<SendRounded />}
                    disabled={!replyText.trim()}
                    onClick={() => { setReplyText(''); setShowReply(false); }}
                  >
                    Reply
                  </Button>
                </Box>
              </Box>
            </Box>
          </Collapse>
        </Box>
      </Box>
    </GlassCard>
  );
};

export default PostCard;
