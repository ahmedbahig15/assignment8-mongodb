//1- const connectDB = require('../config/db');

// exports.createBooksCollection = async (req, res) => {
//   try {
//     const db = await connectDB();

//     // Check if collection already exists
//     const collections = await db.listCollections({ name: 'books' }).toArray();
//     if (collections.length > 0) {
//       return res.status(200).json({ ok: 1, message: 'Collection "books" already exists' });
//     }

//     // Create collection with validator
//     await db.createCollection('books', {
//       validator: {
//         $jsonSchema: {
//           bsonType: 'object',
//           required: ['title'],
//           properties: {
//             title: {
//               bsonType: 'string',
//               minLength: 1,          
//               description: 'must be a non-empty string and is required'
//             }
        
//           },
//           additionalProperties: true   
//         }
//       },
//       validationLevel: 'strict',       
//       validationAction: 'error'       
//     })

//     res.status(201).json({ ok: 1 });
//   } catch (err) {
//     console.error(err);
//     if (err.codeName === 'NamespaceExists') {
//       return res.status(200).json({ ok: 1, message: 'Collection already exists' });
//     }
//     res.status(500).json({ error: err.message });
//   }
// };



//2- exports.insertAuthorImplicit = async (req, res) => {
//   try {
//     const db = await connectDB();
    
//     const authorData = req.body;

//     // Basic check (optional but good practice)
//     if (!authorData.name || typeof authorData.name !== 'string' || authorData.name.trim() === '') {
//       return res.status(400).json({ 
//         error: 'Field "name" is required and must be a non-empty string' 
//       });
//     }

//     const result = await db.collection('authors').insertOne(authorData);

//     res.status(201).json({
//       acknowledged: result.acknowledged,
//       insertedId: result.insertedId.toString()   // convert ObjectId to string for clean JSON
//     });

//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ 
//       error: err.message || 'Failed to insert author' 
//     });
//   }
// };




//3- exports.createCappedLogs = async (req, res) => {
//   try {
//     const db = await connectDB();

//     // Check if collection already exists
//     const collections = await db.listCollections({ name: 'logs' }).toArray();
//     if (collections.length > 0) {
//       return res.status(200).json({ ok: 1, message: 'Capped collection "logs" already exists' });
//     }

//     // Create capped collection: 1MB = 1024 * 1024 bytes
//     await db.createCollection('logs', {
//       capped: true,
//       size: 1024 * 1024,          // 1 MiB
//       max: 10000                  // optional: max documents (helps prevent overflow)
//     });

//     res.status(201).json({ ok: 1 });
//   } catch (err) {
//     console.error(err);
//     if (err.codeName === 'NamespaceExists') {
//       return res.status(200).json({ ok: 1 });
//     }
//     res.status(500).json({ error: err.message });
//   }
// };


//4- exports.createTitleIndexOnBooks = async (req, res) => {
//   try {
//     const db = await connectDB();

//     // Create ascending index on title
//     const result = await db.collection('books').createIndex(
//       { title: 1 }, 
//       { 
//         name: "title_1",          
//         unique: false             
//       }
//     );

//     res.status(201).json({
//       ok: 1,
//       indexName: result
//     });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ error: err.message });
//   }
// };




//5- exports.insertBook = async (req, res) => {
//   try {
//     const db = await connectDB();
    
//     const bookData = req.body;

//     if (!bookData.title || typeof bookData.title !== 'string' || bookData.title.trim() === '') {
//       return res.status(400).json({ 
//         error: 'Field "title" is required and must be a non-empty string' 
//       });
//     }

//     const result = await db.collection('books').insertOne(bookData);

//     res.status(201).json({
//       acknowledged: result.acknowledged,
//       insertedId: result.insertedId.toString()
//     });

//   } catch (err) {
//     console.error(err);

    
//     if (err.code === 121) {  
//       return res.status(400).json({
//         error: 'Document validation failed – title must be a non-empty string'
//       });
//     }

//     res.status(500).json({ 
//       error: err.message || 'Failed to insert book' 
//     });
//   }
// };




//6- exports.insertBooksBatch = async (req, res) => {
//   try {
//     const db = await connectDB();
    
//     const booksArray = req.body;

//     if (!Array.isArray(booksArray) || booksArray.length < 3) {
//       return res.status(400).json({ 
//         error: 'Request body must be an array containing at least 3 book objects' 
//       });
//     }

//     for (const book of booksArray) {
//       if (!book.title || typeof book.title !== 'string' || book.title.trim() === '') {
//         return res.status(400).json({ 
//           error: 'Each book must have a non-empty "title" field' 
//         });
//       }
//     }

