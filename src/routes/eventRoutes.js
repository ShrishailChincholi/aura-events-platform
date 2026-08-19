const router = require('express').Router();
const controller = require('../controllers/eventController');
router.get('/', controller.listEvents);
router.get('/:id', controller.getEvent);
module.exports = router;
