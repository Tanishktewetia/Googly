import express from 'express'
import { verifyAdmin } from '../middleware/auth.js'
import { getNavbarConfig, getAllNavbarConfigs, updateNavbarConfig, createNavbarConfig } from '../utils/navbar-db.js'

const router = express.Router()

// GET public endpoint - get active navbar config
router.get('/', async (req, res) => {
  try {
    const config = await getNavbarConfig()
    res.json(config)
  } catch (error) {
    console.error('❌ API Error:', error)
    res.status(500).json({ error: 'Failed to fetch navbar config' })
  }
})

// GET admin endpoint - get all navbar configs
router.get('/admin/all', verifyAdmin, async (req, res) => {
  try {
    const configs = await getAllNavbarConfigs()
    res.json(configs)
  } catch (error) {
    console.error('❌ API Error:', error)
    res.status(500).json({ error: 'Failed to fetch navbar configs' })
  }
})

// PUT admin endpoint - update navbar config
router.put('/admin/update/:id', verifyAdmin, async (req, res) => {
  try {
    console.log('🌐 Received PUT request to update navbar config')
    console.log('📋 Request body:', req.body)
    console.log('🆔 Config ID:', req.params.id)
    
    const { phone_number, is_active } = req.body

    if (!phone_number) {
      console.warn('⚠️ Phone number not provided')
      return res.status(400).json({ error: 'Phone number is required' })
    }

    console.log('✅ Validation passed, calling updateNavbarConfig...')
    const config = await updateNavbarConfig(req.params.id, {
      phone_number,
      is_active
    })

    console.log('📤 Sending response:', { message: 'Navbar config updated successfully', config })
    res.json({ message: 'Navbar config updated successfully', config })
  } catch (error) {
    console.error('❌ API Error in PUT /admin/update/:id:', error.message)
    console.error('📊 Error details:', error)
    res.status(500).json({ error: error.message || 'Failed to update navbar config' })
  }
})

// POST admin endpoint - create new navbar config
router.post('/admin/create', verifyAdmin, async (req, res) => {
  try {
    const { phone_number, is_active } = req.body

    if (!phone_number) {
      return res.status(400).json({ error: 'Phone number is required' })
    }

    const config = await createNavbarConfig({
      phone_number,
      is_active
    })

    res.json({ message: 'Navbar config created successfully', config })
  } catch (error) {
    console.error('❌ API Error:', error)
    res.status(500).json({ error: error.message || 'Failed to create navbar config' })
  }
})

export default router
