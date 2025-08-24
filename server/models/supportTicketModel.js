const mongoose = require('mongoose');

const supportTicketSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: 'User',
    },
    subject: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      enum: ['open', 'in-progress', 'resolved', 'closed'],
      default: 'open',
    },
    priority: {
      type: String,
      enum: ['low', 'medium', 'high', 'urgent'],
      default: 'medium',
    },
    category: {
      type: String,
      enum: ['order', 'payment', 'product', 'shipping', 'account', 'other'],
      default: 'other',
    },
    messages: [
      {
        sender: { 
          type: String, 
          enum: ['customer', 'support'],
          required: true 
        },
        message: { 
          type: String, 
          required: true 
        },
        timestamp: { 
          type: Date, 
          default: Date.now 
        },
      },
    ],
  },
  {
    timestamps: true,
  }
);

const SupportTicket = mongoose.model('SupportTicket', supportTicketSchema);

module.exports = SupportTicket;
