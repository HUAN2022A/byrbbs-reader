import { readFile, writeFile } from 'node:fs/promises';

const root = new URL('../', import.meta.url);
const read = (file) => readFile(new URL(file, root), 'utf8');
const { version } = JSON.parse(await read('package.json'));
const css = (await Promise.all(['shell', 'home', 'lists', 'article'].map((page) => read(`src/${page}.css`)))).join('\n');
const js = (await Promise.all(['home', 'lists', 'reader'].map((page) => read(`src/${page}.js`)))).join('\n');
const output = `// ==UserScript==
// @name         北邮人论坛 · 浏览版
// @namespace    https://github.com/HUAN2022A/byrbbs-reader
// @version      ${version}
// @description  从登录入口到阅读详情，统一北邮人论坛的浏览体验
// @match        https://bbs.byr.cn/*
// @run-at       document-start
// @grant        none
// @noframes
// ==/UserScript==

(() => {
'use strict';
const readerCSS = ${JSON.stringify(css)};
${js.trimEnd()}
})();
`;
const target = new URL('byrbbs-reader.user.js', root);
if (process.argv.includes('--check')) {
  if (await read('byrbbs-reader.user.js') !== output) {
    throw new Error('发布脚本与源文件不同步，请运行 npm run build');
  }
} else {
  await writeFile(target, output);
}
