import React, { useState, useMemo } from 'react';
import {
  Box, Typography, TextField, Chip, Button, InputAdornment,
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  TableSortLabel, LinearProgress, IconButton, Tooltip,
} from '@mui/material';
import {
  SearchRounded, AddRounded, MedicationRounded,
  WarningRounded, CheckCircleRounded, ErrorRounded, EditRounded, DeleteRounded,
  FileDownloadRounded, RefreshRounded,
} from '@mui/icons-material';
import { useTheme, alpha } from '@mui/material/styles';
import { medicineInventory, type MedicineItem } from '../data/mockData';
import GlassCard from '../components/common/GlassCard';
import GradientText from '../components/common/GradientText';

const statusConfig = {
  in_stock: { label: 'In Stock', color: '#00E5A0', icon: <CheckCircleRounded sx={{ fontSize: 14 }} /> },
  low_stock: { label: 'Low Stock', color: '#FFB800', icon: <WarningRounded sx={{ fontSize: 14 }} /> },
  out_of_stock: { label: 'Out of Stock', color: '#FF4D6A', icon: <ErrorRounded sx={{ fontSize: 14 }} /> },
  expired: { label: 'Expired', color: '#8888AA', icon: <ErrorRounded sx={{ fontSize: 14 }} /> },
};

