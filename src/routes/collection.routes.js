//1- const express = require('express');
// const router = express.Router();

// const collectionController = require('../controllers/collection.controller');

// router.post('/collection/books', collectionController.createBooksCollection);

// module.exports = router;



//2- router.post('/collection/authors', collectionController.insertAuthorImplicit);

// module.exports = router;


//3- router.post('/collection/logs/capped', collectionController.createCappedLogs);


//4- router.post('/collection/books/index', collectionController.createTitleIndexOnBooks);



//5- router.post('/books', collectionController.insertBook);

// module.exports = router;


//6- router.post('/books/batch', collectionController.insertBooksBatch);

// module.exports = router;


//7- router.post('/logs', collectionController.insertLog);


//8- router.patch('/books/:title', collectionController.updateBookYear);



//9- router.get('/books/:title', collectionController.findBookByTitle);

// module.exports = router;



//10- router.get('/books/year', collectionController.findBooksByYearRange);

// module.exports = router;



//11- router.get('/books/genre', collectionController.findBooksByGenre);

// module.exports = router;



//12- router.get('/books/skip-limit', collectionController.getBooksSkipLimitSorted);

// module.exports = router;



//13- router.get('/books/year-integer', collectionController.findBooksWithIntegerYear);

// module.exports = router;



//14- router.get('/books/exclude-genres', collectionController.findBooksExcludingGenres);

// module.exports = router;


//15- router.get('/books/before-year', collectionController.deleteBooksBefore2000);


//16- router.get('/books/aggregate1', collectionController.aggregateBooksAfter2000);


//17- router.get('/books/aggregate2', collectionController.aggregateBooksAfter2000Projected);


//18- router.get('/books/aggregate3', collectionController.aggregateUnwindGenres);


//19- router.get('/books/aggregate4', collectionController.aggregateBooksWithLogs);