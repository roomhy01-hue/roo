const express = require('express');
const router = express.Router();
const notificationController = require('../controllers/notificationController');
const { protect } = require('../middleware/authMiddleware');

router.get('/', protect, notificationController.listNotifications);
router.post('/chat-message', notificationController.sendChatMessageNotification);

module.exports = router;
