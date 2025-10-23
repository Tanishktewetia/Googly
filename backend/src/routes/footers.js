import express from 'express'
import { verifyAdmin } from '../middleware/auth.js'
import {
  getSocialLinks,
  getAllSocialLinks,
  updateSocialLink,
  createSocialLink,
  getFooterServices,
  getAllFooterServices,
  updateFooterService,
  createFooterService,
  deleteFooterService,
  getFooterContactInfo,
  updateFooterContactInfo,
  getFooterLegalPages,
  getAllFooterLegalPages,
  updateFooterLegalPage,
  getFooterBottomBar,
  getAllFooterBottomBars,
  updateFooterBottomBar
} from '../utils/footer-db.js'

const router = express.Router()

// ============ SOCIAL LINKS ============
// GET public - all active social links
router.get('/social-links', async (req, res) => {
  try {
    console.log('🌐 GET /social-links')
    const links = await getSocialLinks()
    res.json(links)
  } catch (error) {
    console.error('❌ Error:', error.message)
    res.status(500).json({ error: 'Failed to fetch social links' })
  }
})

// GET admin - all social links
router.get('/admin/social-links', verifyAdmin, async (req, res) => {
  try {
    const links = await getAllSocialLinks()
    res.json(links)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// PUT admin - update social link
router.put('/admin/social-links/:id', verifyAdmin, async (req, res) => {
  try {
    console.log('🔄 Updating social link:', req.params.id)
    const link = await updateSocialLink(req.params.id, req.body)
    res.json({ message: 'Social link updated', link })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// POST admin - create social link
router.post('/admin/social-links', verifyAdmin, async (req, res) => {
  try {
    const link = await createSocialLink(req.body)
    res.status(201).json({ message: 'Social link created', link })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// ============ SERVICES ============
// GET public - all active services
router.get('/services', async (req, res) => {
  try {
    console.log('🌐 GET /services')
    const services = await getFooterServices()
    res.json(services)
  } catch (error) {
    console.error('❌ Error:', error.message)
    res.status(500).json({ error: 'Failed to fetch services' })
  }
})

// GET admin - all services
router.get('/admin/services', verifyAdmin, async (req, res) => {
  try {
    const services = await getAllFooterServices()
    res.json(services)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// PUT admin - update service
router.put('/admin/services/:id', verifyAdmin, async (req, res) => {
  try {
    console.log('🔄 Updating service:', req.params.id)
    const service = await updateFooterService(req.params.id, req.body)
    res.json({ message: 'Service updated', service })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// POST admin - create service
router.post('/admin/services', verifyAdmin, async (req, res) => {
  try {
    const service = await createFooterService(req.body)
    res.status(201).json({ message: 'Service created', service })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// DELETE admin - delete service
router.delete('/admin/services/:id', verifyAdmin, async (req, res) => {
  try {
    await deleteFooterService(req.params.id)
    res.json({ message: 'Service deleted' })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// ============ CONTACT INFO ============
// GET public - contact info
router.get('/contact-info', async (req, res) => {
  try {
    console.log('🌐 GET /contact-info')
    const info = await getFooterContactInfo()
    res.json(info)
  } catch (error) {
    console.error('❌ Error:', error.message)
    res.status(500).json({ error: 'Failed to fetch contact info' })
  }
})

// PUT admin - update contact info
router.put('/admin/contact-info/:id', verifyAdmin, async (req, res) => {
  try {
    console.log('🔄 Updating contact info:', req.params.id)
    const info = await updateFooterContactInfo(req.params.id, req.body)
    res.json({ message: 'Contact info updated', info })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// ============ LEGAL PAGES ============
// GET public - all active legal pages
router.get('/legal-pages', async (req, res) => {
  try {
    console.log('🌐 GET /legal-pages')
    const pages = await getFooterLegalPages()
    res.json(pages)
  } catch (error) {
    console.error('❌ Error:', error.message)
    res.status(500).json({ error: 'Failed to fetch legal pages' })
  }
})

// GET admin - all legal pages
router.get('/admin/legal-pages', verifyAdmin, async (req, res) => {
  try {
    const pages = await getAllFooterLegalPages()
    res.json(pages)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// PUT admin - update legal page
router.put('/admin/legal-pages/:id', verifyAdmin, async (req, res) => {
  try {
    console.log('🔄 Updating legal page:', req.params.id)
    const page = await updateFooterLegalPage(req.params.id, req.body)
    res.json({ message: 'Legal page updated', page })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// ============ BOTTOM BAR ============
// GET public - bottom bar
router.get('/bottom-bar', async (req, res) => {
  try {
    console.log('🌐 GET /bottom-bar')
    const bar = await getFooterBottomBar()
    res.json(bar)
  } catch (error) {
    console.error('❌ Error:', error.message)
    res.status(500).json({ error: 'Failed to fetch bottom bar' })
  }
})

// GET admin - all bottom bars
router.get('/admin/bottom-bar', verifyAdmin, async (req, res) => {
  try {
    const bars = await getAllFooterBottomBars()
    res.json(bars)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// PUT admin - update bottom bar
router.put('/admin/bottom-bar/:id', verifyAdmin, async (req, res) => {
  try {
    console.log('🔄 Updating bottom bar:', req.params.id)
    const bar = await updateFooterBottomBar(req.params.id, req.body)
    res.json({ message: 'Bottom bar updated', bar })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

export default router
