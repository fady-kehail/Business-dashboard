const express = require('express');
const router = express.Router();
const userController = require('../controllers/user.controller');
const { protect, restrictTo } = require('../middleware/auth.middleware');
const { demoGuard } = require('../middleware/demoGuard.middleware');

router.use(protect);

router.get('/', restrictTo('ADMIN'), userController.getAllUsers);
router.patch('/:id', restrictTo('ADMIN'), demoGuard, userController.updateUser);
router.delete('/:id', restrictTo('ADMIN'), demoGuard, userController.deleteUser);

module.exports = router;
