# simple-blog-system
 
Project : Mini version of a RESTful API for a Blogging platform.
Technology : Angular, Node js, MYSQL.
Specifics :
PROJECT DETAILS
Registration and Login mechanism using JSON Web Tokens
(JWT) for authentication.
Blog Post Creation, Reading, Updating, and Deletion (CRUD
Operations):
Logged-in users be able to create a blog post, read their own
and others’ posts, edit their own posts, and delete their own
posts .
All the data be stored in a MYSQl database

## Run it locally

1. Create a MySQL database named `blogsapp`, then create the tables: `mysql -u <user> -p blogsapp < blog-api/schema.sql`
2. In `blog-api`, copy `.env.example` to `.env` and fill it in.
3. API: `cd blog-api && npm ci && npm start` (http://localhost:3000)
4. App: `cd blogs-app && npm ci --legacy-peer-deps && npm start` (http://localhost:4200)
