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

// ============================================================
// GALLERY ITEMS ENDPOINTS
// ============================================================

// GET all gallery items ordered by position
router.get('/items', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('gallery_items')
      .select('*')
      .eq('is_active', true)
      .order('order_position', { ascending: true });

    if (error) throw error;

    res.json(data || []);
  } catch (error) {
    console.error('Error fetching gallery items:', error);
    res.status(500).json({ error: error.message });
  }
});

// CREATE new gallery item
router.post('/items', verifyAdmin, async (req, res) => {
  try {
    const { title, description, image_url, tags, is_featured, is_active, order_position } = req.body;

    if (!title || !description || !image_url) {
      return res.status(400).json({ error: 'Title, description, and image_url are required' });
    }

    const { data, error } = await supabase
      .from('gallery_items')
      .insert([
        {
          title,
          description,
          image_url,
          tags: tags || [],
          is_featured: is_featured || false,
          is_active: is_active !== undefined ? is_active : true,
          order_position: order_position || 999,
          created_at: new Date(),
          updated_at: new Date(),
        }
      ])
      .select();

    if (error) throw error;

    res.status(201).json(data[0]);
  } catch (error) {
    console.error('Error creating gallery item:', error);
    res.status(500).json({ error: error.message });
  }
});

// UPDATE gallery item
router.put('/items/:id', verifyAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, image_url, tags, is_featured, is_active, order_position } = req.body;

    if (!title || !description || !image_url) {
      return res.status(400).json({ error: 'Title, description, and image_url are required' });
    }

    const { data, error } = await supabase
      .from('gallery_items')
      .update({
        title,
        description,
        image_url,
        tags: tags || [],
        is_featured: is_featured || false,
        is_active: is_active !== undefined ? is_active : true,
        order_position: order_position || 999,
        updated_at: new Date(),
      })
      .eq('id', id)
      .select();

    if (error) throw error;

    if (!data || data.length === 0) {
      return res.status(404).json({ error: 'Gallery item not found' });
    }

    res.json(data[0]);
  } catch (error) {
    console.error('Error updating gallery item:', error);
    res.status(500).json({ error: error.message });
  }
});

// DELETE gallery item
router.delete('/items/:id', verifyAdmin, async (req, res) => {
  try {
    const { id } = req.params;

    // Get item first to find the image URL
    const { data: itemData, error: fetchError } = await supabase
      .from('gallery_items')
      .select('image_url')
      .eq('id', id)
      .single();

    if (fetchError || !itemData) {
      return res.status(404).json({ error: 'Gallery item not found' });
    }

    // Delete the item from database
    const { error: deleteError } = await supabase
      .from('gallery_items')
      .delete()
      .eq('id', id);

    if (deleteError) throw deleteError;

    // Try to delete the image from storage
    try {
      const imageUrl = itemData.image_url;
      if (imageUrl && imageUrl.includes('gallery-')) {
        // Extract bucket and file path from Supabase URL
        const urlParts = imageUrl.split('/');
        const filename = urlParts[urlParts.length - 1];
        
        await supabase.storage
          .from('gallery-items')
          .remove([filename]);
      }
    } catch (storageError) {
      console.error('Error deleting image from storage:', storageError);
      // Don't fail the deletion if image removal fails
    }

    res.json({ message: 'Gallery item deleted successfully' });
  } catch (error) {
    console.error('Error deleting gallery item:', error);
    res.status(500).json({ error: error.message });
  }
});

export default router;
