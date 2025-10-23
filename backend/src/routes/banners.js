import express from 'express';
import { verifyAdmin } from '../middleware/auth.js';
import { getBanner, getAllBanners, updateBanner, createBanner, activateBanner } from '../utils/banner-db.js';

const router = express.Router();

/**
 * GET /api/banners
 * Get active banner (public endpoint)
 */
router.get('/', async (req, res) => {
  try {
    const banner = await getBanner();
    res.json(banner);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch banner', error: error.message });
  }
});

/**
 * GET /api/banners/admin/all
 * Get all banners (admin only)
 */
router.get('/admin/all', verifyAdmin, async (req, res) => {
  try {
    const banners = await getAllBanners();
    res.json(banners);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch banners', error: error.message });
  }
});

/**
 * PUT /api/banners/admin/update/:id
 * Update banner (admin only)
 */
router.put('/admin/update/:id', verifyAdmin, async (req, res) => {
  try {
    const banner = await updateBanner(req.params.id, req.body);
    res.json({ message: 'Banner updated successfully', banner });
  } catch (error) {
    res.status(500).json({ message: 'Failed to update banner', error: error.message });
  }
});

/**
 * POST /api/banners/admin/create
 * Create a new banner (admin only)
 */
router.post('/admin/create', verifyAdmin, async (req, res) => {
  try {
    const { title, subtitle, isActive } = req.body;

    const banner = await createBanner({
      title,
      subtitle,
      isActive,
    });

    res.status(201).json({ message: 'Banner created successfully', banner });
  } catch (error) {
    res.status(500).json({ message: 'Failed to create banner', error: error.message });
  }
});

/**
 * PUT /api/banners/admin/activate/:id
 * Activate a specific banner (admin only)
 */
router.put('/admin/activate/:id', verifyAdmin, async (req, res) => {
  try {
    const banner = await activateBanner(req.params.id);
    res.json({ message: 'Banner activated successfully', banner });
  } catch (error) {
    res.status(500).json({ message: 'Failed to activate banner', error: error.message });
  }
});

export default router;
