// This file contains all of the review-related routes
const express = require('express');
const router = express.Router();
const { createProductReview } = require('../controllers/productController');
const { protect } = require('../middleware/authMiddleware');

// Review routes (these are actually handled in the product routes, but kept here for organization)
router.route('/:productId')
  .post(protect, createProductReview);

module.exports = router;
