// 导入mysql2
const mysql = require('mysql2')

db = mysql.createPool({
    host: '127.0.0.1',
    user: 'root',
    password: '183758',
    database: 'boke'
})

module.exports = db