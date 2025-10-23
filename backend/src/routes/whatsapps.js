import express from 'express'
import { verifyAdmin } from '../middleware/auth.js'
import { getWhatsappConfig, getAllWhatsappConfigs, updateWhatsappConfig, createWhatsappConfig } from '../utils/whatsapp-db.js'

const router = express.Router()

// GET public endpoint - get active whatsapp config
router.get('/', async (req, res) => {
  try {
    const config = await getWhatsappConfig()
    res.json(config)
  } catch (error) {
    console.error('❌ API Error:', error)
    res.status(500).json({ error: 'Failed to fetch whatsapp config' })
  }
})

// GET admin endpoint - get all whatsapp configs
router.get('/admin/all', verifyAdmin, async (req, res) => {
  try {
    const configs = await getAllWhatsappConfigs()
    res.json(configs)
  } catch (error) {
    console.error('❌ API Error:', error)
    res.status(500).json({ error: 'Failed to fetch whatsapp configs' })
  }
})

// PUT admin endpoint - update whatsapp config
router.put('/admin/update/:id', verifyAdmin, async (req, res) => {
  try {
    console.log('🌐 Received PUT request to update whatsapp config')
    console.log('📋 Request body:', req.body)
    console.log('🆔 Config ID:', req.params.id)
    
    const { whatsapp_link, is_active } = req.body

    if (!whatsapp_link) {
      console.warn('⚠️ WhatsApp link not provided')
      return res.status(400).json({ error: 'WhatsApp link is required' })
    }

    console.log('✅ Validation passed, calling updateWhatsappConfig...')
    const config = await updateWhatsappConfig(req.params.id, {
      whatsapp_link,
      is_active
    })

    console.log('📤 Sending response:', { message: 'WhatsApp config updated successfully', config })
    res.json({ message: 'WhatsApp config updated successfully', config })
  } catch (error) {
    console.error('❌ API Error in PUT /admin/update/:id:', error.message)
    console.error('📊 Error details:', error)
    res.status(500).json({ error: error.message || 'Failed to update whatsapp config' })
  }
})

// POST admin endpoint - create new whatsapp config
router.post('/admin/create', verifyAdmin, async (req, res) => {
  try {
    const { whatsapp_link, is_active } = req.body

    if (!whatsapp_link) {
      return res.status(400).json({ error: 'WhatsApp link is required' })
    }

    const config = await createWhatsappConfig({
      whatsapp_link,
      is_active
    })

    res.json({ message: 'WhatsApp config created successfully', config })
  } catch (error) {
    console.error('❌ API Error:', error)
    res.status(500).json({ error: error.message || 'Failed to create whatsapp config' })
  }
})

export default router
