import express from 'express';
import { verifyAdmin } from '../middleware/auth.js';
import {
  getAllStats,
  getStatById,
  updateStat,
  getAllTeamMembers,
  getTeamMemberById,
  createTeamMember,
  updateTeamMember,
  deleteTeamMember,
  getAllJourney,
  getJourneyById,
  updateJourney,
} from '../utils/about-db.js';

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

// Get single stat
router.get('/stats/:id', async (req, res) => {
  try {
    const stat = await getStatById(req.params.id);
    if (!stat) {
      return res.status(404).json({ success: false, message: 'Stat not found' });
    }
    res.json({ success: true, data: stat });
  } catch (error) {
    console.error('Error fetching stat:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch stat',
      error: error.message,
    });
  }
});

// Get all team members
router.get('/team', async (req, res) => {
  try {
    const team = await getAllTeamMembers();
    res.json({ success: true, data: team });
  } catch (error) {
    console.error('Error fetching team members:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch team members',
      error: error.message,
    });
  }
});

// Get single team member
router.get('/team/:id', async (req, res) => {
  try {
    const member = await getTeamMemberById(req.params.id);
    if (!member) {
      return res.status(404).json({ success: false, message: 'Team member not found' });
    }
    res.json({ success: true, data: member });
  } catch (error) {
    console.error('Error fetching team member:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch team member',
      error: error.message,
    });
  }
});

// Get all journey events
router.get('/journey', async (req, res) => {
  try {
    const journey = await getAllJourney();
    res.json({ success: true, data: journey });
  } catch (error) {
    console.error('Error fetching journey:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch journey',
      error: error.message,
    });
  }
});

// Get single journey event
router.get('/journey/:id', async (req, res) => {
  try {
    const event = await getJourneyById(req.params.id);
    if (!event) {
      return res.status(404).json({ success: false, message: 'Journey event not found' });
    }
    res.json({ success: true, data: event });
  } catch (error) {
    console.error('Error fetching journey event:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch journey event',
      error: error.message,
    });
  }
});


// ============================================================
// ADMIN ENDPOINTS - STATS (EDIT ONLY, NO DELETE)
// ============================================================

router.put('/stats/:id', verifyAdmin, async (req, res) => {
  try {
    const { value, label, description } = req.body;

    if (!value || !label) {
      return res.status(400).json({
        success: false,
        message: 'Value and label are required',
      });
    }

    const stat = await updateStat(req.params.id, {
      value,
      label,
      description,
    });

    res.json({ success: true, data: stat, message: 'Stat updated successfully' });
  } catch (error) {
    console.error('Error updating stat:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update stat',
      error: error.message,
    });
  }
});


// ============================================================
// ADMIN ENDPOINTS - TEAM MEMBERS (ADD, EDIT, DELETE)
// ============================================================

router.post('/team', verifyAdmin, async (req, res) => {
  try {
    const { name, title, experience, specialization, credentials, photo_url, photo_bucket_path } = req.body;

    if (!name || !title) {
      return res.status(400).json({
        success: false,
        message: 'Name and title are required',
      });
    }

    const member = await createTeamMember({
      name,
      title,
      experience,
      specialization,
      credentials,
      photo_url,
      photo_bucket_path,
      display_order: 999, // Will be reordered by admin
    });

    res.status(201).json({ success: true, data: member, message: 'Team member added successfully' });
  } catch (error) {
    console.error('Error creating team member:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to create team member',
      error: error.message,
    });
  }
});

router.put('/team/:id', verifyAdmin, async (req, res) => {
  try {
    const { name, title, experience, specialization, credentials, photo_url, photo_bucket_path, display_order } = req.body;

    if (!name || !title) {
      return res.status(400).json({
        success: false,
        message: 'Name and title are required',
      });
    }

    const member = await updateTeamMember(req.params.id, {
      name,
      title,
      experience,
      specialization,
      credentials,
      photo_url,
      photo_bucket_path,
      display_order,
    });

    res.json({ success: true, data: member, message: 'Team member updated successfully' });
  } catch (error) {
    console.error('Error updating team member:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update team member',
      error: error.message,
    });
  }
});

router.delete('/team/:id', verifyAdmin, async (req, res) => {
  try {
    await deleteTeamMember(req.params.id);
    res.json({ success: true, message: 'Team member deleted successfully' });
  } catch (error) {
    console.error('Error deleting team member:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to delete team member',
      error: error.message,
    });
  }
});


// ============================================================
// ADMIN ENDPOINTS - JOURNEY (EDIT ONLY, NO DELETE)
// ============================================================

router.put('/journey/:id', verifyAdmin, async (req, res) => {
  try {
    const { year, title, description, event_type } = req.body;

    if (!year || !title) {
      return res.status(400).json({
        success: false,
        message: 'Year and title are required',
      });
    }

    const event = await updateJourney(req.params.id, {
      year,
      title,
      description,
      event_type,
    });

    res.json({ success: true, data: event, message: 'Journey event updated successfully' });
  } catch (error) {
    console.error('Error updating journey event:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update journey event',
      error: error.message,
    });
  }
});


export default router;
