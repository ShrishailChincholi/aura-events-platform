const router = require('express').Router();
const controller = require('../controllers/bookingController');
router.get('/', controller.listBookings);
router.post('/', controller.createBooking);
module.exports = router;
