import express from 'express';
import { createClient } from '@supabase/supabase-js';
import { verifyAdmin } from '../middleware/auth.js';

const router = express.Router();

// Initialize Supabase client
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_KEY || process.env.SUPABASE_KEY;

if (!supabaseUrl || !supabaseServiceKey) {
  throw new Error('Missing SUPABASE_URL or SUPABASE_SERVICE_KEY environment variables');
}

const supabase = createClient(supabaseUrl, supabaseServiceKey);

// ============================================
// STATS ENDPOINTS
// ============================================

/**
 * GET /services-page/stats
 * Fetch all stats for services page
 */
router.get('/stats', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('services_page_stats')
      .select('*')
      .order('order_position', { ascending: true });

    if (error) throw error;

    res.json({
      success: true,
      data: data || [],
      message: 'Stats fetched successfully'
    });
  } catch (error) {
    console.error('Error fetching stats:', error);
    res.status(500).json({
      success: false,
      message: error instanceof Error ? error.message : 'Failed to fetch stats'
    });
  }
});

/**
 * PUT /services-page/stats/:id
 * Update a stat
 */
router.put('/stats/:id', verifyAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const { stat_value, stat_label } = req.body;

    if (!stat_value || !stat_label) {
      return res.status(400).json({
        success: false,
        message: 'stat_value and stat_label are required'
      });
    }

    const { data, error } = await supabase
      .from('services_page_stats')
      .update({
        stat_value,
        stat_label,
        updated_at: new Date().toISOString()
      })
      .eq('id', parseInt(id))
      .select();

    if (error) throw error;

    res.json({
      success: true,
      data: data[0],
      message: 'Stat updated successfully'
    });
  } catch (error) {
    console.error('Error updating stat:', error);
    res.status(500).json({
      success: false,
      message: error instanceof Error ? error.message : 'Failed to update stat'
    });
  }
});

// ============================================
// SPECIAL SERVICES ENDPOINTS
// ============================================

/**
 * GET /services-page/special-services
 * Fetch all special services
 */
router.get('/special-services', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('special_services')
      .select('*')
      .order('order_position', { ascending: true });

    if (error) throw error;

    res.json({
      success: true,
      data: data || [],
      message: 'Special services fetched successfully'
    });
  } catch (error) {
    console.error('Error fetching special services:', error);
    res.status(500).json({
      success: false,
      message: error instanceof Error ? error.message : 'Failed to fetch special services'
    });
  }
});

/**
 * POST /services-page/special-services
 * Create a new special service
 */
router.post('/special-services', verifyAdmin, async (req, res) => {
  try {
    const { title, description, price_range, image_url, features, status } = req.body;

    if (!title || !description) {
      return res.status(400).json({
        success: false,
        message: 'title and description are required'
      });
    }

    const { data, error } = await supabase
      .from('special_services')
      .insert({
        title,
        description,
        price_range: price_range || '',
        image_url: image_url || null,
        features: features || [],
        status: status || 'active',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      })
      .select();

    if (error) throw error;

    res.status(201).json({
      success: true,
      data: data[0],
      message: 'Special service created successfully'
    });
  } catch (error) {
    console.error('Error creating special service:', error);
    res.status(500).json({
      success: false,
      message: error instanceof Error ? error.message : 'Failed to create special service'
    });
  }
});

/**
 * PUT /services-page/special-services/:id
 * Update a special service
 */
router.put('/special-services/:id', verifyAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, price_range, image_url, features, status } = req.body;

    if (!title || !description) {
      return res.status(400).json({
        success: false,
        message: 'title and description are required'
      });
    }

    const { data, error } = await supabase
      .from('special_services')
      .update({
        title,
        description,
        price_range: price_range || '',
        image_url: image_url || null,
        features: features || [],
        status: status || 'active',
        updated_at: new Date().toISOString()
      })
      .eq('id', parseInt(id))
      .select();

    if (error) throw error;

    res.json({
      success: true,
      data: data[0],
      message: 'Special service updated successfully'
    });
  } catch (error) {
    console.error('Error updating special service:', error);
    res.status(500).json({
      success: false,
      message: error instanceof Error ? error.message : 'Failed to update special service'
    });
  }
});

/**
 * DELETE /services-page/special-services/:id
 * Delete a special service
 */
router.delete('/special-services/:id', verifyAdmin, async (req, res) => {
  try {
    const { id } = req.params;

    const { error } = await supabase
      .from('special_services')
      .delete()
      .eq('id', parseInt(id));

    if (error) throw error;

    res.json({
      success: true,
      message: 'Special service deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting special service:', error);
    res.status(500).json({
      success: false,
      message: error instanceof Error ? error.message : 'Failed to delete special service'
    });
  }
});

// ============================================
// PREMIUM ADD-ONS ENDPOINTS
// ============================================

/**
 * GET /services-page/premium-addons
 * Fetch all premium add-ons
 */
router.get('/premium-addons', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('services_premium_addons')
      .select('*')
      .order('order_position', { ascending: true });

    if (error) throw error;

    res.json({
      success: true,
      data: data || [],
      message: 'Premium add-ons fetched successfully'
    });
  } catch (error) {
    console.error('Error fetching premium add-ons:', error);
    res.status(500).json({
      success: false,
      message: error instanceof Error ? error.message : 'Failed to fetch premium add-ons'
    });
  }
});

/**
 * POST /services-page/premium-addons
 * Create a new premium add-on
 */
router.post('/premium-addons', verifyAdmin, async (req, res) => {
  try {
    const { title, description, price, status } = req.body;

    if (!title || !description) {
      return res.status(400).json({
        success: false,
        message: 'title and description are required'
      });
    }

    const { data, error } = await supabase
      .from('services_premium_addons')
      .insert({
        title,
        description,
        price: price || null,
        status: status || 'active',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      })
      .select();

    if (error) throw error;

    res.status(201).json({
      success: true,
      data: data[0],
      message: 'Premium add-on created successfully'
    });
  } catch (error) {
    console.error('Error creating premium add-on:', error);
    res.status(500).json({
      success: false,
      message: error instanceof Error ? error.message : 'Failed to create premium add-on'
    });
  }
});

/**
 * PUT /services-page/premium-addons/:id
 * Update a premium add-on
 */
router.put('/premium-addons/:id', verifyAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, price, status } = req.body;

    if (!title || !description) {
      return res.status(400).json({
        success: false,
        message: 'title and description are required'
      });
    }

    const { data, error } = await supabase
      .from('services_premium_addons')
      .update({
        title,
        description,
        price: price || null,
        status: status || 'active',
        updated_at: new Date().toISOString()
      })
      .eq('id', parseInt(id))
      .select();

    if (error) throw error;

    res.json({
      success: true,
      data: data[0],
      message: 'Premium add-on updated successfully'
    });
  } catch (error) {
    console.error('Error updating premium add-on:', error);
    res.status(500).json({
      success: false,
      message: error instanceof Error ? error.message : 'Failed to update premium add-on'
    });
  }
});

/**
 * DELETE /services-page/premium-addons/:id
 * Delete a premium add-on
 */
router.delete('/premium-addons/:id', verifyAdmin, async (req, res) => {
  try {
    const { id } = req.params;

    const { error } = await supabase
      .from('services_premium_addons')
      .delete()
      .eq('id', parseInt(id));

    if (error) throw error;

    res.json({
      success: true,
      message: 'Premium add-on deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting premium add-on:', error);
    res.status(500).json({
      success: false,
      message: error instanceof Error ? error.message : 'Failed to delete premium add-on'
    });
  }
});

export default router;
