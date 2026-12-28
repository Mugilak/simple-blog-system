-- Creates the tables the app needs. Run it inside the app's database:
--   mysql -u <user> -p blogsapp < schema.sql

CREATE TABLE IF NOT EXISTS users (
    id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL
);

CREATE TABLE IF NOT EXISTS blogs (
    id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description VARCHAR(256) NOT NULL,
    author VARCHAR(50) NOT NULL,
    time VARCHAR(30) NOT NULL,
    INDEX (author)
);
