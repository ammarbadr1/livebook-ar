// 资源地址：网站上就是原路径；单独导出的一课（tools/export-lesson，双击打开，不能去文件夹里读文件）里换成打包进去的 data: 地址
export const assetUrl = (path) => (globalThis.__LB_ASSETS && globalThis.__LB_ASSETS[path]) || ((import.meta.env.BASE_URL || '/') !== '/' && path.startsWith('/') ? import.meta.env.BASE_URL.replace(/\/$/, '') + path : path);
