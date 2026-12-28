const express = require('express');
const dotenv = require('dotenv').config();
var cors = require('cors');

const loginRouter = require('./Routes/loginRoutes.js');
const registerRouter = require('./Routes/registerRoutes.js');
const blogsRouter = require('./Routes/blogRoutes.js');

if (!process.env.ACCESS_TOKEN_SECRET) {
    console.error('ACCESS_TOKEN_SECRET is not set. Copy .env.example to .env and fill it in.');
    process.exit(1);
}

var app = express();

app.use(cors());
app.use(express.json());

const port = 3000;

app.listen(port, () => console.log(`app listening on port ${port}!`));

app.use("/api/login", loginRouter);
app.use("/api/register",registerRouter);
app.use("/api/blogs",blogsRouter);
