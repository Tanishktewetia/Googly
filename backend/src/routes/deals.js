import express from 'express';
import { verifyAdmin } from '../middleware/auth.js';
import { getDeals, getDealById, createDeal, updateDeal, deleteDeal } from '../utils/deals-db.js';

const router = express.Router();

/**
 * GET /api/deals
 * Get all active deals (public endpoint)
 */
router.get('/', async (req, res) => {
  try {
    const deals = await getDeals();
    // Filter only active deals for public
    const activeDeals = deals.filter(deal => deal.is_active);
    res.json(activeDeals);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch deals', error: error.message });
  }
});

/**
 * GET /api/deals/:id
 * Get a specific deal by ID (public endpoint)
 */
router.get('/:id', async (req, res) => {
  try {
    const deal = await getDealById(req.params.id);
    if (!deal || !deal.is_active) {
      return res.status(404).json({ message: 'Deal not found' });
    }
    res.json(deal);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch deal', error: error.message });
  }
});

/**
 * GET /api/admin/deals
 * Get all deals including inactive (admin only)
 */
router.get('/admin/all', verifyAdmin, async (req, res) => {
  try {
    const deals = await getDeals();
    res.json(deals);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch deals', error: error.message });
  }
});

/**
 * POST /api/admin/deals
 * Create a new deal (admin only)
 */
router.post('/admin/create', verifyAdmin, async (req, res) => {
  try {
    const { title, description, discountPercentage, mainText, items, ctaText, footerText, isActive } = req.body;

    // Validation
    if (!title || !discountPercentage || !mainText || !items) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    const deal = await createDeal({
      title,
      description,
      discountPercentage,
      mainText,
      items,
      ctaText: ctaText || 'Book Now & Save',
      footerText: footerText || '*Offer valid for new and existing customers. T&C apply.',
      isActive: isActive !== false,
    });

    res.status(201).json({ message: 'Deal created successfully', deal });
  } catch (error) {
    res.status(500).json({ message: 'Failed to create deal', error: error.message });
  }
});

/**
 * PUT /api/admin/deals/:id
 * Update an existing deal (admin only)
 */
router.put('/admin/update/:id', verifyAdmin, async (req, res) => {
  try {
    const deal = await updateDeal(req.params.id, req.body);
    res.json({ message: 'Deal updated successfully', deal });
  } catch (error) {
    res.status(500).json({ message: 'Failed to update deal', error: error.message });
  }
});

/**
 * DELETE /api/admin/deals/:id
 * Delete a deal (admin only)
 */
router.delete('/admin/delete/:id', verifyAdmin, async (req, res) => {
  try {
    await deleteDeal(req.params.id);
    res.json({ message: 'Deal deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to delete deal', error: error.message });
  }
});

export default router;
