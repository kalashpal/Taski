text
# Library Management API

A RESTful API for managing a library system with authors and books, built with Node.js, Express, and MongoDB.

## Features

- ✅ Create, read, update, and delete authors
- ✅ Create, read, update, and delete books
- ✅ View all books with author details
- ✅ Search books by author name
- ✅ Pagination support for book listings
- ✅ Input validation using Joi
- ✅ Error handling middleware
- ✅ MongoDB relationships (Author ↔ Books)

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB
- **ODM**: Mongoose
- **Validation**: Joi
- **Environment Variables**: dotenv


 Install dependencies:
npm install

text

Create a `.env` file in the root directory:


text

 Configure  `.env` file:
PORT=3000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/library_management



text

## Running the Application

### Development Mode
npm run dev





The server will start on `http://localhost:3000`

## API Endpoints

### Authors

#### Create Author
POST /api/authors
Content-Type: application/json

{
"name": "J.K. Rowling",
"email": "jk.rowling@example.com",
"bio": "British author, best known for Harry Potter series",
"birthDate": "1965-07-31",
"nationality": "British"
}

text

#### Get All Authors
GET /api/authors

text

#### Get Author by ID
GET /api/authors/:id

text

#### Update Author
PUT /api/authors/:id
Content-Type: application/json

{
"bio": "Updated bio information"
}

text

#### Delete Author
DELETE /api/authors/:id

text

### Books

#### Create Book
POST /api/books
Content-Type: application/json

{
"title": "Harry Potter and the Philosopher's Stone",
"author": "6123456789abcdef12345678",
"isbn": "978-0-7475-3269-9",
"publishedYear": 1997,
"genre": "Fantasy",
"pages": 223,
"language": "English",
"description": "The first novel in the Harry Potter series",
"availableCopies": 5
}

text

#### Get All Books (with pagination)
GET /api/books?page=1&limit=10

text

#### Search Books by Author Name
GET /api/books/search/author?authorName=Rowling&page=1&limit=10

text

#### Get Book by ID
GET /api/books/:id

text

#### Update Book
PUT /api/books/:id
Content-Type: application/json

{
"availableCopies": 3
}

text

#### Delete Book
DELETE /api/books/:id

text

## Example Usage with cURL

### Create an Author
curl -X POST http://localhost:3000/api/authors
-H "Content-Type: application/json"
-d '{
"name": "George Orwell",
"email": "george.orwell@example.com",
"bio": "English novelist and essayist",
"birthDate": "1903-06-25",
"nationality": "British"
}'

text

### Create a Book
curl -X POST http://localhost:3000/api/books
-H "Content-Type: application/json"
-d '{
"title": "1984",
"author": "AUTHOR_ID_HERE",
"isbn": "978-0-452-28423-4",
"publishedYear": 1949,
"genre": "Fiction",
"pages": 328,
"description": "A dystopian social science fiction novel"
}'

text

### Search Books by Author
curl -X GET "http://localhost:3000/api/books/search/author?authorName=Orwell"

text

### Get All Books with Pagination
curl -X GET "http://localhost:3000/api/books?page=1&limit=5"

text

## Postman Collection

Import the following JSON into Postman for quick testing:

{
"info": {
"name": "Library Management API",
"schema": "https://schema.getpostman.com/json/collection/v2.1.0/collection.json"
},
"item": [
{
"name": "Authors",
"item": [
{
"name": "Create Author",
"request": {
"method": "POST",
"header": [],
"body": {
"mode": "raw",
"raw": "{\n "name": "J.K. Rowling",\n "email": "jk.rowling@example.com",\n "bio": "British author",\n "nationality": "British"\n}",
"options": {
"raw": {
"language": "json"
}
}
},
"url": {
"raw": "http://localhost:3000/api/authors",
"protocol": "http",
"host": ["localhost"],
"port": "3000",
"path": ["api", "authors"]
}
}
},
{
"name": "Get All Authors",
"request": {
"method": "GET",
"url": "http://localhost:3000/api/authors"
}
}
]
},
{
"name": "Books",
"item": [
{
"name": "Create Book",
"request": {
"method": "POST",
"body": {
"mode": "raw",
"raw": "{\n "title": "Book Title",\n "author": "AUTHOR_ID",\n "isbn": "978-1234567890",\n "genre": "Fiction"\n}",
"options": {
"raw": {
"language": "json"
}
}
},
"url": "http://localhost:3000/api/books"
}
},
{
"name": "Get All Books",
"request": {
"method": "GET",
"url": {
"raw": "http://localhost:3000/api/books?page=1&limit=10",
"query": [
{"key": "page", "value": "1"},
{"key": "limit", "value": "10"}
]
}
}
},
{
"name": "Search Books by Author",
"request": {
"method": "GET",
"url": {
"raw": "http://localhost:3000/api/books/search/author?authorName=Rowling",
"query": [
{"key": "authorName", "value": "Rowling"}
]
}
}
}
]
}
]
}

text

## Response Format

### Success Response
{
"success": true,
"data": {
// Response data
}
}

text

### Error Response
{
"success": false,
"message": "Error message",
"errors": ["Detailed error 1", "Detailed error 2"]
}

text

## Project Structure

library-management-api/
├── src/
│ ├── config/
│ │ └── database.js # Database connection
│ ├── models/
│ │ ├── Author.js # Author schema
│ │ └── Book.js # Book schema
│ ├── routes/
│ │ ├── author.routes.js # Author routes
│ │ └── book.routes.js # Book routes
│ ├── controllers/
│ │ ├── author.controller.js # Author business logic
│ │ └── book.controller.js # Book business logic
│ ├── validators/
│ │ ├── author.validator.js # Author validation schemas
│ │ └── book.validator.js # Book validation schemas
│ ├── middlewares/
│ │ ├── errorHandler.js # Error handling middleware
│ │ └── validate.js # Validation middleware
│ └── app.js # Express app configuration
├── .env # Environment variables
├── 
├── .gitignore # Git ignore rules
├── package.json # Dependencies
├── server.js # Server entry point
└── README.md # Documentation

text

## Database Schema

### Author Schema
- name (String, required)
- email (String, required, unique)
- bio (String, optional)
- birthDate (Date, optional)
- nationality (String, optional)
- timestamps (createdAt, updatedAt)

### Book Schema
- title (String, required)
- author (ObjectId, ref: 'Author', required)
- isbn (String, required, unique)
- publishedYear (Number, optional)
- genre (String, enum, optional)
- pages (Number, optional)
- language (String, default: 'English')
- description (String, optional)
- availableCopies (Number, default: 1)
- timestamps (createdAt, updatedAt)

## Validation Rules

- Author name: 2-100 characters
- Email: Valid email format
- ISBN: 10-17 characters with digits and hyphens
- Published year: Between 1000 and current year
- Genre: One of predefined categories
- Pagination: page ≥ 1, limit 1-100

## Error Handling

The API includes comprehensive error handling for:
- Invalid MongoDB ObjectId format
- Duplicate entries (email, ISBN)
- Validation errors
- Resource not found (404)
- Server errors (500)





## Support


Create project directory and initialize:

bash
mkdir library-management-api
cd library-management-api
npm init -y
Install dependencies:

bash
npm install express mongoose dotenv joi cors
npm install --save-dev nodemon



Run the application:


npm run dev
