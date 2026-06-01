import React, { useEffect, useState } from 'react';
import {
  Box, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  IconButton, Dialog, DialogTitle, DialogContent, DialogActions, Button,
  TextField, CircularProgress, Typography, Tooltip, Chip, MenuItem,
  Select, FormControl, InputLabel, FormHelperText, Divider, IconButton as MuiIconButton,
  Accordion, AccordionSummary, AccordionDetails
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import VisibilityIcon from '@mui/icons-material/Visibility';
import toast from 'react-hot-toast';
import { orderAPI, productAPI, customerAPI } from '../services/api';
import { useApp } from '../context/AppContext';
import PageHeader from '../components/common/PageHeader';
import ConfirmDialog from '../components/common/ConfirmDialog';

export default function OrdersPage() {
  const { orders, loading, fetchOrders, setOrders } = useApp();
  const [products, setProducts] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [detailOrder, setDetailOrder] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [saving, setSaving] = useState(false);

  // Form state
  const [customerId, setCustomerId] = useState('');
  const [items, setItems] = useState([{ product_id: '', quantity: 1 }]);
  const [formErrors, setFormErrors] = useState({});

  useEffect(() => {
    fetchOrders();
    productAPI.getAll().then(({ data }) => setProducts(data));
    customerAPI.getAll().then(({ data }) => setCustomers(data));
  }, [fetchOrders]);

  const openCreate = () => {
    setCustomerId(''); setItems([{ product_id: '', quantity: 1 }]); setFormErrors({});
    setDialogOpen(true);
  };

  const addItem = () => setItems([...items, { product_id: '', quantity: 1 }]);
  const removeItem = (i) => setItems(items.filter((_, idx) => idx !== i));
  const updateItem = (i, field, val) => {
    const updated = [...items];
    updated[i] = { ...updated[i], [field]: val };
    setItems(updated);
  };

  const validate = () => {
    const e = {};
    if (!customerId) e.customer = 'Customer is required';
    items.forEach((item, i) => {
      if (!item.product_id) e[`item_${i}_product`] = 'Select a product';
      if (!item.quantity || item.quantity < 1) e[`item_${i}_qty`] = 'Quantity must be ≥ 1';
    });
    setFormErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleCreate = async () => {
    if (!validate()) return;
    setSaving(true);
    try {
      const payload = {
        customer_id: Number(customerId),
        items: items.map((it) => ({ product_id: Number(it.product_id), quantity: Number(it.quantity) })),
      };
      const { data } = await orderAPI.create(payload);
      setOrders((prev) => [data, ...prev]);
      toast.success(`Order #${data.id} created!`);
      setDialogOpen(false);
    } catch (err) {
      toast.error(err.response?.data?.detail || 'Failed to create order');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    try {
      await orderAPI.delete(deleteTarget.id);
      setOrders((prev) => prev.filter((o) => o.id !== deleteTarget.id));
      toast.success('Order deleted');
    } catch (err) {
      toast.error(err.response?.data?.detail || 'Failed to delete order');
    } finally {
      setDeleteTarget(null);
    }
  };

  return (
    <Box>
      <PageHeader title="Orders" subtitle={`${orders.length} total orders`} onAdd={openCreate} addLabel="Create Order" />

      <Paper elevation={0} sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 3 }}>
        {loading.orders ? (
          <Box sx={{ p: 4, textAlign: 'center' }}><CircularProgress /></Box>
        ) : (
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow sx={{ backgroundColor: '#f8fafc' }}>
                  {['Order ID', 'Customer', 'Items', 'Total', 'Date', 'Actions'].map((h) => (
                    <TableCell key={h} sx={{ fontWeight: 600, color: 'text.secondary' }}>{h}</TableCell>
                  ))}
                </TableRow>
              </TableHead>
              <TableBody>
                {orders.length === 0 ? (
                  <TableRow><TableCell colSpan={6} align="center" sx={{ py: 6 }}>
                    <Typography color="text.secondary">No orders yet. Create your first order!</Typography>
                  </TableCell></TableRow>
                ) : orders.map((o) => (
                  <TableRow key={o.id} hover>
                    <TableCell><Chip label={`#${o.id}`} size="small" /></TableCell>
                    <TableCell sx={{ fontWeight: 500 }}>{o.customer?.full_name}</TableCell>
                    <TableCell>{o.items?.length} item(s)</TableCell>
                    <TableCell sx={{ fontWeight: 600, color: 'success.main' }}>${Number(o.total_amount).toFixed(2)}</TableCell>
                    <TableCell sx={{ color: 'text.secondary', fontSize: 13 }}>
                      {new Date(o.created_at).toLocaleDateString()}
                    </TableCell>
                    <TableCell>
                      <Tooltip title="View Details">
                        <IconButton size="small" onClick={() => setDetailOrder(o)}><VisibilityIcon fontSize="small" /></IconButton>
                      </Tooltip>
                      <Tooltip title="Delete">
                        <IconButton size="small" color="error" onClick={() => setDeleteTarget(o)}><DeleteIcon fontSize="small" /></IconButton>
                      </Tooltip>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </Paper>

      {/* Create Order Dialog */}
      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Create Order</DialogTitle>
        <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2, pt: 2 }}>
          <FormControl fullWidth error={!!formErrors.customer}>
            <InputLabel>Customer</InputLabel>
            <Select value={customerId} label="Customer" onChange={(e) => setCustomerId(e.target.value)}>
              {customers.map((c) => (
                <MenuItem key={c.id} value={c.id}>{c.full_name} ({c.email})</MenuItem>
              ))}
            </Select>
            {formErrors.customer && <FormHelperText>{formErrors.customer}</FormHelperText>}
          </FormControl>

          <Divider />
          <Typography variant="subtitle2" fontWeight={600}>Order Items</Typography>

          {items.map((item, i) => (
            <Box key={i} sx={{ display: 'flex', gap: 1, alignItems: 'flex-start' }}>
              <FormControl sx={{ flex: 2 }} error={!!formErrors[`item_${i}_product`]}>
                <InputLabel>Product</InputLabel>
                <Select value={item.product_id} label="Product" onChange={(e) => updateItem(i, 'product_id', e.target.value)}>
                  {products.map((p) => (
                    <MenuItem key={p.id} value={p.id} disabled={p.quantity_in_stock === 0}>
                      {p.name} (stock: {p.quantity_in_stock})
                    </MenuItem>
                  ))}
                </Select>
                {formErrors[`item_${i}_product`] && <FormHelperText>{formErrors[`item_${i}_product`]}</FormHelperText>}
              </FormControl>
              <TextField
                label="Qty" type="number" value={item.quantity}
                onChange={(e) => updateItem(i, 'quantity', e.target.value)}
                error={!!formErrors[`item_${i}_qty`]}
                helperText={formErrors[`item_${i}_qty`]}
                sx={{ flex: 1 }} inputProps={{ min: 1 }}
              />
              {items.length > 1 && (
                <MuiIconButton onClick={() => removeItem(i)} sx={{ mt: 1 }} color="error">
                  <RemoveIcon />
                </MuiIconButton>
              )}
            </Box>
          ))}

          <Button startIcon={<AddIcon />} onClick={addItem} variant="outlined" size="small" sx={{ alignSelf: 'flex-start' }}>
            Add Item
          </Button>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={() => setDialogOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={handleCreate} disabled={saving}>
            {saving ? <CircularProgress size={20} /> : 'Create Order'}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Order Detail Dialog */}
      <Dialog open={!!detailOrder} onClose={() => setDetailOrder(null)} maxWidth="sm" fullWidth>
        <DialogTitle>Order #{detailOrder?.id} Details</DialogTitle>
        <DialogContent>
          {detailOrder && (
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <Box>
                <Typography variant="body2" color="text.secondary">Customer</Typography>
                <Typography fontWeight={600}>{detailOrder.customer?.full_name}</Typography>
                <Typography variant="body2">{detailOrder.customer?.email}</Typography>
              </Box>
              <Divider />
              <Typography variant="subtitle2" fontWeight={600}>Items</Typography>
              {detailOrder.items?.map((item) => (
                <Box key={item.id} sx={{ display: 'flex', justifyContent: 'space-between', py: 0.5 }}>
                  <Box>
                    <Typography variant="body2" fontWeight={500}>{item.product?.name}</Typography>
                    <Typography variant="caption" color="text.secondary">Qty: {item.quantity} × ${Number(item.unit_price).toFixed(2)}</Typography>
                  </Box>
                  <Typography fontWeight={600}>${(item.quantity * Number(item.unit_price)).toFixed(2)}</Typography>
                </Box>
              ))}
              <Divider />
              <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Typography fontWeight={700}>Total</Typography>
                <Typography fontWeight={700} color="success.main">${Number(detailOrder.total_amount).toFixed(2)}</Typography>
              </Box>
              <Typography variant="caption" color="text.secondary">
                Created: {new Date(detailOrder.created_at).toLocaleString()}
              </Typography>
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDetailOrder(null)}>Close</Button>
        </DialogActions>
      </Dialog>

      <ConfirmDialog
        open={!!deleteTarget}
        title="Delete Order"
        message={`Delete Order #${deleteTarget?.id}? This cannot be undone.`}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </Box>
  );
}
