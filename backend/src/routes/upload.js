import express from 'express';
import multer from 'multer';
import { createClient } from '@supabase/supabase-js';

const router = express.Router();

// Multer configuration for file upload
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB limit
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed'));
    }
  }
});

// Initialize Supabase client
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;

if (!supabaseUrl || !supabaseKey) {
  throw new Error('Missing SUPABASE_URL or SUPABASE_KEY environment variables');
}

const supabase = createClient(supabaseUrl, supabaseKey);

/**
 * POST /upload/supabase
 * Upload file to Supabase storage
 */
router.post('/supabase', upload.single('file'), async (req, res) => {
  try {
    console.log('Upload request received:', {
      file: req.file ? `${req.file.filename || req.file.originalname} (${req.file.size} bytes)` : 'No file',
      body: req.body,
      headers: req.headers
    });

    if (!req.file) {
      console.error('No file in request');
      return res.status(400).json({ success: false, message: 'No file provided' });
    }

    const { path, bucket } = req.body;

    if (!path || !bucket) {
      console.error('Missing path or bucket:', { path, bucket });
      return res.status(400).json({ success: false, message: 'Missing path or bucket' });
    }

    console.log('Uploading to Supabase:', { bucket, path });

    // Upload to Supabase
    const { data, error } = await supabase.storage
      .from(bucket)
      .upload(path, req.file.buffer, {
        contentType: req.file.mimetype,
        upsert: false
      });

    if (error) {
      console.error('Supabase upload error:', error);
      return res.status(500).json({ success: false, message: `Upload failed: ${error.message}` });
    }

    console.log('Upload successful:', data);

    // Generate public URL
    const publicUrl = `${supabaseUrl}/storage/v1/object/public/${bucket}/${path}`;

    res.json({
      success: true,
      data: {
        path,
        publicUrl,
        bucketPath: `${bucket}/${path}`
      },
      message: 'File uploaded successfully'
    });
  } catch (error) {
    console.error('Upload error:', error);
    res.status(500).json({
      success: false,
      message: error instanceof Error ? error.message : 'Upload failed'
    });
  }
});

/**
 * DELETE /upload/supabase
 * Delete file from Supabase storage
 */
router.delete('/supabase', async (req, res) => {
  try {
    const { path, bucket } = req.body;

    if (!path || !bucket) {
      return res.status(400).json({ success: false, message: 'Missing path or bucket' });
    }

    // Extract file path if it's a full URL
    let filePath = path;
    if (path.includes(`${bucket}/`)) {
      filePath = path.split(`${bucket}/`)[1];
    }

    // Delete from Supabase
    const { error } = await supabase.storage
      .from(bucket)
      .remove([filePath]);

    if (error) {
      console.error('Supabase delete error:', error);
      return res.status(500).json({ success: false, message: `Delete failed: ${error.message}` });
    }

    res.json({
      success: true,
      message: 'File deleted successfully'
    });
  } catch (error) {
    console.error('Delete error:', error);
    res.status(500).json({
      success: false,
      message: error instanceof Error ? error.message : 'Delete failed'
    });
  }
});

export default router;
