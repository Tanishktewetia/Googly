import express from 'express';
import { verifyAdmin } from '../middleware/auth.js';
import {
  getAllContactMethods,
  getContactMethodById,
  updateContactMethod,
  getAllHours,
  getHourById,
  updateHour,
  getAllQuickFacts,
  getQuickFactById,
  updateQuickFact,
  getLocationInfo,
  updateLocationInfo,
  getAllFAQ,
  getFAQById,
  createFAQ,
  updateFAQ,
  deleteFAQ,
  getAllContactPageData,
} from '../utils/contact-db.js';

const router = express.Router();

// ============================================================
// PUBLIC ENDPOINTS - READ ONLY
// ============================================================

// Get all contact methods (Call Us, Email Us, Visit Us)
router.get('/methods', async (req, res) => {
  try {
    const data = await getAllContactMethods();
    res.json({ success: true, data });
  } catch (error) {
    console.error('Error fetching contact methods:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch contact methods',
      error: error.message,
    });
  }
});

// Get all hours of operation
router.get('/hours', async (req, res) => {
  try {
    const data = await getAllHours();
    res.json({ success: true, data });
  } catch (error) {
    console.error('Error fetching hours:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch hours',
      error: error.message,
    });
  }
});

// Get all quick facts
router.get('/quick-facts', async (req, res) => {
  try {
    const data = await getAllQuickFacts();
    res.json({ success: true, data });
  } catch (error) {
    console.error('Error fetching quick facts:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch quick facts',
      error: error.message,
    });
  }
});

// Get location info
router.get('/location', async (req, res) => {
  try {
    const data = await getLocationInfo();
    res.json({ success: true, data });
  } catch (error) {
    console.error('Error fetching location info:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch location info',
      error: error.message,
    });
  }
});

// Get all FAQ items
router.get('/faq', async (req, res) => {
  try {
    const data = await getAllFAQ();
    res.json({ success: true, data });
  } catch (error) {
    console.error('Error fetching FAQ:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch FAQ',
      error: error.message,
    });
  }
});

// Get all contact page data
router.get('/all', async (req, res) => {
  try {
    const data = await getAllContactPageData();
    res.json({ success: true, data });
  } catch (error) {
    console.error('Error fetching all contact page data:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching contact data',
      error: error.message,
    });
  }
});

// ============================================================
// ADMIN ENDPOINTS - CREATE, UPDATE, DELETE
// ============================================================

// Update contact method
router.put('/methods/:id', verifyAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const { title, primary_text, secondary_text, tertiary_text, button_text, button_link } = req.body;

    const data = await updateContactMethod(id, {
      title,
      primary_text,
      secondary_text,
      tertiary_text,
      button_text,
      button_link,
    });

    res.json({ success: true, message: 'Contact method updated successfully', data });
  } catch (error) {
    console.error('Error updating contact method:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update contact method',
      error: error.message,
    });
  }
});

// Update hour of operation
router.put('/hours/:id', verifyAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const { day, opening_time, closing_time, status } = req.body;

    const data = await updateHour(id, {
      day,
      opening_time,
      closing_time,
      status,
    });

    res.json({ success: true, message: 'Hours updated successfully', data });
  } catch (error) {
    console.error('Error updating hours:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update hours',
      error: error.message,
    });
  }
});

// Update quick fact
router.put('/quick-facts/:id', verifyAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const { fact_text, icon_name } = req.body;

    const data = await updateQuickFact(id, {
      fact_text,
      icon_name,
    });

    res.json({ success: true, message: 'Quick fact updated successfully', data });
  } catch (error) {
    console.error('Error updating quick fact:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update quick fact',
      error: error.message,
    });
  }
});

// Update location info
router.put('/location/:id', verifyAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const { address_line1, address_line2, address_line3, phone_number, directions_url, latitude, longitude } = req.body;

    const data = await updateLocationInfo(id, {
      address_line1,
      address_line2,
      address_line3,
      phone_number,
      directions_url,
      latitude,
      longitude,
    });

    res.json({ success: true, message: 'Location updated successfully', data });
  } catch (error) {
    console.error('Error updating location:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update location',
      error: error.message,
    });
  }
});

// Create FAQ item
router.post('/faq', verifyAdmin, async (req, res) => {
  try {
    const { question, answer, display_order } = req.body;

    const data = await createFAQ(question, answer, display_order);

    res.json({ success: true, message: 'FAQ item created successfully', data });
  } catch (error) {
    console.error('Error creating FAQ:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to create FAQ item',
      error: error.message,
    });
  }
});

// Update FAQ item
router.put('/faq/:id', verifyAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const { question, answer, display_order } = req.body;

    const data = await updateFAQ(id, {
      question,
      answer,
      display_order,
    });

    res.json({ success: true, message: 'FAQ item updated successfully', data });
  } catch (error) {
    console.error('Error updating FAQ:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update FAQ item',
      error: error.message,
    });
  }
});

// Delete FAQ item
router.delete('/faq/:id', verifyAdmin, async (req, res) => {
  try {
    const { id } = req.params;

    await deleteFAQ(id);

    res.json({ success: true, message: 'FAQ item deleted successfully' });
  } catch (error) {
    console.error('Error deleting FAQ:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to delete FAQ item',
      error: error.message,
    });
  }
});

export default router;
