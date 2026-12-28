const database = require('../database.js');
const encrypt = require('bcrypt');

const saltRounds = 10;

const register = async (req, res) => {
    const { username, password, email } = req.body;
    if (![username, password, email].every((value) => typeof value === 'string' && value !== '')) {
        return res.status(400).json('username, email and password are required');
    }
    try {
        const hashed = await encrypt.hash(password, saltRounds);
        const sql = 'INSERT INTO users (username, password, email) VALUES (?, ?, ?)';
        database.query(sql, [username, hashed, email], (err) => {
            // The unique key on username rejects duplicates.
            if (err && err.code === 'ER_DUP_ENTRY') {
                return res.status(204).end();
            }
            if (err) {
                console.error(err);
                return res.status(500).json('could not register');
            }
            res.status(201).json('successfully registered!');
        });
    } catch (error) {
        console.error(error);
        res.status(500).json('could not register');
    }
};

module.exports = { register };
