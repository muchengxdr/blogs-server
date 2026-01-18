
//导入数据库模块
const db = require('../db/index.js') 

// 注册新用户处理函数
exports.details = (req, res) => {

  // 定义sql语句
  const sqlStr = `select * from article where is_delete=1`
  db.query(sqlStr,(err, results) => {
    if (err) {
      return res.send({status: 1, message: err.message})
    }
    
    if (results.length === 0) {
      return res.send({status: 0, message: '暂无数据', data: []})
    }
    
    res.send({
      data:results
    })

  })
  // console.log(ab)
  // console.log(sqlStr)
}
