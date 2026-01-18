// 注册新用户处理函数
exports.register = (req, res) => {
  const userinfo = req.body
  if (!userinfo.username || !userinfo.password) {
    return res.send('用户名或密码不能为空');
  }
  res.send('注册成功');
  
}

// 登录用户处理函数
exports.login = (req, res) => {
  res.send('登录用户');
}
