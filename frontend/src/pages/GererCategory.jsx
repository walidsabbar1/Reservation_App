import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
    Box,
    Button,
    TextField,
    Paper,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Typography,
    IconButton,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Snackbar,
    Alert,
    Tabs,
    Tab,
    Chip
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import API from '../components/Api';

const GererCategory = () => {
    const [activeTab, setActiveTab] = useState(0);
    const [categories, setCategories] = useState([]);
    const [equipment, setEquipment] = useState([]);
    const [open, setOpen] = useState(false);
    const [editingItem, setEditingItem] = useState(null);
    const [formData, setFormData] = useState({
        name: '',
        description: '',
        icon_class: '',
        image_url: '',
        status: 'available'
    });
    const [snackbar, setSnackbar] = useState({
        open: false,
        message: '',
        severity: 'success'
    });

    useEffect(() => {
        fetchCategories();
        fetchEquipment();
    }, []);

    const fetchCategories = async () => {
        try {
            const response = await API.get('/admin/categories');
            setCategories(response.data);
        } catch (error) {
            console.error('Error fetching categories:', error);
            showSnackbar('Error fetching categories', 'error');
        }
    };

    const fetchEquipment = async () => {
        try {
            const response = await API.get('/admin/equipment');
            setEquipment(response.data);
        } catch (error) {
            console.error('Error fetching equipment:', error);
            showSnackbar('Error fetching equipment', 'error');
        }
    };

    const handleOpen = (item = null) => {
        if (item) {
            setEditingItem(item);
            setFormData(item);
        } else {
            setEditingItem(null);
            setFormData({
                name: '',
                description: '',
                icon_class: '',
                image_url: '',
                status: 'available'
            });
        }
        setOpen(true);
    };

    const handleClose = () => {
        setOpen(false);
        setEditingItem(null);
        setFormData({
            name: '',
            description: '',
            icon_class: '',
            image_url: '',
            status: 'available'
        });
    };

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (activeTab === 0) {
                if (editingItem) {
                    await API.put(`/admin/categories/${editingItem.id}`, formData);
                    showSnackbar('Category updated successfully');
                } else {
                    await API.post('/admin/categories', formData);
                    showSnackbar('Category added successfully');
                }
                fetchCategories();
            } else {
                if (editingItem) {
                    await API.put(`/admin/equipment/${editingItem.id}`, formData);
                    showSnackbar('Equipment updated successfully');
                } else {
                    await API.post('/admin/equipment', formData);
                    showSnackbar('Equipment added successfully');
                }
                fetchEquipment();
            }
            handleClose();
        } catch (error) {
            console.error('Error saving item:', error);
            showSnackbar('Error saving item', 'error');
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this item?')) {
            try {
                if (activeTab === 0) {
                    await API.delete(`/admin/categories/${id}`);
                    showSnackbar('Category deleted successfully');
                    fetchCategories();
                } else {
                    await API.delete(`/admin/equipment/${id}`);
                    showSnackbar('Equipment deleted successfully');
                    fetchEquipment();
                }
            } catch (error) {
                console.error('Error deleting item:', error);
                showSnackbar('Error deleting item', 'error');
            }
        }
    };

    const showSnackbar = (message, severity = 'success') => {
        setSnackbar({
            open: true,
            message,
            severity
        });
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'available':
                return 'success';
            case 'maintenance':
                return 'warning';
            case 'out_of_service':
                return 'error';
            default:
                return 'default';
        }
    };

    return (
        <Box sx={{ p: 3 }}>
            <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
                <Tabs value={activeTab} onChange={(e, newValue) => setActiveTab(newValue)}>
                    <Tab label="Categories" />
                    <Tab label="Equipment" />
                </Tabs>
            </Box>

            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
                <Typography variant="h4" component="h1">
                    {activeTab === 0 ? 'Manage Categories' : 'Manage Equipment'}
                </Typography>
                <Button
                    variant="contained"
                    color="primary"
                    onClick={() => handleOpen()}
                >
                    Add New {activeTab === 0 ? 'Category' : 'Equipment'}
                </Button>
            </Box>

            <TableContainer component={Paper}>
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell>Nssame</TableCell>
                            <TableCell>Description</TableCell>
                            {activeTab === 0 ? (
                                <>
                                    <TableCell>Icon Class</TableCell>
                                    <TableCell>Image URL</TableCell>
                                </>
                            ) : (
                                <TableCell>Status</TableCell>
                            )}
                            <TableCell>Actions</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {activeTab === 0 ? (
                            categories.map((category) => (
                                <TableRow key={category.id}>
                                    <TableCell>{category.name}</TableCell>
                                    <TableCell>{category.description}</TableCell>
                                    <TableCell>{category.icon_class}</TableCell>
                                    <TableCell>{category.image_url}</TableCell>
                                    <TableCell>
                                        <IconButton
                                            color="primary"
                                            onClick={() => handleOpen(category)}
                                        >
                                            <EditIcon />
                                        </IconButton>
                                        <IconButton
                                            color="error"
                                            onClick={() => handleDelete(category.id)}
                                        >
                                            <DeleteIcon />
                                        </IconButton>
                                    </TableCell>
                                </TableRow>
                            ))
                        ) : (
                            equipment.map((item) => (
                                <TableRow key={item.id}>
                                    <TableCell>{item.name}</TableCell>
                                    <TableCell>{item.description}</TableCell>
                                    <TableCell>
                                        <Chip
                                            label={item.status}
                                            color={getStatusColor(item.status)}
                                            size="small"
                                        />
                                    </TableCell>
                                    <TableCell>
                                        <IconButton
                                            color="primary"
                                            onClick={() => handleOpen(item)}
                                        >
                                            <EditIcon />
                                        </IconButton>
                                        <IconButton
                                            color="error"
                                            onClick={() => handleDelete(item.id)}
                                        >
                                            <DeleteIcon />
                                        </IconButton>
                                    </TableCell>
                                </TableRow>
                            ))
                        )}
                    </TableBody>
                </Table>
            </TableContainer>

            <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
                <DialogTitle>
                    {editingItem
                        ? `Edit ${activeTab === 0 ? 'Category' : 'Equipment'}`
                        : `Add New ${activeTab === 0 ? 'Category' : 'Equipment'}`}
                </DialogTitle>
                <DialogContent>
                    <Box component="form" sx={{ mt: 2 }}>
                        <TextField
                            fullWidth
                            label="Name"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            margin="normal"
                            required
                        />
                        <TextField
                            fullWidth
                            label="Description"
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            margin="normal"
                            multiline
                            rows={3}
                        />
                        {activeTab === 0 ? (
                            <>
                                <TextField
                                    fullWidth
                                    label="Icon Class"
                                    name="icon_class"
                                    value={formData.icon_class}
                                    onChange={handleChange}
                                    margin="normal"
                                />
                                <TextField
                                    fullWidth
                                    label="Image URL"
                                    name="image_url"
                                    value={formData.image_url}
                                    onChange={handleChange}
                                    margin="normal"
                                />
                            </>
                        ) : (
                            <TextField
                                fullWidth
                                label="Status"
                                name="status"
                                value={formData.status}
                                onChange={handleChange}
                                margin="normal"
                                select
                                SelectProps={{
                                    native: true
                                }}
                            >
                                <option value="available">Available</option>
                                <option value="maintenance">Maintenance</option>
                                <option value="out_of_service">Out of Service</option>
                            </TextField>
                        )}
                    </Box>
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleClose}>Cancel</Button>
                    <Button onClick={handleSubmit} variant="contained" color="primary">
                        {editingItem ? 'Update' : 'Add'}
                    </Button>
                </DialogActions>
            </Dialog>

            <Snackbar
                open={snackbar.open}
                autoHideDuration={6000}
                onClose={() => setSnackbar({ ...snackbar, open: false })}
            >
                <Alert
                    onClose={() => setSnackbar({ ...snackbar, open: false })}
                    severity={snackbar.severity}
                >
                    {snackbar.message}
                </Alert>
            </Snackbar>
        </Box>
    );
};

export default GererCategory; 