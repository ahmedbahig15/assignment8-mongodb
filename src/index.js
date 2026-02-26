// 1. Create an explicit collection named “books” with a validation rule to ensure that each
//document has a non-empty “title” field.
// config/db.js
// const { MongoClient } = require('mongodb');

// const uri = process.env.MONGO_URI || 'mongodb://localhost:27017';
// const client = new MongoClient(uri);

// let db;

// async function connectDB() {
//   if (db) return db;
//   await client.connect();
//   db = client.db('library');
//   console.log('Connected to MongoDB');
//   return db;
// }

// module.exports = connectDB();


// 2. Create an implicit collection by inserting data directly into a new collection named “authors”.

