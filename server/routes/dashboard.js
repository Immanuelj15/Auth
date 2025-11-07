// server/routes/dashboard.js
const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');

// @route   GET api/dashboard
// @desc    Get protected dashboard data
// @access  Private
router.get('/', auth, (req, res) => {
  // The 'auth' middleware ran, so if we get here, the token is valid.
  // The user's ID is attached to req.user.id
  // You could fetch user-specific data from the DB here if you want.
  
  res.json({
    message: `Welcome to your private dashboard, user ${req.user.id}!`,
    // In a real app, you'd find the user by id and send back their name/email
  });
});

module.exports = router;