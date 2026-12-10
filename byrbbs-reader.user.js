// ==UserScript==
// @name         北邮人论坛 · 浏览版
// @namespace    https://github.com/HUAN2022A/byrbbs-reader
// @version      0.1.1
// @description  从登录入口到阅读详情，统一北邮人论坛的浏览体验
// @match        https://bbs.byr.cn/*
// @run-at       document-start
// @grant        none
// @noframes
// ==/UserScript==

(() => {
'use strict';
const readerCSS = "html[data-byr-reader-page] {\n  --br-bg: #f4f6fa;\n  --br-surface: #fff;\n  --br-text: #17263a;\n  --br-muted: #52637a;\n  --br-line: #dbe3ef;\n  --br-accent: #1d54a5;\n  --br-accent-soft: #e9f1fe;\n  --br-hover: #f0f5fd;\n  --br-radius: 10px;\n  color-scheme: light;\n  background: var(--br-bg);\n}\nhtml[data-byr-reader-page][data-byr-reader-theme=\"dark\"] {\n  --br-bg: #101821;\n  --br-surface: #17222f;\n  --br-text: #e5edf8;\n  --br-muted: #a8b9cd;\n  --br-line: #354558;\n  --br-accent: #a3c8ff;\n  --br-accent-soft: #243d5b;\n  --br-hover: #1e3248;\n  color-scheme: dark;\n}\nhtml[data-byr-reader-page] body {\n  box-sizing: border-box;\n  width: auto !important;\n  min-width: 0 !important;\n  background: var(--br-bg) !important;\n  color: var(--br-text);\n  font-family: system-ui, \"PingFang SC\", \"Microsoft YaHei\", sans-serif;\n}\nhtml[data-byr-reader-page]:not([data-byr-reader-page=\"entry\"]) body {\n  width: min(100% - 32px, 1272px) !important;\n  margin: 0 auto;\n}\nhtml[data-byr-reader-page] #top_head {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px 24px;\n  height: auto;\n  min-height: 62px;\n  margin-bottom: 16px;\n  padding: 10px 4px;\n  border-bottom: 2px solid var(--br-accent);\n  background: transparent;\n  box-sizing: border-box;\n}\nhtml[data-byr-reader-page] #top_logo { order: -1; margin: 0; }\nhtml[data-byr-reader-page] #top_logo img { display: block; height: 34px; width: auto; }\nhtml[data-byr-reader-page] #top_menu ul { display: flex; flex-wrap: wrap; gap: 6px 14px; }\nhtml[data-byr-reader-page] #top_menu a { color: var(--br-muted); }\nhtml[data-byr-reader-page] :is(#ban_ner, #left_adv, #left_line) { display: none !important; }\nhtml[data-byr-reader-page] #menu { width: 184px; margin: 0; }\nhtml[data-byr-reader-page] #main {\n  min-width: 0;\n  width: auto !important;\n  margin: 0 0 0 202px !important;\n  padding: 0;\n  border: 0;\n  background: transparent;\n}\nhtml[data-byr-reader-page] #body { min-width: 0; }\nhtml[data-byr-reader-page] :is(#u_login, #xlist) {\n  box-sizing: border-box;\n  width: 100%;\n  margin: 0 0 12px;\n  padding: 10px;\n  background: var(--br-surface);\n  border: 1px solid var(--br-line);\n  border-radius: var(--br-radius);\n}\nhtml[data-byr-reader-page] #menu a { color: var(--br-text); }\nhtml[data-byr-reader-page] #menu .active > a,\nhtml[data-byr-reader-page] #menu a:hover { color: var(--br-accent); }\nhtml[data-byr-reader-page] #menu :is(.x-folder, .x-leaf, .x-child li > span) {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  height: auto;\n  min-height: 28px;\n  width: 100%;\n  padding: 3px 0;\n  box-sizing: border-box;\n  overflow: visible;\n  border-color: var(--br-line);\n  line-height: 1.5;\n}\nhtml[data-byr-reader-page] #menu :is(.x-folder, .x-leaf):hover { background: var(--br-hover); }\nhtml[data-byr-reader-page] #menu :is(.x-folder, .x-leaf, .x-child) a {\n  float: none;\n  min-width: 0;\n  padding: 0;\n  overflow-wrap: anywhere;\n}\nhtml[data-byr-reader-page] #menu .toggler { flex-shrink: 0; float: none; margin: 0; }\nhtml[data-byr-reader-page] #menu input { max-width: 100%; box-sizing: border-box; }\nhtml[data-byr-reader-page] #menu .x-search input { min-width: 0; }\nhtml[data-byr-reader-page] #notice {\n  min-width: 0;\n  margin: 0 0 12px;\n  padding: 4px 0;\n  background: transparent;\n  border: 0;\n  color: var(--br-muted);\n  font-size: 13px;\n  line-height: 1.5;\n}\nhtml[data-byr-reader-page] #notice a { color: var(--br-accent); }\nhtml[data-byr-reader-page] #bot_foot { width: min(100%, 520px); padding-bottom: 70px; }\nhtml[data-byr-reader-page] #bot_info { color: var(--br-muted); }\nhtml[data-byr-reader-page] :is(a, button, input, select, textarea):focus-visible { outline: 2px solid var(--br-accent); outline-offset: 2px; }\n#byr-reader-controls {\n  position: fixed;\n  right: 12px;\n  bottom: max(12px, env(safe-area-inset-bottom));\n  z-index: 2000;\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  justify-content: flex-end;\n  gap: 4px;\n  max-width: calc(100vw - 24px);\n  padding: 4px;\n  border: 1px solid var(--br-line, #dbe3ef);\n  border-radius: 9px;\n  background: var(--br-surface, #fff);\n  box-shadow: 0 2px 8px #14284818;\n}\n#byr-reader-controls [hidden], #byr-reader-controls[hidden] { display: none !important; }\n#byr-reader-controls :is(a, button) {\n  display: inline-block;\n  padding: 7px 9px;\n  border: 0;\n  border-radius: 5px;\n  background: transparent;\n  color: var(--br-accent, #1d54a5);\n  font: 600 12px/1.25 system-ui, sans-serif;\n  cursor: pointer;\n  text-decoration: none;\n}\n#byr-reader-controls :is(a, button):hover,\n#byr-reader-controls button[aria-pressed=\"true\"] { background: var(--br-accent-soft, #e9f1fe); }\n@media (min-width: 841px) {\n  #byr-reader-controls button[aria-controls=\"menu\"] { display: none; }\n}\n@media (max-width: 840px) {\n  html:not([data-byr-reader-page]) #byr-reader-controls {\n    inset: 8px auto auto 8px;\n  }\n  html[data-byr-reader-page]:not([data-byr-reader-page=\"entry\"]) body { width: calc(100% - 24px) !important; }\n  html[data-byr-reader-page] #main { margin: 0 !important; }\n  html[data-byr-reader-page] #menu { display: none !important; }\n  html[data-byr-reader-page][data-byr-reader-menu=\"open\"] #menu {\n    display: block !important;\n    position: fixed;\n    inset: 12px auto 64px 12px;\n    width: min(270px, calc(100% - 24px));\n    padding: 10px;\n    box-sizing: border-box;\n    overflow: auto;\n    border: 1px solid var(--br-line);\n    border-radius: var(--br-radius);\n    background: var(--br-bg);\n    box-shadow: 0 10px 30px #141f3650;\n    z-index: 1999;\n  }\n}\n\n/* These additions are visible only with the entry theme enabled. */\n.br-entry-heading,\n.br-entry-field-label {\n  display: none;\n}\n\nhtml[data-byr-reader-page=\"entry\"] body {\n  min-width: 0 !important;\n  min-height: 100vh;\n  background: var(--br-bg) !important;\n  color: var(--br-text);\n}\n\nhtml[data-byr-reader-page=\"entry\"] #wrap {\n  display: grid;\n  grid-template-columns: minmax(0, 1.2fr) minmax(20rem, 1fr);\n  width: min(66rem, calc(100% - 2rem));\n  margin: clamp(1rem, 8vh, 6rem) auto 0;\n  overflow: hidden;\n  text-align: start !important;\n  background: var(--br-surface);\n  border: 1px solid var(--br-line);\n  border-radius: var(--br-radius);\n}\n\nhtml[data-byr-reader-page=\"entry\"] #preImg {\n  width: auto !important;\n  height: auto !important;\n  margin: 0 !important;\n  min-width: 0;\n  align-self: stretch;\n  background: var(--br-accent-soft);\n}\n\nhtml[data-byr-reader-page=\"entry\"] #preImg a {\n  display: block;\n  height: 100%;\n}\n\nhtml[data-byr-reader-page=\"entry\"] #preImg a:focus-visible {\n  outline-offset: -4px;\n}\n\nhtml[data-byr-reader-page=\"entry\"] #preImg img {\n  display: block;\n  width: 100%;\n  height: 100%;\n  max-height: 38rem;\n  object-fit: cover;\n  object-position: center;\n  border: 0 !important;\n}\n\nhtml[data-byr-reader-page=\"entry\"] #login {\n  min-width: 0;\n  margin: 0 !important;\n  padding: clamp(1.25rem, 4vw, 3rem);\n}\n\nhtml[data-byr-reader-page=\"entry\"] .br-entry-heading {\n  display: block;\n  margin: 0 0 1.25rem;\n  color: var(--br-text);\n  font-size: clamp(1.6rem, 4vw, 2.25rem);\n  line-height: 1.3;\n  font-weight: 700;\n}\n\nhtml[data-byr-reader-page=\"entry\"] #f_login {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 0.6rem;\n  margin: 0;\n}\n\nhtml[data-byr-reader-page=\"entry\"] #f_login .br-entry-field-label {\n  display: block;\n  flex-basis: 100%;\n  margin: 0.25rem 0 -0.25rem;\n  color: var(--br-muted);\n  font-size: 0.85rem;\n  font-weight: 600;\n}\n\nhtml[data-byr-reader-page=\"entry\"] #f_login :is(input, select) {\n  box-sizing: border-box;\n  min-height: 2.65rem;\n  margin: 0 !important;\n  padding: 0.55rem 0.75rem !important;\n  color: var(--br-text) !important;\n  font: inherit !important;\n  font-size: 0.9rem !important;\n  line-height: 1.4 !important;\n  background: var(--br-surface) !important;\n  border: 1px solid var(--br-line) !important;\n  border-radius: 0.375rem;\n}\n\nhtml[data-byr-reader-page=\"entry\"] #f_login :is(.input-text, select) {\n  width: 100% !important;\n  height: auto !important;\n  margin-bottom: 0.25rem !important;\n}\n\nhtml[data-byr-reader-page=\"entry\"] #f_login :is(.input-text, select, .submit):focus-visible {\n  outline: 2px solid var(--br-accent);\n  outline-offset: 2px;\n}\n\nhtml[data-byr-reader-page=\"entry\"] #f_login .submit {\n  flex: 1 1 auto;\n  height: auto !important;\n  cursor: pointer;\n}\n\nhtml[data-byr-reader-page=\"entry\"] #f_login #b_login {\n  flex-basis: 100%;\n  margin-top: 0.5rem !important;\n  color: var(--br-surface) !important;\n  background: var(--br-accent) !important;\n  border-color: var(--br-accent) !important;\n  font-weight: 700 !important;\n}\n\nhtml[data-byr-reader-page=\"entry\"] #f_login .submit:not(#b_login):hover {\n  color: var(--br-accent) !important;\n  background: var(--br-hover) !important;\n}\n\nhtml[data-byr-reader-page=\"entry\"] #b_adv {\n  grid-column: 1 / -1;\n}\n\nhtml[data-byr-reader-page=\"entry\"] #b_adv:has(ul:empty) {\n  display: none;\n}\n\nhtml[data-byr-reader-page=\"entry\"] #bot_foot {\n  width: min(66rem, calc(100% - 2rem)) !important;\n  color: var(--br-muted);\n}\n\nhtml[data-byr-reader-page=\"entry\"] #bot_info {\n  color: var(--br-muted);\n  overflow-wrap: anywhere;\n}\n\nhtml[data-byr-reader-page=\"entry\"] #bot_info span {\n  color: var(--br-text);\n}\n\n@media (max-width: 720px) {\n  html[data-byr-reader-page=\"entry\"] #wrap {\n    grid-template-columns: minmax(0, 1fr);\n    margin-top: 1rem;\n  }\n\n  html[data-byr-reader-page=\"entry\"] #preImg img {\n    height: clamp(8rem, 30vw, 13rem);\n  }\n\n  html[data-byr-reader-page=\"entry\"] #f_login .submit {\n    min-height: 44px;\n  }\n}\n\n/* Preserve the site's column and widget order so drag, collapse, and keyboard navigation agree. */\nhtml[data-byr-reader-page=\"home\"] #body #columns {\n  display: flex;\n  align-items: flex-start;\n  gap: clamp(0.75rem, 2vw, 1.4rem);\n  width: 100%;\n  margin: 0;\n  padding: 0;\n}\n\nhtml[data-byr-reader-page=\"home\"] #body #columns > .column {\n  flex: 1 1 0;\n  float: none !important;\n  min-width: 0;\n  width: auto !important;\n  margin: 0 !important;\n  padding: 0 !important;\n}\n\nhtml[data-byr-reader-page=\"home\"] #body #columns > .column:has(> .widget:is([id=\"topten\"], [id^=\"topten-\"])) {\n  flex-grow: 1.6;\n}\n\nhtml[data-byr-reader-page=\"home\"] #body .widget {\n  margin: 0 0 1.25rem !important;\n  padding: 0;\n  border: 0;\n  background: transparent;\n  color: var(--br-text);\n}\n\nhtml[data-byr-reader-page=\"home\"] #body .widget-head {\n  box-sizing: border-box;\n  display: flow-root;\n  height: auto !important;\n  min-height: 2.5rem;\n  padding: 0.55rem 0.75rem !important;\n  color: var(--br-text) !important;\n  background: var(--br-accent-soft) !important;\n  border: 0 !important;\n  border-bottom: 1px solid var(--br-line) !important;\n  border-radius: var(--br-radius) var(--br-radius) 0 0;\n}\n\nhtml[data-byr-reader-page=\"home\"] #body .widget-title {\n  color: var(--br-text) !important;\n  font-size: 0.95rem !important;\n  line-height: 1.45 !important;\n  font-weight: 700;\n}\n\nhtml[data-byr-reader-page=\"home\"] #body .widget:is([id=\"topten\"], [id^=\"topten-\"]) .widget-head {\n  border-inline-start: 3px solid var(--br-accent) !important;\n}\n\nhtml[data-byr-reader-page=\"home\"] #body .widget-content {\n  height: auto;\n  padding: 0 0.75rem 0.35rem !important;\n  border: 0 !important;\n  border-bottom: 1px solid var(--br-line) !important;\n  background: var(--br-surface) !important;\n  color: var(--br-text) !important;\n}\n\nhtml[data-byr-reader-page=\"home\"] #body .widget-content :is(.w-list-line, .w-list-float) {\n  box-sizing: border-box;\n  width: auto !important;\n  max-width: 100%;\n  margin: 0;\n  padding: 0;\n}\n\nhtml[data-byr-reader-page=\"home\"] #body .widget-content :is(.w-list-line, .w-list-float) > li {\n  box-sizing: border-box;\n  min-height: 2.25rem;\n  height: auto !important;\n  padding: 0.4rem 0.15rem !important;\n  color: var(--br-muted);\n  line-height: 1.45;\n  white-space: normal;\n}\n\nhtml[data-byr-reader-page=\"home\"] #body .widget-content .w-list-line > li + li {\n  border-top: 1px solid var(--br-line);\n}\n\nhtml[data-byr-reader-page=\"home\"] #body .widget-content :is(.w-list-line, .w-list-float) > li:is(:hover, .kb) {\n  background: var(--br-hover) !important;\n}\n\nhtml[data-byr-reader-page=\"home\"] #body .widget-content a {\n  color: var(--br-text) !important;\n  overflow-wrap: anywhere;\n}\n\nhtml[data-byr-reader-page=\"home\"] #body .widget-content a:is(:hover, :focus-visible) {\n  color: var(--br-accent) !important;\n  text-decoration: underline;\n}\n\nhtml[data-byr-reader-page=\"home\"] #body .widget-content img {\n  max-width: 100%;\n  height: auto;\n}\n\nhtml[data-byr-reader-page=\"home\"] #body .widget.kb .widget-head {\n  outline: 2px solid var(--br-accent);\n  outline-offset: -2px;\n}\n\n@media (max-width: 980px) {\n  html[data-byr-reader-page=\"home\"] #body #columns {\n    display: block;\n  }\n\n  html[data-byr-reader-page=\"home\"] #body #columns > .column {\n    width: 100% !important;\n  }\n}\n\n/* Section directories and board topic lists */\nhtml[data-byr-reader-page=\"section\"] #body,\nhtml[data-byr-reader-page=\"board\"] #body {\n  color: var(--br-text);\n  container: br-list / inline-size;\n}\n\nhtml:is([data-byr-reader-page=\"section\"], [data-byr-reader-page=\"board\"]) #body > .b-head {\n  align-items: baseline;\n  background: transparent !important;\n  border: 0;\n  color: var(--br-text) !important;\n  display: flex;\n  flex-wrap: wrap;\n  gap: 4px 14px;\n  height: auto !important;\n  justify-content: space-between;\n  margin: 0 !important;\n  min-width: 0;\n  padding: 8px 0 12px !important;\n}\n\nhtml[data-byr-reader-page=\"section\"] #body > .b-head {\n  font-size: 20px;\n  font-weight: 650;\n}\n\nhtml[data-byr-reader-page=\"board\"] #body > .b-head {\n  color: var(--br-muted) !important;\n  font-size: 12px;\n  font-weight: 400;\n}\n\nhtml:is([data-byr-reader-page=\"section\"], [data-byr-reader-page=\"board\"]) #body > .b-head .n-right {\n  color: var(--br-muted);\n  float: none;\n  font-size: 12px;\n}\n\nhtml:is([data-byr-reader-page=\"section\"], [data-byr-reader-page=\"board\"]) #body > .b-head a {\n  color: var(--br-accent) !important;\n}\n\nhtml:is([data-byr-reader-page=\"section\"], [data-byr-reader-page=\"board\"]) #body .b-content:has(> .board-list) {\n  background: var(--br-surface) !important;\n  border: 1px solid var(--br-line) !important;\n  border-radius: var(--br-radius) !important;\n  overflow: auto !important;\n  padding: 0 !important;\n}\n\nhtml:is([data-byr-reader-page=\"section\"], [data-byr-reader-page=\"board\"]) #body .board-list {\n  background: var(--br-surface);\n  border: 0;\n  border-collapse: collapse;\n  color: var(--br-text);\n  font: inherit;\n  table-layout: auto !important;\n  width: 100% !important;\n}\n\nhtml:is([data-byr-reader-page=\"section\"], [data-byr-reader-page=\"board\"]) #body .board-list tr {\n  background: transparent;\n  border: 0;\n}\n\nhtml:is([data-byr-reader-page=\"section\"], [data-byr-reader-page=\"board\"]) #body .board-list :is(td, th) {\n  background: transparent !important;\n  border: 0 !important;\n  border-bottom: 1px solid var(--br-line) !important;\n  height: auto !important;\n  line-height: 1.45;\n  padding: 9px 10px !important;\n  vertical-align: middle;\n}\n\nhtml:is([data-byr-reader-page=\"section\"], [data-byr-reader-page=\"board\"]) #body .board-list th {\n  background: var(--br-bg) !important;\n  color: var(--br-muted) !important;\n  font-size: 12px;\n  font-weight: 600;\n}\n\nhtml:is([data-byr-reader-page=\"section\"], [data-byr-reader-page=\"board\"]) #body .board-list tbody > tr:last-child > td {\n  border-bottom: 0 !important;\n}\n\nhtml:is([data-byr-reader-page=\"section\"], [data-byr-reader-page=\"board\"]) #body .board-list tbody > tr:is(:hover, :focus-within, .kb) > td {\n  background: var(--br-hover) !important;\n}\n\nhtml:is([data-byr-reader-page=\"section\"], [data-byr-reader-page=\"board\"]) #body .board-list td a {\n  color: var(--br-accent);\n  text-decoration: none;\n}\n\nhtml:is([data-byr-reader-page=\"section\"], [data-byr-reader-page=\"board\"]) #body .board-list td a:is(:hover, :focus-visible) {\n  text-decoration: underline;\n  text-underline-offset: 3px;\n}\n\nhtml:is([data-byr-reader-page=\"section\"], [data-byr-reader-page=\"board\"]) #body .board-list td:is(.title_1, .title_9) {\n  text-align: start !important;\n  width: auto !important;\n}\n\nhtml:is([data-byr-reader-page=\"section\"], [data-byr-reader-page=\"board\"]) #body .board-list td:is(.title_1, .title_9) a {\n  overflow-wrap: anywhere;\n  white-space: normal !important;\n}\n\nhtml:is([data-byr-reader-page=\"section\"], [data-byr-reader-page=\"board\"]) #body .board-list :is(.title_4, .title_5, .title_6, .title_7, .title_11) {\n  font-variant-numeric: tabular-nums;\n  text-align: end !important;\n}\n\nhtml[data-byr-reader-page=\"section\"] #body .board-list td:is(.title_1, .title_2) {\n  color: var(--br-muted);\n  font-size: 12px;\n}\n\nhtml[data-byr-reader-page=\"section\"] #body .board-list .title_1 a {\n  color: var(--br-text) !important;\n  font-size: 14px;\n  font-weight: 650;\n}\n\nhtml[data-byr-reader-page=\"section\"] #body .board-list td.title_3 {\n  color: var(--br-muted);\n  font-size: 12px;\n  overflow-wrap: anywhere;\n}\n\nhtml[data-byr-reader-page=\"section\"] #body .board-list td.title_3 a[href*=\"/article/\"] {\n  color: var(--br-text);\n  font-size: 13px;\n}\n\nhtml[data-byr-reader-page=\"board\"] #body .board-list tr.top td {\n  background: var(--br-accent-soft) !important;\n}\n\nhtml[data-byr-reader-page=\"board\"] #body .board-list td.title_8 {\n  padding-inline: 8px !important;\n  text-align: center;\n  width: 27px !important;\n}\n\nhtml[data-byr-reader-page=\"board\"] #body .board-list td.title_9 > a {\n  color: var(--br-text) !important;\n  font-size: 14px;\n  font-weight: 600;\n}\n\nhtml[data-byr-reader-page=\"board\"] #body .board-list td.title_9 > a:visited {\n  color: var(--br-muted) !important;\n}\n\nhtml[data-byr-reader-page=\"board\"] #body .board-list :is(.title_10, .title_11, .title_12, .threads-tab) {\n  color: var(--br-muted);\n  font-size: 12px;\n}\n\nhtml[data-byr-reader-page=\"board\"] #body .board-list td.title_10 {\n  font-variant-numeric: tabular-nums;\n  white-space: nowrap;\n}\n\nhtml[data-byr-reader-page=\"board\"] #body .board-list .title_11 + .title_10 {\n  text-align: end !important;\n}\n\nhtml[data-byr-reader-page=\"board\"] #body .board-list td.title_12 {\n  overflow-wrap: anywhere;\n}\n\nhtml[data-byr-reader-page=\"board\"] #body .board-list .threads-tab a {\n  margin-inline: 2px;\n}\n\nhtml[data-byr-reader-page=\"board\"] #body :is(.t-pre, .t-pre-bottom) {\n  align-items: center;\n  background: transparent !important;\n  border: 0 !important;\n  box-sizing: border-box;\n  display: flex;\n  flex-wrap: wrap;\n  gap: 8px 14px;\n  height: auto !important;\n  justify-content: space-between;\n  margin: 0 !important;\n  padding: 10px 0 !important;\n  width: 100% !important;\n}\n\nhtml[data-byr-reader-page=\"board\"] #body :is(.t-btn, .t-mode, .page, .pagination, .page-main, #f_search) {\n  align-items: center;\n  display: flex;\n  flex-wrap: wrap;\n  float: none !important;\n  gap: 6px;\n  height: auto !important;\n  margin: 0 !important;\n  max-width: 100%;\n  min-width: 0;\n  padding: 0 !important;\n}\n\nhtml[data-byr-reader-page=\"board\"] #body :is(.t-btn, .page-main) a,\nhtml[data-byr-reader-page=\"board\"] #body .button {\n  background: var(--br-surface) !important;\n  border: 1px solid var(--br-line) !important;\n  border-radius: 6px;\n  box-sizing: border-box;\n  color: var(--br-text) !important;\n  display: inline-block;\n  font-size: 13px;\n  height: auto !important;\n  line-height: 1.4;\n  margin: 0 !important;\n  padding: 5px 8px !important;\n  text-decoration: none;\n}\n\nhtml[data-byr-reader-page=\"board\"] #body :is(.t-btn a, .page-main a, .button):hover {\n  background: var(--br-hover) !important;\n  color: var(--br-accent) !important;\n}\n\nhtml[data-byr-reader-page=\"board\"] #body .page-main .page-select a {\n  background: var(--br-accent-soft) !important;\n  border-color: var(--br-accent) !important;\n  color: var(--br-accent) !important;\n  font-weight: 650;\n}\n\nhtml[data-byr-reader-page=\"board\"] #body :is(.page-jump, #f_search) input[type=\"text\"] {\n  background: var(--br-surface);\n  border: 1px solid var(--br-line);\n  border-radius: 6px;\n  box-sizing: border-box;\n  color: var(--br-text);\n  height: auto;\n  margin: 0;\n  padding: 5px 8px;\n}\n\nhtml[data-byr-reader-page=\"board\"] #body .page-jump input[type=\"text\"] {\n  width: 3.5em;\n}\n\nhtml[data-byr-reader-page=\"board\"] #body #f_search input[type=\"text\"] {\n  max-width: 100%;\n}\n\n@container br-list (max-width: 680px) {\n  html:is([data-byr-reader-page=\"section\"], [data-byr-reader-page=\"board\"]) #body .br-list-flow {\n    display: block;\n    min-width: 0 !important;\n  }\n\n  /* Keep column headers available to assistive technology. */\n  html:is([data-byr-reader-page=\"section\"], [data-byr-reader-page=\"board\"]) #body .br-list-flow > thead {\n    clip-path: inset(50%);\n    height: 1px !important;\n    overflow: hidden;\n    position: absolute;\n    white-space: nowrap;\n    width: 1px !important;\n  }\n\n  html:is([data-byr-reader-page=\"section\"], [data-byr-reader-page=\"board\"]) #body .br-list-flow > tbody {\n    display: block;\n  }\n\n  html:is([data-byr-reader-page=\"section\"], [data-byr-reader-page=\"board\"]) #body .br-list-flow > tbody > tr {\n    align-items: baseline;\n    border-bottom: 1px solid var(--br-line);\n    box-sizing: border-box;\n    display: flex;\n    flex-wrap: wrap;\n    gap: 4px 12px;\n    max-width: 100%;\n    padding: 10px 12px;\n  }\n\n  html:is([data-byr-reader-page=\"section\"], [data-byr-reader-page=\"board\"]) #body .br-list-flow > tbody > tr:last-child {\n    border-bottom: 0;\n  }\n\n  html:is([data-byr-reader-page=\"section\"], [data-byr-reader-page=\"board\"]) #body .br-list-flow > tbody > tr:is(:hover, :focus-within, .kb) {\n    background: var(--br-hover);\n  }\n\n  html:is([data-byr-reader-page=\"section\"], [data-byr-reader-page=\"board\"]) #body .br-list-flow > tbody > tr > td {\n    background: transparent !important;\n    border: 0 !important;\n    display: block;\n    max-width: 100%;\n    min-width: 0 !important;\n    overflow-wrap: anywhere;\n    padding: 0 !important;\n    text-align: start !important;\n    width: auto !important;\n  }\n\n  html[data-byr-reader-page=\"board\"] #body .br-list-flow > tbody > tr.top {\n    background: var(--br-accent-soft);\n  }\n\n  html[data-byr-reader-page=\"board\"] #body .br-list-flow td.title_8 {\n    flex: 0 0 18px;\n  }\n\n  html[data-byr-reader-page=\"board\"] #body .br-list-flow td.title_9 {\n    flex: 1 0 calc(100% - 30px);\n  }\n\n  html[data-byr-reader-page=\"board\"] #body .br-list-flow td.title_10 {\n    text-align: start !important;\n    white-space: normal !important;\n  }\n\n  html[data-byr-reader-page=\"board\"] #body .br-list-flow td.title_11::before {\n    content: \"回复 \";\n  }\n\n  html[data-byr-reader-page=\"board\"] #body .br-list-flow td.title_11 + .title_10::before {\n    content: \"更新 \";\n  }\n\n  html[data-byr-reader-page=\"section\"] #body .br-list-flow td:is(.title_1, .title_3) {\n    flex-basis: 100%;\n  }\n\n  html[data-byr-reader-page=\"section\"] #body .br-list-flow td:is(.title_4, .title_5, .title_6, .title_7) {\n    color: var(--br-muted);\n    font-size: 12px;\n  }\n\n  html[data-byr-reader-page=\"section\"] #body .br-list-flow td.title_4::before { content: \"在线 \"; }\n  html[data-byr-reader-page=\"section\"] #body .br-list-flow td.title_5::before { content: \"今日 \"; }\n  html[data-byr-reader-page=\"section\"] #body .br-list-flow td.title_6::before { content: \"主题 \"; }\n  html[data-byr-reader-page=\"section\"] #body .br-list-flow td.title_7::before { content: \"文章 \"; }\n}\n\n/* One reading surface for the thread, with a quiet author gutter and clear floor dividers. */\nhtml[data-byr-reader-page=\"article\"] #body {\n  --br-reading-pad: clamp(14px, 3vw, 34px);\n  max-width: 66rem;\n  margin-inline: auto;\n}\n\nhtml[data-byr-reader-page=\"article\"] #body > .b-head {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: baseline;\n  justify-content: space-between;\n  gap: 8px 16px;\n  height: auto;\n  margin-block: 16px 0;\n  padding: 24px var(--br-reading-pad) 20px;\n  border: 1px solid var(--br-line);\n  border-block-start: 3px solid var(--br-accent);\n  border-radius: var(--br-radius) var(--br-radius) 0 0;\n  background: var(--br-surface);\n  color: var(--br-text);\n  font-size: clamp(19px, 2.3vw, 26px);\n  line-height: 1.45;\n}\n\nhtml[data-byr-reader-page=\"article\"] #body > .b-head .n-left {\n  min-width: 0;\n  overflow-wrap: anywhere;\n}\n\nhtml[data-byr-reader-page=\"article\"] #body > .b-head .n-right {\n  float: none;\n  font-size: 12px;\n  font-weight: 400;\n}\n\nhtml[data-byr-reader-page=\"article\"] #body > .b-head .n-right a {\n  color: var(--br-muted) !important;\n}\n\nhtml[data-byr-reader-page=\"article\"] #body > .b-content {\n  overflow: visible;\n  padding: 0;\n  border: 1px solid var(--br-line);\n  border-block-start: 0;\n  border-radius: 0 0 var(--br-radius) var(--br-radius);\n  background: var(--br-surface);\n  color: var(--br-text);\n}\n\nhtml[data-byr-reader-page=\"article\"] .a-wrap {\n  margin: 0;\n  border: 0;\n  border-block-end: 1px solid var(--br-line);\n  border-radius: 0;\n}\n\nhtml[data-byr-reader-page=\"article\"] .a-wrap.kb {\n  border: 0;\n  outline: 2px solid var(--br-accent);\n  outline-offset: -2px;\n}\n\nhtml[data-byr-reader-page=\"article\"] table.article {\n  width: 100%;\n  table-layout: fixed;\n  border-collapse: collapse;\n}\n\nhtml[data-byr-reader-page=\"article\"] table.article :is(.a-head, .a-bottom) {\n  height: auto;\n}\n\nhtml[data-byr-reader-page=\"article\"] table.article > tbody > tr > td {\n  border-color: var(--br-line);\n  background: transparent;\n}\n\nhtml[data-byr-reader-page=\"article\"] table.article :is(.a-head, .a-bottom) > td {\n  padding: 10px var(--br-reading-pad);\n  color: var(--br-muted);\n  line-height: 1.55;\n}\n\nhtml[data-byr-reader-page=\"article\"] table.article .a-head {\n  background: var(--br-hover);\n}\n\nhtml[data-byr-reader-page=\"article\"] table.article .a-head .a-left {\n  width: 9rem;\n  box-sizing: border-box;\n  padding-inline: 12px;\n}\n\nhtml[data-byr-reader-page=\"article\"] table.article .a-body .a-left {\n  padding: 14px 10px 0;\n  box-sizing: border-box;\n  background: var(--br-hover);\n  color: var(--br-muted);\n  font-size: 12px;\n  overflow-wrap: anywhere;\n}\n\nhtml[data-byr-reader-page=\"article\"] table.article .a-left:empty {\n  padding: 0;\n}\n\nhtml[data-byr-reader-page=\"article\"] .a-u-name {\n  float: none;\n  margin: 0;\n  color: var(--br-text);\n  overflow-wrap: anywhere;\n}\n\nhtml[data-byr-reader-page=\"article\"] .a-u-sex {\n  float: none;\n  margin: 0 2px;\n  padding: 0;\n  vertical-align: middle;\n}\n\nhtml[data-byr-reader-page=\"article\"] .a-u-img {\n  width: fit-content;\n  max-width: 100%;\n  margin: 0 auto 10px;\n}\n\nhtml[data-byr-reader-page=\"article\"] .a-u-img img {\n  width: auto;\n  height: auto;\n  max-width: min(100%, 72px);\n  box-sizing: border-box;\n  border-color: var(--br-line);\n  border-radius: 6px;\n  background: var(--br-surface);\n}\n\nhtml[data-byr-reader-page=\"article\"] :is(.a-u-uid, .a-u-info) {\n  width: auto;\n  max-width: 100%;\n  margin-bottom: 10px;\n  color: var(--br-muted);\n}\n\nhtml[data-byr-reader-page=\"article\"] .a-u-info { display: flow-root; }\n\nhtml[data-byr-reader-page=\"article\"] .a-u-info :is(dt, dd) {\n  height: auto;\n  overflow: visible;\n  color: inherit;\n}\n\nhtml[data-byr-reader-page=\"article\"] .a-pos {\n  padding: 2px 8px;\n  border-radius: 4px;\n  background: var(--br-accent-soft);\n  color: var(--br-accent);\n  font-size: 12px;\n  font-weight: 600;\n}\n\nhtml[data-byr-reader-page=\"article\"] :is(.a-func, .a-status, .a-func-info) li {\n  height: auto;\n  margin: 2px 10px 2px 0;\n  line-height: 1.55;\n}\n\nhtml[data-byr-reader-page=\"article\"] :is(.a-func, .a-status, .a-func-info) li a {\n  color: var(--br-muted);\n}\n\nhtml[data-byr-reader-page=\"article\"] .a-func-info li samp { margin-inline-end: 2px; }\n\nhtml[data-byr-reader-page=\"article\"] table.article .a-content,\nhtml[data-byr-reader-page=\"article\"] table.article .a-content2 {\n  padding: 22px var(--br-reading-pad) 24px;\n  color: var(--br-text);\n  font-size: clamp(15px, 1.5vw, 17px);\n  line-height: 1.86;\n  overflow-wrap: anywhere;\n}\n\nhtml[data-byr-reader-page=\"article\"] .a-content-wrap {\n  max-width: 68ch;\n  font-size: inherit;\n  line-height: inherit;\n}\n\nhtml[data-byr-reader-page=\"article\"] .a-content-wrap img:not([alt^=\"ema\"]) {\n  max-width: 100%;\n  height: auto;\n  margin-right: 0;\n  box-shadow: none;\n}\n\nhtml[data-byr-reader-page=\"article\"] .a-content-wrap :is(ol, ul) { padding-inline-start: 1.35em; }\nhtml[data-byr-reader-page=\"article\"] .a-content-wrap :is(p, ul, ol) { margin-block: 0.75em; }\n\nhtml[data-byr-reader-page=\"article\"] .a-content-wrap :is(blockquote, pre) {\n  margin: 1em 0;\n  padding: 10px 14px;\n  border-inline-start: 3px solid var(--br-line);\n  background: var(--br-hover);\n  color: var(--br-muted);\n}\n\nhtml[data-byr-reader-page=\"article\"] .a-content-wrap pre {\n  overflow-x: auto;\n  font-size: 0.9em;\n  line-height: 1.55;\n}\n\nhtml[data-byr-reader-page=\"article\"] .a-content a { color: var(--br-accent); }\nhtml[data-byr-reader-page=\"article\"] .a-content a:hover { text-decoration: underline; }\n\n/* BYR emits black and blue ANSI text for otherwise ordinary prose and links. */\nhtml[data-byr-reader-page=\"article\"][data-byr-reader-theme=\"dark\"] .a-content-wrap :is(.f007, .f015) {\n  color: var(--br-text);\n}\n\nhtml[data-byr-reader-page=\"article\"][data-byr-reader-theme=\"dark\"] .a-content-wrap .f008 {\n  color: var(--br-muted);\n}\n\nhtml[data-byr-reader-page=\"article\"][data-byr-reader-theme=\"dark\"] .a-content-wrap .f012 {\n  color: var(--br-accent);\n}\n\nhtml[data-byr-reader-page=\"article\"] #nice_view {\n  width: auto;\n  max-width: 100%;\n  margin: 0;\n  padding: 12px var(--br-reading-pad);\n  box-sizing: border-box;\n  border: 0;\n  border-block-start: 2px solid var(--br-line);\n  background: var(--br-hover);\n  color: var(--br-text);\n}\n\nhtml[data-byr-reader-page=\"article\"] :is(.a-nice-comment-divline h3, .a-nice-comment-divline h5, .a-nice-comment) {\n  background: transparent;\n  color: var(--br-text);\n}\n\nhtml[data-byr-reader-page=\"article\"] .a-nice-comment { width: auto; }\n\nhtml[data-byr-reader-page=\"article\"] .a-nice-comment-content {\n  color: var(--br-text);\n  line-height: 1.7;\n  overflow-wrap: anywhere;\n}\n\nhtml[data-byr-reader-page=\"article\"] #body > :is(.t-pre, .t-pre-bottom) {\n  min-height: 0;\n  height: auto;\n  padding: 8px 0;\n  color: var(--br-muted);\n}\n\nhtml[data-byr-reader-page=\"article\"] #body > :is(.t-pre, .t-pre-bottom)::after { content: \"\"; display: table; clear: both; }\n\nhtml[data-byr-reader-page=\"article\"] .a-comment form {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: flex-end;\n  gap: 10px;\n}\n\nhtml[data-byr-reader-page=\"article\"] .a-comment-txt {\n  width: auto;\n  flex: 1 1 24rem;\n  min-width: 0;\n}\n\nhtml[data-byr-reader-page=\"article\"] .a-comment {\n  width: auto;\n  max-width: 100%;\n  margin: 16px 0 0;\n  padding: 16px var(--br-reading-pad);\n  box-sizing: border-box;\n  border: 1px solid var(--br-line);\n  border-radius: var(--br-radius);\n  background: var(--br-surface);\n}\n\nhtml[data-byr-reader-page=\"article\"] .a-comment textarea {\n  width: 100%;\n  box-sizing: border-box;\n  max-width: 100%;\n  padding: 8px;\n  border: 1px solid var(--br-line);\n  background: var(--br-surface);\n  color: var(--br-text);\n  font: inherit;\n  line-height: 1.65;\n}\n\nhtml[data-byr-reader-page=\"article\"] .a-comment textarea:focus-visible {\n  outline: 2px solid var(--br-accent);\n  outline-offset: 2px;\n}\n\n@media (max-width: 640px) {\n  /* The site itself hides the collapsed body cell. Keep its display style intact. */\n  html[data-byr-reader-page=\"article\"] table.article,\n  html[data-byr-reader-page=\"article\"] table.article > tbody {\n    display: block;\n  }\n\n  html[data-byr-reader-page=\"article\"] table.article :is(.a-head, .a-body, .a-bottom) {\n    display: flex;\n    flex-wrap: wrap;\n    align-items: center;\n  }\n\n  html[data-byr-reader-page=\"article\"] table.article .a-head .a-left {\n    width: auto;\n    border-inline-end: 0;\n  }\n\n  html[data-byr-reader-page=\"article\"] table.article .a-head > td:last-child {\n    flex: 1 1 auto;\n    min-width: 0;\n  }\n\n  html[data-byr-reader-page=\"article\"] table.article .a-body > :is(.a-content, .a-content2) {\n    min-width: 0;\n    flex: 0 0 100%;\n    box-sizing: border-box;\n  }\n\n  html[data-byr-reader-page=\"article\"] table.article .a-body .a-left {\n    width: 100%;\n    border-inline-end: 0;\n    padding: 6px var(--br-reading-pad);\n  }\n\n  html[data-byr-reader-page=\"article\"] table.article .a-body .a-left:empty { padding: 0; }\n  html[data-byr-reader-page=\"article\"] .a-u-img { float: left; margin: 0 10px 0 0; }\n  html[data-byr-reader-page=\"article\"] .a-u-img img { max-width: 36px; }\n  html[data-byr-reader-page=\"article\"] .a-u-info { margin: 0; }\n  html[data-byr-reader-page=\"article\"] .a-u-info dd { width: auto; margin-inline-end: 8px; }\n  html[data-byr-reader-page=\"article\"] .a-u-info dt { width: auto; margin-inline-end: 3px; }\n}\n";
function enhanceHome(root) {
  const form = root.querySelector('#login > #f_login');
  if (!form || form.querySelector('.br-entry-field-label')) return;

  // Keep the forum's form and controls in place so its login handlers still own submission.
  const login = form.parentElement;
  if (!login.querySelector('.br-entry-heading')) {
    const heading = document.createElement('h1');
    heading.className = 'br-entry-heading';
    heading.textContent = '北邮人论坛';
    login.prepend(heading);
  }

  const fields = [
    ['input[name="id"]', 'br-entry-user', '用户名'],
    ['input[name="passwd"]', 'br-entry-password', '密码'],
    ['select[name="mode"]', 'br-entry-mode', '访问方式'],
    ['select[name="CookieDate"]', 'br-entry-session', '登录状态']
  ];

  for (const [selector, fallbackId, caption] of fields) {
    const field = form.querySelector(selector);
    if (!field || field.labels?.length) continue;
    if (!field.id) field.id = fallbackId;
    const label = document.createElement('label');
    label.className = 'br-entry-field-label';
    label.htmlFor = field.id;
    label.textContent = caption;
    form.insertBefore(label, field);
  }
}

function enhanceLists(root, page) {
  const titleClass = page === 'board' ? 'title_9' : 'title_1';
  for (const table of root.querySelectorAll('table.board-list')) {
    if (!table.querySelector(`:is(td, th).${titleClass}`)) continue;
    // Explicit roles preserve table semantics when narrow windows reflow the rows.
    setListRole(table, 'table');
    for (const group of [table.tHead, ...table.tBodies, table.tFoot]) {
      if (group) setListRole(group, 'rowgroup');
    }
    for (const row of table.rows) {
      setListRole(row, 'row');
      for (const cell of row.cells) {
        const headerRole = cell.scope === 'row' ? 'rowheader' : 'columnheader';
        setListRole(cell, cell.tagName === 'TH' ? headerRole : 'cell');
      }
    }
    table.classList.add('br-list-flow');
  }
}

function setListRole(element, role) {
  if (!element.hasAttribute('role')) element.setAttribute('role', role);
}

let html = document.documentElement;
const enabledKey = 'byr-reader:enabled';
const themeKey = 'byr-reader:theme';
const returnKey = 'byr-reader:return';
const listPages = new Set(['home', 'section', 'board']);

function readPreference(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function writePreference(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // The page still works with in-memory preferences.
  }
}

let enabled = readPreference(enabledKey) !== 'off';
let theme = readPreference(themeKey);
const colorScheme = matchMedia('(prefers-color-scheme: dark)');
let returnPoint = null;
try {
  const saved = JSON.parse(sessionStorage.getItem(returnKey));
  if (saved && typeof saved.list === 'string' && typeof saved.article === 'string' && Number.isFinite(saved.y)) {
    returnPoint = saved;
  }
} catch {
  // Session storage is optional.
}

function saveReturnPoint(value) {
  returnPoint = value;
  try {
    if (value) sessionStorage.setItem(returnKey, JSON.stringify(value));
    else sessionStorage.removeItem(returnKey);
  } catch {
    // Keep the return point for this document when storage is unavailable.
  }
}

function route(url = location) {
  if (url.hash.startsWith('#!')) return '/' + url.hash.slice(2).replace(/^\//, '');
  return url.pathname + url.search;
}

function pageFor(path) {
  const pathname = path.split('?')[0].replace(/\/$/, '');
  if (pathname === '' || pathname === '/index' || pathname === '/default') return 'home';
  if (/^\/section\/[^/]+(?:\/[^/]+)*$/.test(pathname)) return 'section';
  if (/^\/board\/[^/]+(?:\/[^/]+)*$/.test(pathname)) return 'board';
  if (articleId(pathname)) return 'article';
  return '';
}

function articleId(path) {
  return path.match(/^\/article\/([^/?#]+)\/(\d+)(?=[/?#]|$)/)?.[0] || '';
}

let controls;
let toggleButton;
let menuButton;
let themeButton;
let returnLink;
let lastRoute = route();
let activeRoute;
let restoreFrame;
let viewport;

function syncTheme() {
  const dark = theme === 'dark' || (theme !== 'light' && colorScheme.matches);
  html.dataset.byrReaderTheme = dark ? 'dark' : 'light';
  if (themeButton) themeButton.textContent = theme === 'light' ? '浅色' : theme === 'dark' ? '深色' : '跟随系统';
}

function closeMenu() {
  delete html.dataset.byrReaderMenu;
  menuButton?.setAttribute('aria-expanded', 'false');
}

function mountControls() {
  if (!controls) {
    controls = document.createElement('div');
    controls.id = 'byr-reader-controls';
    controls.setAttribute('role', 'group');
    controls.setAttribute('aria-label', '浏览版设置');
    const button = (label, onClick) => {
      const element = document.createElement('button');
      element.type = 'button';
      element.textContent = label;
      element.addEventListener('click', onClick);
      return element;
    };
    toggleButton = button('浏览版', () => {
      enabled = !enabled;
      writePreference(enabledKey, enabled ? 'on' : 'off');
      closeMenu();
      refresh();
    });
    themeButton = button('跟随系统', () => {
      theme = theme === 'light' ? 'dark' : theme === 'dark' ? 'auto' : 'light';
      writePreference(themeKey, theme);
      syncTheme();
    });
    themeButton.title = '切换浏览版主题';
    menuButton = button('版面导航', () => {
      if (html.dataset.byrReaderMenu) closeMenu();
      else {
        html.dataset.byrReaderMenu = 'open';
        menuButton.setAttribute('aria-expanded', 'true');
      }
    });
    menuButton.setAttribute('aria-controls', 'menu');
    menuButton.setAttribute('aria-expanded', 'false');
    returnLink = document.createElement('a');
    returnLink.textContent = '← 返回列表';
    // Let the browser handle this hash link before the forum's delegated link handler.
    returnLink.addEventListener('click', (event) => event.stopPropagation());
    controls.append(returnLink, menuButton, themeButton, toggleButton);
    syncTheme();
  }
  if (!controls.isConnected) document.body.append(controls);
}

function findContent(page, main) {
  switch (page) {
    case 'entry': return document.querySelector('#wrap #f_login');
    case 'home': return main?.querySelector('.widget');
    case 'section': return main?.querySelector('.board-list:has(.title_1)');
    case 'board': return main?.querySelector('.board-list:has(.title_9)');
    case 'article': return main?.querySelector('.a-wrap, table.article');
    default: return null;
  }
}

function syncViewport(page) {
  if (!page) {
    viewport?.remove();
    return;
  }
  if (!document.head || document.querySelector('meta[name="viewport"]')) return;
  viewport ||= document.createElement('meta');
  viewport.name = 'viewport';
  viewport.content = 'width=device-width, initial-scale=1';
  document.head.append(viewport);
}

function restoreList(path, content) {
  if (!content || !returnPoint || returnPoint.list !== path || restoreFrame || activeRoute === path) return;
  const saved = returnPoint;
  restoreFrame = requestAnimationFrame(() => {
    restoreFrame = requestAnimationFrame(() => {
      restoreFrame = null;
      if (route() !== path || !content.isConnected || returnPoint !== saved) return;
      window.scrollTo({ top: saved.y, behavior: 'instant' });
      saveReturnPoint(null);
    });
  });
}

function refresh() {
  if (!document.body) return;
  const path = route();
  const routePage = pageFor(path);
  const candidate = routePage === 'home' && !location.hash && document.querySelector('#wrap #f_login') ? 'entry' : routePage;
  const main = document.getElementById('body');
  const content = findContent(candidate, main);
  const page = enabled && content ? candidate : '';
  if (page) html.dataset.byrReaderPage = page;
  else delete html.dataset.byrReaderPage;
  // Keep the controls reachable when classic mode restores the old layout.
  syncViewport(content && candidate);

  if (candidate) {
    mountControls();
    controls.hidden = false;
    toggleButton.setAttribute('aria-pressed', String(enabled));
    const label = enabled ? '浏览版' : '经典版';
    if (toggleButton.textContent !== label) toggleButton.textContent = label;
    themeButton.hidden = !page;
    menuButton.hidden = !page || page === 'entry' || !document.getElementById('menu');
    returnLink.hidden = !(page === 'article' && returnPoint && returnPoint.article === articleId(path));
    if (!returnLink.hidden) returnLink.setAttribute('href', '#!' + returnPoint.list.slice(1));
  } else if (controls) {
    controls.hidden = true;
  }

  if (!page) return;
  if (page === 'entry' || page === 'home') enhanceHome(document.body);
  if (page === 'section' || page === 'board') enhanceLists(main, page);
  if (listPages.has(page)) restoreList(path, content);
  activeRoute = path;
}

function captureArticleLink(event) {
  if (!enabled || event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  const link = event.target instanceof Element && event.target.closest('#body a[href]');
  const path = route();
  if (!link || link.hasAttribute('download') || (link.target && link.target !== '_self') || !listPages.has(pageFor(path))) return;
  const target = new URL(link.href, location.href);
  const article = target.origin === location.origin && articleId(route(target));
  if (article) saveReturnPoint({ list: path, article, y: Math.max(0, window.scrollY) });
}

function onRouteChange() {
  const path = route();
  if (path !== lastRoute) {
    if (returnPoint && path !== returnPoint.list && articleId(path) !== returnPoint.article) saveReturnPoint(null);
    lastRoute = path;
    closeMenu();
  }
  refresh();
}

function start() {
  html = document.documentElement;
  const style = document.createElement('style');
  style.id = 'byr-reader-style';
  style.textContent = readerCSS;
  (document.head || html).append(style);
  syncTheme();
  refresh();
  new MutationObserver(onRouteChange).observe(html, { childList: true, subtree: true });
}

document.addEventListener('click', captureArticleLink, true);
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeMenu();
});
window.addEventListener('hashchange', onRouteChange);
window.addEventListener('pageshow', onRouteChange);
colorScheme.addEventListener('change', syncTheme);
if (html) start();
else {
  const waitForRoot = new MutationObserver(() => {
    if (document.documentElement) {
      waitForRoot.disconnect();
      start();
    }
  });
  waitForRoot.observe(document, { childList: true });
}
})();
