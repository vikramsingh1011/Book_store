const express = require('express');
const controller = require('../Controller/book_controller');    
const router = express.Router();

router.get('/', controller.getAllBooks);

module.exports = router;
