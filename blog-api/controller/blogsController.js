const database = require('../database.js');

// database.query() takes a connection from the pool and gives it back by itself.
const sendBlogs = (res, sql, values) => {
    database.query(sql, values, (err, result) => {
        if (err) {
            console.error(err);
            return res.status(500).json('could not load blogs');
        }
        res.status(200).json(result);
    });
};

const getBlogs = (req, res) => sendBlogs(res, 'SELECT * FROM blogs', []);

const getBlogByAuthor = (req, res) =>
    sendBlogs(res, 'SELECT * FROM blogs WHERE author = ?', [req.params.author]);

module.exports = {
    getBlogByAuthor,
    getBlogs
};
