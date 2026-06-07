import React, { useState } from 'react';
import {
  Box, Typography, Grid, Chip, IconButton, Button,
} from '@mui/material';
import {
  ChevronLeftRounded, ChevronRightRounded, AddRounded,
  FiberManualRecordRounded,
} from '@mui/icons-material';
import { useTheme, alpha } from '@mui/material/styles';
import { calendarEvents } from '../data/mockData';
import GlassCard from '../components/common/GlassCard';
import GradientText from '../components/common/GradientText';

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'];

const CalendarPage: React.FC = () => {
  const theme = useTheme();
  const today = new Date(2025, 0, 20); // Jan 20, 2025
  const [currentDate, setCurrentDate] = useState(new Date(2025, 0, 1));
  const [selectedDay, setSelectedDay] = useState(20);

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const prevMonthDays = new Date(year, month, 0).getDate();

  const prevMonth = () => setCurrentDate(d => new Date(d.getFullYear(), d.getMonth() - 1, 1));
  const nextMonth = () => setCurrentDate(d => new Date(d.getFullYear(), d.getMonth() + 1, 1));

  const getEventsForDay = (day: number) => {
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    return calendarEvents.filter(e => e.date === dateStr);
  };

  const selectedEvents = getEventsForDay(selectedDay);

  const calendarDays = [];

  // Previous month days
  for (let i = firstDay - 1; i >= 0; i--) {
    calendarDays.push({ day: prevMonthDays - i, current: false });
  }

  // Current month
  for (let d = 1; d <= daysInMonth; d++) {
    calendarDays.push({ day: d, current: true });
  }

  // Next month fill
  const remaining = 42 - calendarDays.length;
  for (let d = 1; d <= remaining; d++) {
    calendarDays.push({ day: d, current: false });
  }

  const upcomingEvents = calendarEvents
    .filter(e => new Date(e.date) >= today)
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    .slice(0, 5);

  return (
    <Box sx={{ maxWidth: 1000, mx: 'auto' }}>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3, flexWrap: 'wrap', gap: 2 }}>
        <Box>
          <GradientText variant="h5" sx={{ fontWeight: 800 }}>Calendar & Scheduling</GradientText>
          <Typography variant="body2" color="text.secondary">
            AI-optimized scheduling · {calendarEvents.length} events this month
          </Typography>
        </Box>
        <Button startIcon={<AddRounded />} variant="contained" sx={{ borderRadius: '12px' }}>
          New Event
        </Button>
      </Box>

      <Grid container spacing={3}>
        {/* Calendar Grid */}
        <Grid size={{ xs: 12, lg: 8 }}>
          <GlassCard sx={{ p: 3 }} hover={false} intensity="medium">
            {/* Month Navigation */}
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3 }}>
              <GradientText variant="h6" sx={{ fontWeight: 800 }}>
                {MONTHS[month]} {year}
              </GradientText>
              <Box sx={{ display: 'flex', gap: 0.5 }}>
                <IconButton size="small" onClick={prevMonth} sx={{
                  background: alpha(theme.palette.primary.main, 0.06),
                  '&:hover': { background: alpha(theme.palette.primary.main, 0.12) },
                }}>
                  <ChevronLeftRounded />
                </IconButton>
                <IconButton size="small" onClick={nextMonth} sx={{
                  background: alpha(theme.palette.primary.main, 0.06),
                  '&:hover': { background: alpha(theme.palette.primary.main, 0.12) },
                }}>
                  <ChevronRightRounded />
                </IconButton>
              </Box>
            </Box>

            {/* Day Headers */}
            <Grid container sx={{ mb: 1 }}>
              {DAYS.map(d => (
                <Grid size={12 / 7} key={d}>
                  <Typography variant="caption" sx={{
                    display: 'block', textAlign: 'center', fontWeight: 700,
                    color: d === 'Sun' || d === 'Sat' ? theme.palette.primary.main : theme.palette.text.secondary,
                    pb: 1,
                  }}>
                    {d}
                  </Typography>
                </Grid>
              ))}
            </Grid>

            {/* Calendar Days */}
            <Grid container>
              {calendarDays.map((cell, i) => {
                const events = cell.current ? getEventsForDay(cell.day) : [];
                const isToday = cell.current && cell.day === 20 && month === 0 && year === 2025;
                const isSelected = cell.current && cell.day === selectedDay;

                return (
                  <Grid size={12 / 7} key={i}>
                    <Box
                      onClick={() => { if (cell.current) setSelectedDay(cell.day); }}
                      sx={{
                        aspectRatio: '1',
                        display: 'flex', flexDirection: 'column',
                        alignItems: 'center', justifyContent: 'center',
                        borderRadius: '12px', cursor: cell.current ? 'pointer' : 'default',
                        position: 'relative',
                        m: 0.3,
                        background: isSelected
                          ? 'linear-gradient(135deg, #6C63FF, #FF6B9D)'
                          : isToday
                            ? alpha(theme.palette.primary.main, 0.15)
                            : 'transparent',
                        border: isToday && !isSelected ? `2px solid ${alpha(theme.palette.primary.main, 0.5)}` : '2px solid transparent',
                        '&:hover': cell.current ? {
                          background: isSelected ? undefined : alpha(theme.palette.primary.main, 0.08),
                        } : {},
                        transition: 'all 0.2s ease',
                      }}
                    >
                      <Typography
                        variant="body2"
                        sx={{
                          fontSize: '0.8rem',
                          fontWeight: isToday || isSelected ? 800 : 500,
                          color: isSelected ? '#fff'
                            : !cell.current ? alpha(theme.palette.text.disabled, 0.4)
                            : theme.palette.text.primary,
                        }}
                      >
                        {cell.day}
                      </Typography>

                      {/* Event dots */}
                      {events.length > 0 && (
                        <Box sx={{ display: 'flex', gap: 0.25, mt: 0.25, flexWrap: 'wrap', justifyContent: 'center', maxWidth: 32 }}>
                          {events.slice(0, 3).map((e) => (
                            <FiberManualRecordRounded
                              key={e.id}
                              sx={{ fontSize: 6, color: isSelected ? 'rgba(255,255,255,0.8)' : e.color }}
                            />
                          ))}
                        </Box>
                      )}
                    </Box>
                  </Grid>
                );
              })}
            </Grid>
          </GlassCard>

          {/* Selected Day Events */}
          {selectedEvents.length > 0 && (
            <GlassCard sx={{ p: 3, mt: 2 }} hover={false} intensity="low">
              <Typography variant="body2" sx={{ fontWeight: 700, mb: 2, fontFamily: '"Space Grotesk"' }}>
                Events on Jan {selectedDay}, 2025
              </Typography>
              {selectedEvents.map(event => (
                <Box key={event.id} sx={{
                  display: 'flex', alignItems: 'center', gap: 2, p: 1.5,
                  borderRadius: '12px', mb: 1,
                  background: alpha(event.color, 0.08),
                  border: `1px solid ${alpha(event.color, 0.2)}`,
                  '&:hover': { background: alpha(event.color, 0.12) },
                  transition: 'background 0.2s ease',
                }}>
                  <Box sx={{
                    width: 4, height: 40, borderRadius: 2,
                    background: event.color,
                  }} />
                  <Box sx={{ flex: 1 }}>
                    <Typography variant="body2" sx={{ fontWeight: 700 }}>{event.title}</Typography>
                    <Typography variant="caption" color="text.secondary">{event.time}</Typography>
                  </Box>
                  <Chip
                    label={event.type}
                    size="small"
                    sx={{
                      height: 20, fontSize: '0.65rem', fontWeight: 600,
                      background: alpha(event.color, 0.15),
                      color: event.color,
                      border: `1px solid ${alpha(event.color, 0.3)}`,
                      textTransform: 'capitalize',
                    }}
                  />
                </Box>
              ))}
            </GlassCard>
          )}
        </Grid>

        {/* Sidebar */}
        <Grid size={{ xs: 12, lg: 4 }}>
          {/* Upcoming Events */}
          <GlassCard sx={{ p: 2.5 }} hover={false} intensity="medium">
            <Typography variant="body2" sx={{ fontWeight: 700, mb: 2, fontFamily: '"Space Grotesk"' }}>
              Upcoming Events
            </Typography>
            {upcomingEvents.map((event, i) => (
              <Box key={event.id} sx={{
                display: 'flex', alignItems: 'flex-start', gap: 1.5,
                pb: i < upcomingEvents.length - 1 ? 2 : 0,
                mb: i < upcomingEvents.length - 1 ? 2 : 0,
                borderBottom: i < upcomingEvents.length - 1 ? `1px solid ${alpha(theme.palette.divider, 0.4)}` : 'none',
              }}>
                <Box sx={{
                  width: 44, minWidth: 44, p: 1,
                  borderRadius: '12px', textAlign: 'center',
                  background: alpha(event.color, 0.12),
                  border: `1px solid ${alpha(event.color, 0.25)}`,
                }}>
                  <Typography variant="caption" sx={{ display: 'block', fontWeight: 700, color: event.color, lineHeight: 1, fontSize: '0.65rem' }}>
                    {new Date(event.date).toLocaleString('en', { month: 'short' }).toUpperCase()}
                  </Typography>
                  <Typography variant="body2" sx={{ fontWeight: 800, color: event.color, lineHeight: 1 }}>
                    {new Date(event.date).getDate()}
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="body2" sx={{ fontWeight: 600, fontSize: '0.85rem' }}>{event.title}</Typography>
                  <Typography variant="caption" color="text.secondary">{event.time}</Typography>
                  <Box sx={{ mt: 0.5 }}>
                    <Chip
                      label={event.type}
                      size="small"
                      sx={{
                        height: 18, fontSize: '0.6rem', fontWeight: 600,
                        background: alpha(event.color, 0.1),
                        color: event.color,
                        textTransform: 'capitalize',
                        '& .MuiChip-label': { px: 1 },
                      }}
                    />
                  </Box>
                </Box>
              </Box>
            ))}
          </GlassCard>

          {/* AI Scheduling Tips */}
          <GlassCard sx={{ p: 2.5, mt: 2 }} hover={false} intensity="low" glow glowColor={theme.palette.primary.main}>
            <Typography variant="body2" sx={{ fontWeight: 700, mb: 1.5, fontFamily: '"Space Grotesk"' }}>
              🤖 AI Schedule Optimizer
            </Typography>
            {[
              'Block Tuesday 2–4PM for deep work (your peak focus time)',
              'Move Board Meeting to morning — 67% better engagement',
              'Add 15min buffer after Security Audit for debrief',
            ].map((tip, i) => (
              <Box key={i} sx={{ display: 'flex', gap: 1, mb: 1.25 }}>
                <Box sx={{
                  width: 20, height: 20, minWidth: 20, borderRadius: '50%',
                  background: `linear-gradient(135deg, #6C63FF, #FF6B9D)`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  mt: 0.1,
                }}>
                  <Typography sx={{ fontSize: '0.6rem', color: '#fff', fontWeight: 800 }}>{i + 1}</Typography>
                </Box>
                <Typography variant="caption" color="text.secondary" sx={{ lineHeight: 1.5 }}>
                  {tip}
                </Typography>
              </Box>
            ))}
          </GlassCard>
        </Grid>
      </Grid>
    </Box>
  );
};

export default CalendarPage;
