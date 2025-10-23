import express from 'express';
import { verifyAdmin } from '../middleware/auth.js';
import {
  getAllStats,
  getStatById,
  updateStat,
  getAllServices,
  getServiceById,
  createService,
  updateService,
  deleteService,
  getAllMemberships,
  getMembershipById,
  updateMembership,
} from '../utils/home-page-db.js';

const router = express.Router();

// ============================================================
// PUBLIC ENDPOINTS - READ ONLY
// ============================================================

// Get all stats
router.get('/stats', async (req, res) => {
  try {
    const stats = await getAllStats();
    res.json({ success: true, data: stats });
  } catch (error) {
    console.error('Error fetching stats:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch stats',
      error: error.message,
    });
  }
});

// Get all services
router.get('/services', async (req, res) => {
  try {
    const services = await getAllServices();
    res.json({ success: true, data: services });
  } catch (error) {
    console.error('Error fetching services:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch services',
      error: error.message,
    });
  }
});

// Get all memberships
router.get('/memberships', async (req, res) => {
  try {
    const memberships = await getAllMemberships();
    res.json({ success: true, data: memberships });
  } catch (error) {
    console.error('Error fetching memberships:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch memberships',
      error: error.message,
    });
  }
});

// ============================================================
// ADMIN ENDPOINTS - WRITE ACCESS
// ============================================================

// Update stat
router.put('/stats/:id', verifyAdmin, async (req, res) => {
  try {
    const stat = await updateStat(req.params.id, req.body);
    res.json({ success: true, data: stat });
  } catch (error) {
    console.error('Error updating stat:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update stat',
      error: error.message,
    });
  }
});

// Create service
router.post('/services', verifyAdmin, async (req, res) => {
  try {
    const service = await createService(req.body);
    res.json({ success: true, data: service });
  } catch (error) {
    console.error('Error creating service:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to create service',
      error: error.message,
    });
  }
});

// Update service
router.put('/services/:id', verifyAdmin, async (req, res) => {
  try {
    const service = await updateService(req.params.id, req.body);
    res.json({ success: true, data: service });
  } catch (error) {
    console.error('Error updating service:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update service',
      error: error.message,
    });
  }
});

// Delete service
router.delete('/services/:id', verifyAdmin, async (req, res) => {
  try {
    await deleteService(req.params.id);
    res.json({ success: true, message: 'Service deleted' });
  } catch (error) {
    console.error('Error deleting service:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to delete service',
      error: error.message,
    });
  }
});

// Update membership
router.put('/memberships/:id', verifyAdmin, async (req, res) => {
  try {
    const membership = await updateMembership(req.params.id, req.body);
    res.json({ success: true, data: membership });
  } catch (error) {
    console.error('Error updating membership:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update membership',
      error: error.message,
    });
  }
});

export default router;
