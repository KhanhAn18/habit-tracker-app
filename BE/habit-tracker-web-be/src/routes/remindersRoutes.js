const express = require('express');
const router = express.Router();
const auth = require('../midlewares/authMiddleware');
const ctrl = require('../controllers/reminderController');

router.use(auth);

router.post('/', ctrl.createReminder);
router.get('/', ctrl.getReminders);
router.get('/:id', ctrl.getReminder);
router.put('/:id', ctrl.updateReminder);
router.delete('/:id', ctrl.deleteReminder);

module.exports = router;
