const express = require('express');
const router = express.Router();
const {
    createItem,
    getAllItems,
    getItemById,
    updateItem,
    deleteItem
} = require('../controllers/itemController');
const { itemValidation } = require('../middleware/validation');
const { protect, admin } = require('../middleware/auth');

// Public routes
router.get('/', getAllItems);
router.get('/:id', getItemById);

// Admin only routes
router.post('/', protect, admin, itemValidation, createItem);
router.put('/:id', protect, admin, itemValidation, updateItem);
router.delete('/:id', protect, admin, deleteItem);

module.exports = router;
