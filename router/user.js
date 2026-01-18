const express = require('express');
// 创建路由对象
const router = express.Router();

// 导入用户路由处理模块
const userHandler = require('../router_handler/user');

// 注册新用户
router.post('/register', userHandler.register);

// 登录用户
router.post('/login', userHandler.login);

// 导出路由对象
module.exports = router;