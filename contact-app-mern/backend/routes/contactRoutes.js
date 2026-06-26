import express from 'express';
import rateLimit from 'express-rate-limit';
import {
  createContact,
  getAllContacts,
  getContactById,
  updateContactStatus,
  deleteContact,
  getContactStats,
} from '../controllers/contactController.js';

const router = express.Router();

// Rate limiting - prevent spam
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, // limit each IP to 5 requests per windowMs
  message: 'Too many contact submissions from this IP, please try again later.',
});

// Public routes
router.post('/', limiter, createContact); // Submit contact form

// Admin/Private routes (in production, add authentication middleware)
router.get('/', getAllContacts); // Get all contacts
router.get('/stats/overview', getContactStats); // Get statistics
router.get('/:id', getContactById); // Get single contact
router.put('/:id', updateContactStatus); // Update status
router.delete('/:id', deleteContact); // Delete contact

export default router;
