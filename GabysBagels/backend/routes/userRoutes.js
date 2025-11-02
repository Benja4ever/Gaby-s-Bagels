const express = require('express');
const router = express.Router();
const { createUser, loginUser, getAllUsers } = require('../controllers/userController');
const upload = require('../middlewares/upload');

router.post('/', (req, res, next) => {
  if (req.headers['content-type']?.includes('multipart/form-data')) {
    upload.single('imagen')(req, res, next);
  } else {
    next();
  }
}, createUser);

router.post('/login', loginUser);
router.get('/', getAllUsers);

module.exports = router;