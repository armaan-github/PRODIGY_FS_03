const express = require('express');
const router = express.Router();
const {
  createSupportTicket,
  getUserTickets,
  getTicketById,
  addTicketMessage,
  updateTicketStatus,
} = require('../controllers/supportController');
const { protect } = require('../middleware/authMiddleware');

router.route('/')
  .post(protect, createSupportTicket)
  .get(protect, getUserTickets);

router.route('/:id')
  .get(protect, getTicketById);

router.route('/:id/message')
  .post(protect, addTicketMessage);

router.route('/:id/status')
  .put(protect, updateTicketStatus);

module.exports = router;