const MedicinePage: React.FC = () => {
  const theme = useTheme();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string | null>(null);
  const [sortKey, setSortKey] = useState<keyof MedicineItem>('name');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc');

  const filtered = useMemo(() => {
    let data = [...medicineInventory];
    if (search) {
      data = data.filter(m =>
        m.name.toLowerCase().includes(search.toLowerCase()) ||
        m.category.toLowerCase().includes(search.toLowerCase()) ||
        m.supplier.toLowerCase().includes(search.toLowerCase())
      );
    }
    if (statusFilter) {
      data = data.filter(m => m.status === statusFilter);
    }
    data.sort((a, b) => {
      const av = a[sortKey];
      const bv = b[sortKey];
      if (typeof av === 'string' && typeof bv === 'string') {
        return sortDir === 'asc' ? av.localeCompare(bv) : bv.localeCompare(av);
      }
      if (typeof av === 'number' && typeof bv === 'number') {
        return sortDir === 'asc' ? av - bv : bv - av;
      }
      return 0;
    });
    return data;
  }, [search, statusFilter, sortKey, sortDir]);

  const handleSort = (key: keyof MedicineItem) => {
    if (sortKey === key) setSortDir(d => d === 'asc' ? 'desc' : 'asc');
    else { setSortKey(key); setSortDir('asc'); }
  };

  const summaryStats = {
    total: medicineInventory.length,
    inStock: medicineInventory.filter(m => m.status === 'in_stock').length,
    lowStock: medicineInventory.filter(m => m.status === 'low_stock').length,
    outOfStock: medicineInventory.filter(m => m.status === 'out_of_stock').length,
    expired: medicineInventory.filter(m => m.status === 'expired').length,
  };

  return (
    <Box sx={{ maxWidth: 1100, mx: 'auto' }}>
      {/* Header */}
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3, flexWrap: 'wrap', gap: 2 }}>
        <Box>
          <GradientText variant="h5" sx={{ fontWeight: 800 }}>Medicine Inventory</GradientText>
          <Typography variant="body2" color="text.secondary">
            AI-powered stock management · {medicineInventory.length} items tracked
          </Typography>
        </Box>
        <Box sx={{ display: 'flex', gap: 1 }}>
          <Button startIcon={<FileDownloadRounded />} variant="outlined" size="small" sx={{ borderRadius: '10px' }}>
            Export
          </Button>
          <Button startIcon={<AddRounded />} variant="contained" size="small" sx={{ borderRadius: '10px' }}>
            Add Medicine
          </Button>
        </Box>
      </Box>

      {/* Stats Cards */}
      <Box sx={{ display: 'flex', gap: 2, mb: 3, flexWrap: 'wrap' }}>
        {[
          { label: 'Total Items', value: summaryStats.total, color: theme.palette.primary.main },
          { label: 'In Stock', value: summaryStats.inStock, color: '#00E5A0' },
          { label: 'Low Stock', value: summaryStats.lowStock, color: '#FFB800' },
          { label: 'Out of Stock', value: summaryStats.outOfStock, color: '#FF4D6A' },
          { label: 'Expired', value: summaryStats.expired, color: '#8888AA' },
        ].map(s => (
          <GlassCard key={s.label} sx={{ p: 2, flex: 1, minWidth: 100, textAlign: 'center' }} intensity="low">
            <Typography variant="h5" sx={{ fontWeight: 800, color: s.color, fontFamily: '"Space Grotesk"' }}>
              {s.value}
            </Typography>
            <Typography variant="caption" color="text.secondary">{s.label}</Typography>
          </GlassCard>
        ))}
      </Box>

      {/* Filters & Search */}
      <GlassCard sx={{ p: 2, mb: 2 }} hover={false} intensity="low">
        <Box sx={{ display: 'flex', gap: 2, alignItems: 'center', flexWrap: 'wrap' }}>
          <TextField
            size="small"
            placeholder="Search by name, category, supplier..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            sx={{ flex: 1, minWidth: 220 }}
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
          <Box sx={{ display: 'flex', gap: 0.75, flexWrap: 'wrap' }}>
            {[null, 'in_stock', 'low_stock', 'out_of_stock', 'expired'].map((status) => (
              <Chip
                key={status || 'all'}
                label={status ? statusConfig[status as keyof typeof statusConfig].label : 'All'}
                onClick={() => setStatusFilter(statusFilter === status ? null : status)}
                size="small"
                sx={{
                  cursor: 'pointer', fontWeight: 600,
                  background: statusFilter === status
                    ? alpha(status ? statusConfig[status as keyof typeof statusConfig].color : theme.palette.primary.main, 0.2)
                    : alpha(theme.palette.divider, 0.5),
                  color: statusFilter === status
                    ? (status ? statusConfig[status as keyof typeof statusConfig].color : theme.palette.primary.main)
                    : theme.palette.text.secondary,
                  border: statusFilter === status
                    ? `1px solid ${status ? statusConfig[status as keyof typeof statusConfig].color : theme.palette.primary.main}`
                    : '1px solid transparent',
                }}
              />
            ))}
          </Box>
          <IconButton size="small" sx={{ color: theme.palette.text.secondary }}>
            <RefreshRounded />
          </IconButton>
        </Box>
      </GlassCard>

      {/* Table */}
      <GlassCard hover={false} intensity="medium" sx={{ overflow: 'hidden' }}>
        <TableContainer>
          <Table size="small">
            <TableHead>
              <TableRow sx={{ background: alpha(theme.palette.primary.main, 0.04) }}>
                {[
                  { key: 'name', label: 'Medicine Name' },
                  { key: 'category', label: 'Category' },
                  { key: 'stock', label: 'Stock' },
                  { key: 'reorderLevel', label: 'Reorder Level' },
                  { key: 'expiryDate', label: 'Expiry Date' },
                  { key: 'supplier', label: 'Supplier' },
                  { key: 'price', label: 'Unit Price' },
                  { key: 'status', label: 'Status' },
                ].map(col => (
                  <TableCell key={col.key} sx={{ fontWeight: 700, fontFamily: '"Space Grotesk"', py: 1.5 }}>
                    <TableSortLabel
                      active={sortKey === col.key}
                      direction={sortKey === col.key ? sortDir : 'asc'}
                      onClick={() => handleSort(col.key as keyof MedicineItem)}
                    >
                      {col.label}
                    </TableSortLabel>
                  </TableCell>
                ))}
                <TableCell sx={{ fontWeight: 700, fontFamily: '"Space Grotesk"' }}>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filtered.map((item, index) => {
                const sc = statusConfig[item.status];
                const stockPercent = Math.min(100, (item.stock / (item.reorderLevel * 5)) * 100);
                return (
                  <TableRow
                    key={item.id}
                    sx={{
                      '&:hover': { background: alpha(theme.palette.primary.main, 0.04) },
                      background: index % 2 === 0 ? 'transparent' : alpha(theme.palette.divider, 0.02),
                      transition: 'background 0.2s ease',
                    }}
                  >
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Box sx={{
                          width: 32, height: 32, borderRadius: '8px',
                          background: alpha(theme.palette.primary.main, 0.1),
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                        }}>
                          <MedicationRounded sx={{ fontSize: 16, color: theme.palette.primary.main }} />
                        </Box>
                        <Box>
                          <Typography variant="body2" sx={{ fontWeight: 600, fontSize: '0.8rem' }}>
                            {item.name}
                          </Typography>
                        </Box>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Typography variant="caption" sx={{ fontWeight: 500 }}>{item.category}</Typography>
                    </TableCell>
                    <TableCell>
                      <Box>
                        <Typography variant="caption" sx={{ fontWeight: 700 }}>
                          {item.stock} {item.unit}
                        </Typography>
                        <LinearProgress
                          variant="determinate"
                          value={Math.max(0, Math.min(100, stockPercent))}
                          sx={{
                            mt: 0.5, height: 4, borderRadius: 2,
                            background: alpha(sc.color, 0.1),
                            '& .MuiLinearProgress-bar': {
                              background: sc.color,
                              borderRadius: 2,
                            },
                          }}
                        />
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Typography variant="caption">{item.reorderLevel} {item.unit}</Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="caption" sx={{
                        color: new Date(item.expiryDate) < new Date() ? '#FF4D6A' : theme.palette.text.secondary,
                        fontWeight: new Date(item.expiryDate) < new Date() ? 700 : 400,
                      }}>
                        {item.expiryDate}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="caption">{item.supplier}</Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="caption" sx={{ fontWeight: 600 }}>${item.price.toFixed(2)}</Typography>
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={sc.label}
                        size="small"
                        icon={sc.icon as any}
                        sx={{
                          height: 22, fontSize: '0.68rem', fontWeight: 700,
                          background: alpha(sc.color, 0.12),
                          color: sc.color,
                          border: `1px solid ${alpha(sc.color, 0.3)}`,
                          '& .MuiChip-label': { pl: 0.5 },
                        }}
                      />
                    </TableCell>
                    <TableCell>
                      <Box sx={{ display: 'flex', gap: 0.5 }}>
                        <Tooltip title="Edit">
                          <IconButton size="small" sx={{ color: theme.palette.primary.main }}>
                            <EditRounded sx={{ fontSize: 16 }} />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title="Delete">
                          <IconButton size="small" sx={{ color: theme.palette.error.main }}>
                            <DeleteRounded sx={{ fontSize: 16 }} />
                          </IconButton>
                        </Tooltip>
                      </Box>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </TableContainer>

        {filtered.length === 0 && (
          <Box sx={{ py: 6, textAlign: 'center' }}>
            <MedicationRounded sx={{ fontSize: 48, color: theme.palette.text.disabled, mb: 2 }} />
            <Typography color="text.secondary">No medicines found</Typography>
          </Box>
        )}
      </GlassCard>

      <Box sx={{ mt: 1.5, display: 'flex', justifyContent: 'flex-end' }}>
        <Typography variant="caption" color="text.secondary">
          Showing {filtered.length} of {medicineInventory.length} items
        </Typography>
      </Box>
    </Box>
  );
};

export default MedicinePage;
