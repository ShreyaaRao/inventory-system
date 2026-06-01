import React, { useEffect } from 'react';
import {
  Grid, Card, CardContent, Typography, Box, Chip,
  CircularProgress, Paper, Alert
} from '@mui/material';
import InventoryIcon from '@mui/icons-material/Inventory2';
import PeopleIcon from '@mui/icons-material/People';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';
import { useApp } from '../context/AppContext';
import PageHeader from '../components/common/PageHeader';

function StatCard({ title, value, icon, color, loading }) {
  return (
    <Card elevation={0} sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 3 }}>
      <CardContent sx={{ p: 3 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <Box>
            <Typography variant="body2" color="text.secondary" gutterBottom>{title}</Typography>
            {loading ? (
              <CircularProgress size={24} />
            ) : (
              <Typography variant="h3" fontWeight={700} color={color}>{value ?? '—'}</Typography>
            )}
          </Box>
          <Box sx={{
            p: 1.5, borderRadius: 2,
            backgroundColor: `${color}20`,
            color: color,
            display: 'flex', alignItems: 'center',
          }}>
            {icon}
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
}

export default function DashboardPage() {
  const { dashboardStats, loading, fetchDashboard } = useApp();

  useEffect(() => { fetchDashboard(); }, [fetchDashboard]);

  const isLoading = loading.dashboard;

  return (
    <Box>
      <PageHeader title="Dashboard" subtitle="Overview of your inventory and orders" />

      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={4}>
          <StatCard title="Total Products" value={dashboardStats?.total_products}
            icon={<InventoryIcon />} color="#1565c0" loading={isLoading} />
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <StatCard title="Total Customers" value={dashboardStats?.total_customers}
            icon={<PeopleIcon />} color="#2e7d32" loading={isLoading} />
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <StatCard title="Total Orders" value={dashboardStats?.total_orders}
            icon={<ShoppingCartIcon />} color="#e65100" loading={isLoading} />
        </Grid>
      </Grid>

      {/* Low Stock Section */}
      <Paper elevation={0} sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 3, p: 3 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
          <WarningAmberIcon color="warning" />
          <Typography variant="h6" fontWeight={600}>Low Stock Alerts</Typography>
          {dashboardStats?.low_stock_products && (
            <Chip label={dashboardStats.low_stock_products.length} color="warning" size="small" />
          )}
        </Box>

        {isLoading ? (
          <CircularProgress size={24} />
        ) : dashboardStats?.low_stock_products?.length === 0 ? (
          <Alert severity="success">All products are well-stocked!</Alert>
        ) : (
          <Grid container spacing={2}>
            {dashboardStats?.low_stock_products?.map((p) => (
              <Grid item xs={12} sm={6} md={4} key={p.id}>
                <Card variant="outlined" sx={{ borderColor: 'warning.main', borderRadius: 2 }}>
                  <CardContent sx={{ p: 2, '&:last-child': { pb: 2 } }}>
                    <Typography fontWeight={600} noWrap>{p.name}</Typography>
                    <Typography variant="body2" color="text.secondary">SKU: {p.sku}</Typography>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 1 }}>
                      <Chip
                        label={`${p.quantity_in_stock} left`}
                        color={p.quantity_in_stock === 0 ? 'error' : 'warning'}
                        size="small"
                      />
                      <Typography variant="body2" fontWeight={600}>${Number(p.price).toFixed(2)}</Typography>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        )}
      </Paper>
    </Box>
  );
}