//     const result = await db.collection('books').insertMany(booksArray, { ordered: true });

//     const insertedIds = {};
//     result.insertedIds.forEach((id, index) => {
//       insertedIds[index] = id.toString();
//     });

//     res.status(201).json({
//       acknowledged: result.acknowledged,
//       insertedIds
//     });

//   } catch (err) {
//     console.error(err);

//     if (err.code === 121) {
//       return res.status(400).json({
//         error: 'One or more documents failed validation (title must be non-empty string)'
//       });
//     }

//     res.status(500).json({ 
//       error: err.message || 'Failed to insert books batch' 
//     });
//   }
// };




//7- exports.insertLog = async (req, res) => {
//   try {
//     const db = await connectDB();
    
//     const logData = req.body;

//     if (!logData.book_id || !logData.action) {
//       return res.status(400).json({ 
//         error: 'Fields "book_id" and "action" are required' 
//       });
//     }

//     const result = await db.collection('logs').insertOne({
//       ...logData,
//       timestamp: new Date()  
//     });

//     res.status(201).json({
//       acknowledged: result.acknowledged,
//       insertedId: result.insertedId.toString()
//     });

//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ 
//       error: err.message || 'Failed to insert log' 
//     });
//   }
// };



//8- exports.updateBookYear = async (req, res) => {
//   try {
//     const db = await connectDB();
    
//     const title = req.params.title;   // "Future"
//     const newYear = 2022;

//     const result = await db.collection('books').updateOne(
//       { title: title },                     // filter
//       { $set: { year: newYear } }           // update
//     );

//     res.status(200).json({
//       acknowledged: result.acknowledged,
//       matchedCount: result.matchedCount,
//       modifiedCount: result.modifiedCount
//     });

//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ 
//       error: err.message || 'Failed to update book' 
//     });
//   }
// };



//9- exports.findBookByTitle = async (req, res) => {
//   try {
//     const db = await connectDB();
    
//     const title = req.params.title;  

//     const book = await db.collection('books').findOne(
//       { title: title },
//       { projection: { _id: 1, title: 1, author: 1, year: 1, genres: 1 } }  
//     );

//     if (!book) {
//       return res.status(404).json({
//         message: `Book with title "${title}" not found`
//       });
//     }

//     // Convert _id to string for clean JSON
//     book._id = book._id.toString();

//     res.status(200).json(book);

//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ 
//       error: err.message || 'Failed to find book' 
//     });
//   }
// };




//10- exports.findBooksByYearRange = async (req, res) => {
//   try {
//     const db = await connectDB();

//     const fromYear = parseInt(req.query.from) || 1990;
//     const toYear   = parseInt(req.query.to)   || 2010;

//     const query = {
//       year: {
//         $gte: fromYear,
//         $lte: toYear
//       }
//     };

//     const books = await db.collection('books')
//       .find(query)
//       .sort({ year: 1 })                    
//       .toArray();

//     const formattedBooks = books.map(book => ({
//       ...book,
//       _id: book._id.toString()
//     }));

//     res.status(200).json(formattedBooks);

//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ 
//       error: err.message || 'Failed to fetch books by year range' 
//     });
//   }
// };



//11- exports.findBooksByGenre = async (req, res) => {
//   try {
//     const db = await connectDB();

//     const genre = req.query.genre;  

//     if (!genre) {
//       return res.status(400).json({
//         error: 'Query parameter "genre" is required'
//       });
//     }

//     const books = await db.collection('books')
//       .find({
//         genres: genre
//       })
//       .sort({ title: 1 })           
//       .toArray();

//     const formattedBooks = books.map(book => ({
//       ...book,
//       _id: book._id ? book._id.toString() : null
//     }));

//     res.status(200).json(formattedBooks);

//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ 
//       error: err.message || 'Failed to fetch books by genre' 
//     });
//   }
// };



//12- exports.getBooksSkipLimitSorted = async (req, res) => {
//   try {
//     const db = await connectDB();


//     const books = await db.collection('books')
//       .find({})                           
//       .sort({ year: -1 })                  
//       .skip(2)                              
//       .limit(3)                             
//       .toArray();

//     const formattedBooks = books.map(book => ({
//       ...book,
//       _id: book._id ? book._id.toString() : null
//     }));

//     res.status(200).json(formattedBooks);

//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ 
//       error: err.message || 'Failed to fetch paginated books' 
//     });
//   }
// };



//13- exports.findBooksWithIntegerYear = async (req, res) => {
//   try {
//     const db = await connectDB();

