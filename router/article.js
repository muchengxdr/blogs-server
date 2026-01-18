// 文章路由模块
const express = require('express');
// 创建路由对象
const router = express.Router();

// 导入文章路由处理模块
const articleHandler = require('../router_handler/article');

// 发布文章
router.get('/details', articleHandler.details);


// 导出路由对象
module.exports = router;
