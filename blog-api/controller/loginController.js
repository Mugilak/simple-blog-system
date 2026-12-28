const database = require('../database.js');
const generateAccessToken = require('../generateToken.js');
const encrypt = require('bcrypt');

const login = (req, res) => {
    const { username, password } = req.body;
    // Only plain text is accepted: the mysql package turns objects into SQL.
    if (typeof username !== 'string' || typeof password !== 'string') {
        return res.status(400).json('username and password are required');
    }
    database.query('SELECT * FROM users WHERE username = ?', [username], async (err, result) => {
        try {
            if (err) throw err;
            if (result.length == 0) {
                return res.status(201).json('username');
            }
            if (await encrypt.compare(password, result[0].password)) {
                const token = generateAccessToken({ user: result[0].username });
                return res.status(200).json(token);
            }
            res.status(201).json('password');
        } catch (error) {
            console.error(error);
            res.status(500).json('could not login');
        }
    });
};

module.exports = { login };
