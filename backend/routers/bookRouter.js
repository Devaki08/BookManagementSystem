const express = require('express');
const router = express.Router();
const bookController = require('../controllers/bookController');
const upload = require('../services/fileUploadService');

// Routes
router.post('/createbook',  bookController.createBook);
router.get('/getbook', bookController.getBooks);
router.get('/getbookbyid/:id', bookController.getBookById);
router.put('/updatebook/:id', bookController.updateBook);
router.delete('/deletebook/:id', bookController.deleteBook);

module.exports = router;
