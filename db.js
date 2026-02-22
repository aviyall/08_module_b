const mysql = require('mysql2');

const pool = mysql.createPool({
    'host' : process.env.DB_HOST || "localhost",
    'user' : process.env.DB_USER || "root",
    'password' : process.env.DB_PASS || "Root@123",
    "database" : process.env.DB_NAME || "ssrms"
});

module.exports = pool.promise()