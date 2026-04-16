const router = require('express').Router();
const { getProfile, updateProfile, toggleWishlist, getAllUsers } = require('../controllers/userController');
const { protect, admin } = require('../middleware/auth');

router.get('/profile', protect, getProfile);
router.put('/profile', protect, updateProfile);
router.put('/wishlist/:productId', protect, toggleWishlist);
router.get('/', protect, admin, getAllUsers);

module.exports = router;
