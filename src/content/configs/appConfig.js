
debugger
export const APP_CONFIG = {
    appName: process.env.REACT_APP_PROJECT_NAME || "AppConfigDemo",
    apiUrl: process.env.REACT_APP_API_URL,
    enableBeta: process.env.REACT_APP_ENABLE_BETA === "true",
    apiBaseUrl: process.env.REACT_APP_API_BASE_URL || "http://localhostappconfig:3000",
    useMockData: process.env.REACT_APP_USE_MOCK_DATA === "true",
    appVersion: process.env.REACT_APP_VERSION || "0.1.0",
    showDebug: process.env.REACT_APP_SHOW_DEBUG === "true",
    defaultLanguage: process.env.REACT_APP_DEFAULT_LANGUAGE || "en-US",
};