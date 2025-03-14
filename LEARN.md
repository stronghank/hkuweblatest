# 什么是 polyfill

polyfill 是一个用 JavaScript 编写的程序，它实现了一个 Web 标准，但是这个标准当前只被某些浏览器支持。

@babel/preset-env - 按需编译和按需打补丁

## 特殊文件

\_app.tsx:

- 入口文件, 可以在里面添加全局CSS
- 可以用于添加全局共享组件
- 以及注入全局变量

\_document.tsx: 当需要更新 <html> 或是 <body> 时可以使用用于覆盖原始Document

Pages Routing Nextjs 目录结构:

```
my-next-app/
├── pages/               # 核心路由目录（自动生成路由）
│   ├── api/            # API 路由（可选）
│   │   └── hello.js    # /api/hello
│   ├── index.js        # 根路由 `/`
│   ├── about.js        # /about
│   ├── blog/           # 嵌套路由
│   │   ├── index.js    # /blog
│   │   └── [slug].js   # 动态路由 /blog/:slug
│   └── _app.js         # 自定义全局 App 组件
│   └── _document.js    # 自定义 HTML 结构
├── public/             # 静态资源目录（图片、字体等）
│   └── favicon.ico
├── components/         # 可复用组件
├── styles/             # 全局或模块化 CSS
├── utils/              # 工具函数
├── .env                # 环境变量
└── next.config.js      # Next.js 配置文件
```

## 环境变量文件

1. .env 文件: 默认环境变量文件, 所有环境共享变量.
2. .env.local 文件: 本地环境变量文件, 只在本地环境下生效.
3. .env.environment 文件: 开发环境使用的环境变量文件, 当运行开发服务器 (`npm run dev`) 时生效
4. .env.production 文件: 生产环境使用的环境变量文件, 当你构建项目时 (`npm run build`) 生效

## 一些独特语法:

### 多次解构

```js
{
  Component,            // 直接从参数对象中获取 Component 属性
  pageProps: {         // 从参数对象中获取 pageProps 属性，并进一步解构它
    session,           // 从 pageProps 中获取 session 属性
    ...pageProps      // 收集 pageProps 中除了 session 之外的所有其他属性
  }
}

{
  Component: SomePage,
  pageProps: {
    session: { user: 'John' },
    title: 'Hello',
    content: 'World'
  }
}
```

解构后得到的变量值将是：

- Component = SomePage
- session = { user: 'John' }
- pageProps = { title: 'Hello', content: 'World' }

### 重命名解构

```js
// 假设 useSession() 返回的对象结构如下：
const sessionObject = {
  data: { user: { name: "John" } },
  status: "authenticated",
};

// 下面两种写法是等价的：

// 写法1：不使用重命名
const { data } = sessionObject;
const session = data;

// 写法2：使用重命名（更简洁）
const { data: session } = sessionObject;
```

## basePath 配置

如果使用nginx服务器将多个服务部署在同一个域名下, 我们会有一个前缀, 比如
`www.example.com/app1`
`www.example.com/app2`
...

basePath 就是 `app1` 或者 `app2`

对于 `Link` 组件, Nextjs 会自动帮我们处理 basePath 前缀.
但是对于静态资源, 比如 image, 我们需要手动添加 basePath 前缀.

当使用 `pnpm dev` 开启开发服务器后, 开发服务器会有以下行为:

1. 访问路径 ：

- 应用只能通过配置的 basePath 访问，例如： http://localhost:3000/hkuwebcatalog
- 直接访问 http://localhost:3000 会得到 404 错误

2. 自动重定向 ：

- 如果用户访问 http://localhost:3000 ，Next.js 不会自动重定向到 /hkuwebcatalog
- 需要确保所有访问都是通过正确的 basePath 进行的

3. 开发服务器输出 ：

- 启动开发服务器时，控制台会显示实际可访问的完整 URL
- 会提示应用运行在 http://localhost:3000/hkuwebcatalog

4. 热重载（Hot Reload） ：

- 热重载功能正常工作
- 所有的 WebSocket 连接也会自动考虑 basePath

5. 开发工具 ：

- Next.js 开发工具（如错误页面、编译信息等）都会在正确的 basePath 下工作
- React 开发工具也能正常使用

## MSSQL 数据库连接问题, 需要前往

打开数据库控制面板, 开启TCP/IP协议
C:\Windows\SysWOW64\SQLServerManager16.msc

## Nextjs 中的 @

- @ 指代 src 目录, 用于快捷导入文件


window.location => 返回一个只读对象 Location, 包含当前页面的URL信息:

`https://example.org:8080/foo/bar?q=baz#bang`

包含以下属性:
- window.location.href: "https://example.org:8080/foo/bar?q=baz#bang"
- window.location.protocol: "https:"
- window.location.host: "example.org:8080"
- window.location.hostname: "example.org"
- window.location.port: "8080"
- window.location.pathname: "/foo/bar"
- window.location.search: "?q=baz"
- window.location.hash: "#bang"

nextjs 中使用 router 对象来获取URL信息. 只有 next/router 的 useRouter() 钩子才能获取到该 router 对象.
在 App Routing 中, useRouter() 钩子返回的是不一样的 router 对象.

其中包含以下属性:
- router.pathname: "/foo/bar"
- router.query: { q: "baz" }
- router.asPath: "/foo/bar?q=baz"
- router.basePath: "" 


window.location.href 的值一旦更新就会立即刷新页面, 使用 router.push() 方法并且设置 shallow 为 true 可以在不刷新页面的情况下更新 URL.
```typescript
router.push(
    {
        pathname: '/foo',
        query: { name: 'John' }
    },
    undefined,
    { shallow: true }
)

```