//     const books = await db.collection('books')
//       .find({
//         year: { $type: ["int", "long"] }   
//       })
//       .sort({ year: -1 })                   
//       .toArray();

//     const formattedBooks = books.map(book => ({
//       ...book,
//       _id: book._id ? book._id.toString() : null
//     }));

//     res.status(200).json(formattedBooks);

//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ 
//       error: err.message || 'Failed to fetch books with integer year' 
//     });
//   }
// };



//14- exports.findBooksExcludingGenres = async (req, res) => {
//   try {
//     const db = await connectDB();

//     const books = await db.collection('books')
//       .find({
//         $nor: [
//           { genres: "Horror" },
//           { genres: "Science Fiction" }
//         ]
//       })
//       .sort({ title: 1 })                  
//       .toArray();

//     const formattedBooks = books.map(book => ({
//       ...book,
//       _id: book._id ? book._id.toString() : null
//     }));

//     res.status(200).json(formattedBooks);

//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ 
//       error: err.message || 'Failed to fetch books excluding Horror and Science Fiction' 
//     });
//   }
// };


//15- exports.deleteBooksBefore2000 = async (req, res) => {
//   try {
//     const db = await connectDB();

//     const result = await db.collection('books').deleteMany({
//       year: { $lt: 2000 }
//     });

//     res.status(200).json({
//       acknowledged: result.acknowledged,
//       deletedCount: result.deletedCount
//     });

//   } catch (err) {
//     console.error(err);
//     res.status(500).json({
//       error: err.message || 'Failed to delete old books'
//     });
//   }
// };


//16- exports.aggregateBooksAfter2000 = async (req, res) => {
//   try {
//     const db = await connectDB();

//     const pipeline = [
//       {
//         $match: {
//           year: { $gt: 2000 }
//         }
//       },
//       {
//         $sort: { year: -1 }
//       }
//     ];

//     const books = await db.collection('books')
//       .aggregate(pipeline)
//       .toArray();

//     const formatted = books.map(b => ({
//       ...b,
//       _id: b._id ? b._id.toString() : null
//     }));

//     res.status(200).json(formatted);

//   } catch (err) {
//     console.error(err);
//     res.status(500).json({
//       error: err.message || 'Aggregation failed'
//     });
//   }
// };



//17- exports.aggregateBooksAfter2000Projected = async (req, res) => {
//   try {
//     const db = await connectDB();

//     const pipeline = [
//       {
//         $match: {
//           year: { $gt: 2000 }
//         }
//       },
//       {
//         $project: {
//           title: 1,
//           author: 1,
//           year: 1,
//           _id: 0  
//         }
//       },
//       {
//         $sort: { year: -1 }
//       }
//     ];

//     const books = await db.collection('books')
//       .aggregate(pipeline)
//       .toArray();

//     res.status(200).json(books);

//   } catch (err) {
//     console.error(err);
//     res.status(500).json({
//       error: err.message || 'Aggregation failed'
//     });
//   }
// };


//18- exports.aggregateUnwindGenres = async (req, res) => {
//   try {
//     const db = await connectDB();

//     const pipeline = [
//       { $match: { genres: { $exists: true, $ne: [] } } },
    
//       { $unwind: "$genres" },
      
//       { 
//         $project: { 
//           _id: 0,
//           title: 1,
//           genre: "$genres"  
//         } 
//       },
    
//       { $sort: { title: 1, genre: 1 } }
//     ];

//     const result = await db.collection('books')
//       .aggregate(pipeline)
//       .toArray();

//     res.status(200).json(result);

//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ error: err.message || 'Aggregation failed' });
//   }
// };



//19- exports.aggregateBooksWithLogs = async (req, res) => {
//   try {
//     const db = await connectDB();

//     const pipeline = [
//       { $match: { book_id: { $exists: true } } },  

//       {
//         $lookup: {
//           from: "books",
//           localField: "book_id",
//           foreignField: "_id",
//           as: "book_details"
//         }
//       },

//       { $unwind: { path: "$book_details", preserveNullAndEmptyArrays: true } },

//       {
//         $project: {
//           _id: 0,
//           action: 1,
//           timestamp: 1,                
//           book_details: {
//             title: "$book_details.title",
//             author: "$book_details.author",
//             year: "$book_details.year"
//           }
//         }
//       },

//       { $sort: { timestamp: -1 } }
//     ];

//     const result = await db.collection('logs')
//       .aggregate(pipeline)
//       .toArray();

//     res.status(200).json(result);

//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ error: err.message || 'Join aggregation failed' });
//   }
// };