# 什么是 polyfill

polyfill 是一个用 JavaScript 编写的程序，它实现了一个 Web 标准，但是这个标准当前只被某些浏览器支持。

@babel/preset-env - 按需编译和按需打补丁

## 特殊文件

_app.tsx: 
- 入口文件, 可以在里面添加全局CSS
- 可以用于添加全局共享组件
- 以及注入全局变量

_document.tsx: 当需要更新 <html> 或是 <body> 时可以使用用于覆盖原始Document