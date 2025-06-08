module.exports = {
    // 指定测试环境为 jsdom，适合 React 组件测试
    testEnvironment: "jsdom",
    // 指定需要转换的文件
    transform: {
        "^.+\\.(js|jsx|ts|tsx)$": ["babel-jest", { presets: ["next/babel"] }],
    },
    // 模拟 CSS 和静态文件
    moduleNameMapper: {
        "\\.(css|less|scss|sass)$": "identity-obj-proxy",
        "\\.(jpg|jpeg|png|gif|webp|svg)$": "<rootDir>/__mocks__/fileMock.js",
    },
    // 忽略特定目录
    testPathIgnorePatterns: ["/node_modules/", "/.next/"],
    // 设置测试覆盖率报告
    coverageDirectory: "<rootDir>/coverage",
    // 添加 Jest DOM 扩展
    setupFilesAfterEnv: ["<rootDir>/jest.setup.js"],
};
