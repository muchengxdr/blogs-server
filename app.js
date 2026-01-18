// 导入express模块
const express = require('express');
// 导入core模块
const core = require('cors');
// 创建express应用
const app = express();

app.use(core())

// 解析表单数据
app.use(express.urlencoded({ extended: false }));

// 导入用户路由模块
const userRouter = require('./router/user');
// 挂载用户路由模块
app.use('/api', userRouter);

// 导入文章路由模块
const articleRouter = require('./router/article');
// 挂载文章路由模块
app.use('/article', articleRouter);



// 启动服务器
app.listen(3000, () => {
  console.log('服务器启动成功http://localhost:3000');
});