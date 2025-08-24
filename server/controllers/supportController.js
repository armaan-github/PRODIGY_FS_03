const SupportTicket = require('../models/supportTicketModel');

// @desc    Create a new support ticket
// @route   POST /api/support
// @access  Private
const createSupportTicket = async (req, res) => {
  try {
    const { subject, description, priority, category } = req.body;

    const ticket = new SupportTicket({
      user: req.user._id,
      subject,
      description,
      priority,
      category,
      messages: [
        {
          sender: 'customer',
          message: description,
        },
      ],
    });

    const createdTicket = await ticket.save();
    res.status(201).json(createdTicket);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Get all tickets for a user
// @route   GET /api/support
// @access  Private
const getUserTickets = async (req, res) => {
  try {
    const tickets = await SupportTicket.find({ user: req.user._id }).sort({
      createdAt: -1,
    });
    res.json(tickets);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Get a single ticket by ID
// @route   GET /api/support/:id
// @access  Private
const getTicketById = async (req, res) => {
  try {
    const ticket = await SupportTicket.findById(req.params.id);

    if (!ticket) {
      return res.status(404).json({ message: 'Ticket not found' });
    }

    // Check if the ticket belongs to the requesting user or if user is admin
    if (
      ticket.user.toString() !== req.user._id.toString() &&
      !req.user.isAdmin
    ) {
      return res.status(401).json({ message: 'Not authorized' });
    }

    res.json(ticket);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Add a message to a ticket
// @route   POST /api/support/:id/message
// @access  Private
const addTicketMessage = async (req, res) => {
  try {
    const { message } = req.body;
    const ticket = await SupportTicket.findById(req.params.id);

    if (!ticket) {
      return res.status(404).json({ message: 'Ticket not found' });
    }

    // Check if the ticket belongs to the requesting user or if user is admin
    const isAdmin = req.user.isAdmin;
    const isOwner = ticket.user.toString() === req.user._id.toString();

    if (!isOwner && !isAdmin) {
      return res.status(401).json({ message: 'Not authorized' });
    }

    const newMessage = {
      sender: isAdmin ? 'support' : 'customer',
      message,
    };

    ticket.messages.push(newMessage);

    // If support is responding to an open ticket, change status to in-progress
    if (isAdmin && ticket.status === 'open') {
      ticket.status = 'in-progress';
    }

    const updatedTicket = await ticket.save();
    res.status(201).json(updatedTicket);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Update ticket status
// @route   PUT /api/support/:id/status
// @access  Private
const updateTicketStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const ticket = await SupportTicket.findById(req.params.id);

    if (!ticket) {
      return res.status(404).json({ message: 'Ticket not found' });
    }

    // Check if user is authorized to update status
    const isAdmin = req.user.isAdmin;
    const isOwner = ticket.user.toString() === req.user._id.toString();

    if (!isOwner && !isAdmin) {
      return res.status(401).json({ message: 'Not authorized' });
    }

    // If user is not admin, they can only close the ticket
    if (!isAdmin && status !== 'closed') {
      return res.status(400).json({
        message: 'Customers can only close tickets, not change other statuses',
      });
    }

    ticket.status = status;
    const updatedTicket = await ticket.save();
    res.json(updatedTicket);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
};

module.exports = {
  createSupportTicket,
  getUserTickets,
  getTicketById,
  addTicketMessage,
  updateTicketStatus,
};
