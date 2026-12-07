import { Component, createElement, useEffect } from "react";
import { createRoot } from "react-dom/client";

const params = new URLSearchParams(window.location.search);
const bar = document.getElementById("hexby-idea-bar");
const tabs = document.getElementById("hexby-idea-tabs");
const title = document.getElementById("hexby-idea-title");
const message = document.getElementById("hexby-idea-message");
const mount = document.getElementById("hexby-idea-root");
const canvas = document.getElementById("hexby-idea-canvas");

// The runner brings its own styles, and takes out the ones its page came
// with. A chat app can keep an old copy of the page that holds the runner
// (ChatGPT does, until its tools are refreshed) while this script is always
// today's: an old page's styles under today's canvas drew it scattered.
for (const sheet of document.head.querySelectorAll("style")) {
  if (sheet.textContent && sheet.textContent.includes("#hexby-idea-bar")) sheet.remove();
}
const ownStyles = document.createElement("style");
ownStyles.textContent = "\n/* The desktop app's own colours, sizes and type (src/visualizer/theme.css, workspace-toolbar-controls.tsx), so an idea looks like Hexby wherever it is shown. */\n:root { color-scheme: light; --bar-bg: #ffffff; --bar-border: #eeecf2; --bar-strong-border: #dae4e1; --bar-text: #232324; --bar-muted: #7f7f80; --tab-hover: #f3f3f3; --tab-on-bg: #f3f3f3; --tab-on-text: #00b08c; --focus: #00b08c; --menu-entry-bg: #f3f3f3; --menu-entry-hover: #f5f6f6; }\n:root[data-hexby-theme=\"dark\"] { --bar-bg: #1d1d1f; --bar-border: #27272a; --bar-strong-border: #3c3c41; --bar-text: #ffffff; --bar-muted: #959a9c; --tab-hover: #313135; --tab-on-bg: #313135; --tab-on-text: #00b08c; --menu-entry-bg: #313135; --menu-entry-hover: #28282a; }\nhtml, body { margin: 0; min-height: 100%; }\n#hexby-idea-bar { position: sticky; top: 0; z-index: 2147483000; display: flex; align-items: center; gap: 8px; height: 40px; padding: 0 12px; background: var(--bar-bg); border-bottom: 1px solid var(--bar-border); font: 400 12px/1.2 \"Public Sans\", Inter, ui-sans-serif, system-ui, -apple-system, \"Segoe UI\", sans-serif; color: var(--bar-text); }\n#hexby-idea-title { flex: none; max-width: 30%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-weight: 600; }\n#hexby-idea-tabs { display: flex; gap: 2px; min-width: 0; overflow-x: auto; scrollbar-width: none; }\n/* The list of screens, drawn as the desktop's screen picker (screen-picker.tsx) over the page's own list, which keeps what is chosen. */\n#hexby-idea-pick-box { flex: none; width: 220px; height: 26px; }\n#hexby-idea-pick-box:has(#hexby-idea-pick[hidden]) { display: none; }\n#hexby-idea-pick { display: none; }\n#hexby-idea-pick[hidden] { display: none; }\n#hexby-idea-pick:focus-visible { outline: 2px solid var(--focus); outline-offset: 1px; }\n/* A group's frame and its name, as the desktop draws them (canvas-group-frames.tsx). */\n.hexby-idea-group-frame { position: absolute; box-sizing: border-box; border: calc(1px * var(--hexby-idea-inverse-zoom, 1)) solid var(--bar-strong-border); border-radius: calc(6px * var(--hexby-idea-inverse-zoom, 1)); background: var(--bar-bg); pointer-events: none; }\n.hexby-idea-section { position: absolute; left: 0; top: 0; box-sizing: border-box; display: flex; align-items: baseline; gap: 4px; min-width: 0; padding: 2px 4px; color: var(--bar-text); font-size: 13px; line-height: 16px; white-space: nowrap; pointer-events: none; }\n.hexby-idea-section[hidden] { display: none; }\n.hexby-idea-section-name { min-width: 0; overflow: hidden; text-overflow: ellipsis; font-weight: 600; }\n.hexby-idea-section-count { flex: none; color: var(--bar-muted); font-variant-numeric: tabular-nums; }\n#hexby-idea-tools { flex: none; margin-left: auto; }\n#hexby-idea-tools[hidden] { display: none; }\n#hexby-idea-tabs::-webkit-scrollbar { display: none; }\n.hexby-idea-tab { flex: none; appearance: none; height: 24px; border: 0; border-radius: 6px; padding: 0 8px; background: transparent; color: var(--bar-muted); font: inherit; white-space: nowrap; cursor: pointer; transition: background-color 120ms, color 120ms; }\n.hexby-idea-tab:hover { background: var(--tab-hover); color: var(--bar-text); }\n.hexby-idea-tab:focus-visible { outline: 2px solid var(--focus); outline-offset: -2px; }\n.hexby-idea-tab[aria-selected=\"true\"] { background: var(--tab-on-bg); color: var(--tab-on-text); }\n#hexby-idea-message { display: none; margin: 48px auto; max-width: 520px; padding: 0 24px; font: 400 14px/1.5 ui-sans-serif, system-ui, -apple-system, \"Segoe UI\", sans-serif; color: #52525b; text-align: center; }\n#hexby-idea-message strong { display: block; margin-bottom: 6px; font-size: 16px; color: #18181b; }\n:root { --canvas-bg: #ebeaed; --canvas-grid: rgba(127, 127, 128, 0.2); --canvas-sub: #7f7f80; --canvas-accent: #00b08c; }\n:root[data-hexby-theme=\"dark\"] { --canvas-bg: #16161a; --canvas-grid: rgba(149, 154, 156, 0.2); --canvas-sub: #959a9c; }\n#hexby-idea-canvas { position: relative; height: calc(100vh - 41px); overflow: hidden; background-color: var(--canvas-bg); cursor: default; touch-action: none; user-select: none; outline: none; font: 400 11px/1.2 \"Public Sans\", Inter, ui-sans-serif, system-ui, -apple-system, \"Segoe UI\", sans-serif; color: var(--bar-text); }\n#hexby-idea-canvas[hidden] { display: none; }\n#hexby-idea-canvas[data-tool=\"hand\"] { cursor: grab; }\n#hexby-idea-canvas[data-panning=\"true\"] { cursor: grabbing; }\n.hexby-idea-world { position: absolute; left: 0; top: 0; width: 0; height: 0; transform-origin: 0 0; will-change: transform; }\n/* A screen's card has square corners and no shadow, as the desktop's (preview-frame.tsx). */\n/* A hairline round each screen, the same on screen at any zoom: a white\n   page on the white panel of a group (the light theme) was a blank block. */\n.hexby-idea-frame { position: absolute; overflow: hidden; background: #ffffff; box-shadow: 0 0 0 calc(1px * var(--hexby-idea-inverse-zoom, 1)) var(--bar-strong-border); }\n.hexby-idea-frame[hidden] { display: none; }\n.hexby-idea-group-bar { position: absolute; left: 12px; top: 12px; display: flex; align-items: center; gap: 8px; padding: 4px 4px 4px 10px; border: 1px solid var(--bar-border); border-radius: 6px; background: var(--bar-bg); box-shadow: 0 12px 32px rgb(0 0 0 / 32%); font-weight: 600; cursor: default; }\n.hexby-idea-group-bar[hidden] { display: none; }\n.hexby-idea-group-bar .hexby-idea-control { color: var(--bar-muted); }\n.hexby-idea-frame iframe { display: block; border: 0; background: #ffffff; pointer-events: none; }\n.hexby-idea-grid { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; }\n.hexby-idea-grid rect { fill: none; stroke: var(--canvas-grid); stroke-width: 1; }\n.hexby-idea-overlay { position: absolute; inset: 0; overflow: hidden; pointer-events: none; }\n.hexby-idea-frame-name { position: absolute; left: 0; top: 0; appearance: none; border: 0; margin: 0; padding: 0; background: transparent; color: var(--canvas-sub); font: 650 13px/18px ui-sans-serif, system-ui, -apple-system, \"Segoe UI\", sans-serif; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; text-align: left; cursor: inherit; pointer-events: auto; }\n.hexby-idea-frame-name[hidden] { display: none; }\n.hexby-idea-frame-name[data-selected=\"true\"] { color: var(--canvas-accent); }\n.hexby-idea-frame-name:focus-visible { outline: 2px solid var(--focus); outline-offset: 2px; border-radius: 3px; }\n.hexby-idea-outline { position: absolute; left: 0; top: 0; outline: 1px solid var(--canvas-accent); outline-offset: -0.5px; pointer-events: none; }\n.hexby-idea-outline[hidden] { display: none; }\n.hexby-idea-selection-menu { position: absolute; left: 0; top: 0; padding-left: 8px; pointer-events: auto; }\n.hexby-idea-selection-menu[hidden] { display: none; }\n/* The selected screen's menu, as the desktop's component menu (component-selection-menu.tsx): one light button per entry, stacked beside the screen. */\n.hexby-idea-menu-stack { display: flex; flex-direction: column; align-items: flex-start; gap: 6px; cursor: default; }\n.hexby-idea-menu-entry { appearance: none; display: flex; align-items: center; gap: 6px; width: max-content; padding: 6px 8px; border: 0; border-radius: 8px; background: var(--menu-entry-bg); color: var(--bar-text); font: inherit; font-size: 11px; line-height: 1.2; white-space: nowrap; text-align: left; cursor: pointer; transition: background-color 120ms; }\n.hexby-idea-menu-entry[hidden] { display: none; }\n.hexby-idea-menu-entry:hover { background: var(--menu-entry-hover); }\n.hexby-idea-menu-entry:focus-visible { outline: 2px solid var(--focus); outline-offset: -2px; }\n.hexby-idea-menu-entry[data-fits=\"short\"] { display: none; }\n@media (max-height: 640px) { .hexby-idea-menu-entry[data-fits=\"tall\"] { display: none; } .hexby-idea-menu-entry[data-fits=\"short\"]:not([hidden]) { display: flex; } }\n.hexby-idea-menu-icon { display: flex; flex: none; align-items: center; justify-content: center; width: 16px; height: 16px; color: var(--canvas-accent); }\n.hexby-idea-menu-icon svg { width: 16px; height: 16px; }\n.hexby-idea-controls { position: relative; display: flex; align-items: center; gap: 6px; cursor: default; }\n.hexby-idea-control { appearance: none; display: inline-flex; align-items: center; justify-content: center; gap: 4px; min-width: 24px; height: 24px; padding: 0 6px; border: 0; border-radius: 6px; background: transparent; color: var(--bar-muted); font: inherit; white-space: nowrap; cursor: pointer; transition: background-color 120ms, color 120ms; }\n.hexby-idea-control:hover { background: var(--tab-hover); color: var(--bar-text); }\n.hexby-idea-control[aria-pressed=\"true\"] { background: var(--tab-on-bg); color: var(--tab-on-text); }\n.hexby-idea-control[aria-expanded=\"true\"] { background: var(--tab-hover); color: var(--bar-text); }\n.hexby-idea-control:focus-visible { outline: 2px solid var(--focus); outline-offset: -2px; }\n#hexby-idea-preview-bar { position: fixed; left: 12px; bottom: 12px; z-index: 2147483500; gap: 2px; padding: 4px; border: 1px solid var(--bar-border); border-radius: 6px; background: var(--bar-bg); box-shadow: 0 12px 32px rgb(0 0 0 / 32%); font: 400 11px/1.2 \"Public Sans\", Inter, ui-sans-serif, system-ui, -apple-system, \"Segoe UI\", sans-serif; color: var(--bar-text); }\n#hexby-idea-preview-bar[hidden] { display: none; }\n#hexby-idea-screen-zoom { flex: none; margin-left: auto; }\n#hexby-idea-screen-zoom[hidden] { display: none; }\n#hexby-idea-screen-zoom[data-docked=\"0\"] { position: fixed; right: 12px; bottom: 12px; z-index: 2147483500; padding: 4px; border: 1px solid var(--bar-border); border-radius: 6px; background: var(--bar-bg); box-shadow: 0 12px 32px rgb(0 0 0 / 32%); font: 400 11px/1.2 \"Public Sans\", Inter, ui-sans-serif, system-ui, -apple-system, \"Segoe UI\", sans-serif; color: var(--bar-text); }\n/* Floating at the bottom, its menu opens upwards. */\n#hexby-idea-screen-zoom[data-docked=\"0\"] [aria-haspopup] + div { top: auto; bottom: calc(100% + 6px); }\n/* Design mode measures the screen to draw its handles, so it works at 100%. */\nhtml[data-hexby-design=\"on\"] #hexby-idea-screen-zoom { display: none; }\nhtml[data-hexby-design=\"on\"] #hexby-idea-root { zoom: 1 !important; }\n/* In the page's own bar when it shows, so it never covers the design: a bottom corner is where a phone layout keeps its navigation. */\nhtml[data-hexby-design=\"on\"] #hexby-idea-preview-bar { display: none; }\n#hexby-idea-preview-bar[data-docked=\"1\"] { position: static; padding: 0; border: 0; border-radius: 0; background: transparent; box-shadow: none; }\n.hexby-idea-control[aria-disabled=\"true\"] { opacity: 0.45; cursor: not-allowed; }\n.hexby-idea-control[aria-disabled=\"true\"]:hover { background: transparent; }\n#hexby-idea-pins { position: fixed; inset: 0; z-index: 2147483600; pointer-events: none; }\n.hexby-idea-divider { width: 1px; height: 22px; background: var(--bar-border); }\n.hexby-idea-directions, .hexby-idea-directions body { margin: 0; height: 100%; }\n.hexby-idea-directions #hexby-idea-root { height: 100%; }\n/* A screen's pinned bars stay inside its stage: on the desktop each stage is\n   a frame of its own, here it is a box, so the box holds them. */\n.hexby-idea-directions .hexby-exploration-frame-body { transform: translateZ(0); }\n/* The kit draws a screen's window as tall as this space plus its own 2px of\n   border, and this space clips it: the window lost its bottom line and read\n   as cut off. Room for the border is kept here, so the whole frame shows. */\n.hexby-idea-directions .hexby-exploration-vp-area { box-sizing: content-box; padding-bottom: 2px; }\n.hexby-idea-direction-failed { margin: 0; padding: 32px; font: 14px system-ui, sans-serif; color: #52525b; }\n\n/*! tailwindcss v4.1.12 | MIT License | https://tailwindcss.com */\n@layer properties{@supports (((-webkit-hyphens:none)) and (not (margin-trim:inline))) or ((-moz-orient:inline) and (not (color:rgb(from red r g b)))){.hexby-desktop-looks *,.hexby-desktop-looks :before,.hexby-desktop-looks:before,.hexby-desktop-looks :after,.hexby-desktop-looks:after,.hexby-desktop-looks ::backdrop,.hexby-desktop-looks::backdrop{--tw-translate-x:0;--tw-translate-y:0;--tw-translate-z:0;--tw-border-style:solid;--tw-leading:initial;--tw-font-weight:initial;--tw-tracking:initial;--tw-ordinal:initial;--tw-slashed-zero:initial;--tw-numeric-figure:initial;--tw-numeric-spacing:initial;--tw-numeric-fraction:initial;--tw-shadow:0 0 #0000;--tw-shadow-color:initial;--tw-shadow-alpha:100%;--tw-inset-shadow:0 0 #0000;--tw-inset-shadow-color:initial;--tw-inset-shadow-alpha:100%;--tw-ring-color:initial;--tw-ring-shadow:0 0 #0000;--tw-inset-ring-color:initial;--tw-inset-ring-shadow:0 0 #0000;--tw-ring-inset:initial;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-offset-shadow:0 0 #0000;--tw-duration:initial;--tw-ease:initial;--tw-blur:initial;--tw-brightness:initial;--tw-contrast:initial;--tw-grayscale:initial;--tw-hue-rotate:initial;--tw-invert:initial;--tw-opacity:initial;--tw-saturate:initial;--tw-sepia:initial;--tw-drop-shadow:initial;--tw-drop-shadow-color:initial;--tw-drop-shadow-alpha:100%;--tw-drop-shadow-size:initial;--tw-outline-style:solid;--preview-shimmer-position:-150%}}}@layer theme{.hexby-desktop-looks,.hexby-desktop-looks{--font-mono:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,\"Liberation Mono\",\"Courier New\",monospace;--spacing:.25rem;--text-xs:.75rem;--text-xs--line-height:calc(1/.75);--text-sm:.875rem;--text-sm--line-height:calc(1.25/.875);--font-weight-normal:400;--font-weight-medium:500;--font-weight-semibold:600;--font-weight-bold:700;--tracking-wide:.025em;--leading-normal:1.5;--radius-sm:.25rem;--radius-md:.375rem;--radius-lg:.5rem;--radius-xl:.75rem;--ease-out:cubic-bezier(0,0,.2,1);--default-transition-duration:.15s;--default-transition-timing-function:cubic-bezier(.4,0,.2,1);--default-mono-font-family:var(--font-mono)}}@layer base{.hexby-desktop-looks *,.hexby-desktop-looks :after,.hexby-desktop-looks:after,.hexby-desktop-looks :before,.hexby-desktop-looks:before,.hexby-desktop-looks ::backdrop,.hexby-desktop-looks::backdrop{box-sizing:border-box;border:0 solid;margin:0;padding:0}.hexby-desktop-looks ::file-selector-button,.hexby-desktop-looks::file-selector-button{box-sizing:border-box;border:0 solid;margin:0;padding:0}.hexby-desktop-looks,.hexby-desktop-looks{-webkit-text-size-adjust:100%;tab-size:4;font-feature-settings:normal;font-variation-settings:normal;-webkit-tap-highlight-color:transparent;font-family:Hexby CJK,ui-sans-serif,system-ui,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol,Noto Color Emoji;line-height:1.5}.hexby-desktop-looks hr{height:0;color:inherit;border-top-width:1px}.hexby-desktop-looks abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}.hexby-desktop-looks h1,.hexby-desktop-looks h2,.hexby-desktop-looks h3,.hexby-desktop-looks h4,.hexby-desktop-looks h5,.hexby-desktop-looks h6{font-size:inherit;font-weight:inherit}.hexby-desktop-looks a{color:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;text-decoration:inherit}.hexby-desktop-looks b,.hexby-desktop-looks strong{font-weight:bolder}.hexby-desktop-looks code,.hexby-desktop-looks kbd,.hexby-desktop-looks samp,.hexby-desktop-looks pre{font-family:var(--default-mono-font-family,ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,\"Liberation Mono\",\"Courier New\",monospace);font-feature-settings:var(--default-mono-font-feature-settings,normal);font-variation-settings:var(--default-mono-font-variation-settings,normal);font-size:1em}.hexby-desktop-looks small{font-size:80%}.hexby-desktop-looks sub,.hexby-desktop-looks sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}.hexby-desktop-looks sub{bottom:-.25em}.hexby-desktop-looks sup{top:-.5em}.hexby-desktop-looks table{text-indent:0;border-color:inherit;border-collapse:collapse}.hexby-desktop-looks :-moz-focusring,.hexby-desktop-looks:-moz-focusring{outline:auto}.hexby-desktop-looks progress{vertical-align:baseline}.hexby-desktop-looks summary{display:list-item}.hexby-desktop-looks ol,.hexby-desktop-looks ul,.hexby-desktop-looks menu{list-style:none}.hexby-desktop-looks img,.hexby-desktop-looks svg,.hexby-desktop-looks video,.hexby-desktop-looks canvas,.hexby-desktop-looks audio,.hexby-desktop-looks iframe,.hexby-desktop-looks embed,.hexby-desktop-looks object{vertical-align:middle;display:block}.hexby-desktop-looks img,.hexby-desktop-looks video{max-width:100%;height:auto}.hexby-desktop-looks button,.hexby-desktop-looks input,.hexby-desktop-looks select,.hexby-desktop-looks optgroup,.hexby-desktop-looks textarea{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}.hexby-desktop-looks ::file-selector-button,.hexby-desktop-looks::file-selector-button{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}.hexby-desktop-looks :where(select:is([multiple],[size])) optgroup,.hexby-desktop-looks:where(select:is([multiple],[size])) optgroup{font-weight:bolder}.hexby-desktop-looks :where(select:is([multiple],[size])) optgroup option,.hexby-desktop-looks:where(select:is([multiple],[size])) optgroup option{padding-inline-start:20px}.hexby-desktop-looks ::file-selector-button,.hexby-desktop-looks::file-selector-button{margin-inline-end:4px}.hexby-desktop-looks ::placeholder,.hexby-desktop-looks::placeholder{opacity:1}@supports (not ((-webkit-appearance:-apple-pay-button))) or (contain-intrinsic-size:1px){.hexby-desktop-looks ::placeholder,.hexby-desktop-looks::placeholder{color:currentColor}@supports (color:color-mix(in lab, red, red)){.hexby-desktop-looks ::placeholder,.hexby-desktop-looks::placeholder{color:color-mix(in oklab,currentcolor 50%,transparent)}}}.hexby-desktop-looks textarea{resize:vertical}.hexby-desktop-looks ::-webkit-search-decoration,.hexby-desktop-looks::-webkit-search-decoration{-webkit-appearance:none}.hexby-desktop-looks ::-webkit-date-and-time-value,.hexby-desktop-looks::-webkit-date-and-time-value{min-height:1lh;text-align:inherit}.hexby-desktop-looks ::-webkit-datetime-edit,.hexby-desktop-looks::-webkit-datetime-edit{display:inline-flex}.hexby-desktop-looks ::-webkit-datetime-edit-fields-wrapper,.hexby-desktop-looks::-webkit-datetime-edit-fields-wrapper{padding:0}.hexby-desktop-looks ::-webkit-datetime-edit,.hexby-desktop-looks::-webkit-datetime-edit{padding-block:0}.hexby-desktop-looks ::-webkit-datetime-edit-year-field,.hexby-desktop-looks::-webkit-datetime-edit-year-field{padding-block:0}.hexby-desktop-looks ::-webkit-datetime-edit-month-field,.hexby-desktop-looks::-webkit-datetime-edit-month-field{padding-block:0}.hexby-desktop-looks ::-webkit-datetime-edit-day-field,.hexby-desktop-looks::-webkit-datetime-edit-day-field{padding-block:0}.hexby-desktop-looks ::-webkit-datetime-edit-hour-field,.hexby-desktop-looks::-webkit-datetime-edit-hour-field{padding-block:0}.hexby-desktop-looks ::-webkit-datetime-edit-minute-field,.hexby-desktop-looks::-webkit-datetime-edit-minute-field{padding-block:0}.hexby-desktop-looks ::-webkit-datetime-edit-second-field,.hexby-desktop-looks::-webkit-datetime-edit-second-field{padding-block:0}.hexby-desktop-looks ::-webkit-datetime-edit-millisecond-field,.hexby-desktop-looks::-webkit-datetime-edit-millisecond-field{padding-block:0}.hexby-desktop-looks ::-webkit-datetime-edit-meridiem-field,.hexby-desktop-looks::-webkit-datetime-edit-meridiem-field{padding-block:0}.hexby-desktop-looks ::-webkit-calendar-picker-indicator,.hexby-desktop-looks::-webkit-calendar-picker-indicator{line-height:1}.hexby-desktop-looks :-moz-ui-invalid,.hexby-desktop-looks:-moz-ui-invalid{box-shadow:none}.hexby-desktop-looks button,.hexby-desktop-looks input:where([type=button],[type=reset],[type=submit]){appearance:button}.hexby-desktop-looks ::file-selector-button,.hexby-desktop-looks::file-selector-button{appearance:button}.hexby-desktop-looks ::-webkit-inner-spin-button,.hexby-desktop-looks::-webkit-inner-spin-button{height:auto}.hexby-desktop-looks ::-webkit-outer-spin-button,.hexby-desktop-looks::-webkit-outer-spin-button{height:auto}.hexby-desktop-looks [hidden]:where(:not([hidden=until-found])),.hexby-desktop-looks[hidden]:where(:not([hidden=until-found])){display:none!important}}@layer components;@layer utilities{.hexby-desktop-looks .pointer-events-auto,.hexby-desktop-looks.pointer-events-auto{pointer-events:auto}.hexby-desktop-looks .invisible,.hexby-desktop-looks.invisible{visibility:hidden}.hexby-desktop-looks .absolute,.hexby-desktop-looks.absolute{position:absolute}.hexby-desktop-looks .relative,.hexby-desktop-looks.relative{position:relative}.hexby-desktop-looks .inset-0,.hexby-desktop-looks.inset-0{inset:calc(var(--spacing)*0)}.hexby-desktop-looks .top-\\[calc\\(100\\%\\+6px\\)\\],.hexby-desktop-looks.top-\\[calc\\(100\\%\\+6px\\)\\]{top:calc(100% + 6px)}.hexby-desktop-looks .right-0,.hexby-desktop-looks.right-0{right:calc(var(--spacing)*0)}.hexby-desktop-looks .left-0,.hexby-desktop-looks.left-0{left:calc(var(--spacing)*0)}.hexby-desktop-looks .left-1\\/2,.hexby-desktop-looks.left-1\\/2{left:50%}.hexby-desktop-looks .z-20,.hexby-desktop-looks.z-20{z-index:20}.hexby-desktop-looks .z-30,.hexby-desktop-looks.z-30{z-index:30}.hexby-desktop-looks .z-\\[1100\\],.hexby-desktop-looks.z-\\[1100\\]{z-index:1100}.hexby-desktop-looks .m-0,.hexby-desktop-looks.m-0{margin:calc(var(--spacing)*0)}.hexby-desktop-looks .-my-1,.hexby-desktop-looks.-my-1{margin-block:calc(var(--spacing)*-1)}.hexby-desktop-looks .my-1,.hexby-desktop-looks.my-1{margin-block:calc(var(--spacing)*1)}.hexby-desktop-looks .mt-1,.hexby-desktop-looks.mt-1{margin-top:calc(var(--spacing)*1)}.hexby-desktop-looks .-mr-0\\.5,.hexby-desktop-looks.-mr-0\\.5{margin-right:calc(var(--spacing)*-.5)}.hexby-desktop-looks .-mr-1\\.5,.hexby-desktop-looks.-mr-1\\.5{margin-right:calc(var(--spacing)*-1.5)}.hexby-desktop-looks .ml-0\\.5,.hexby-desktop-looks.ml-0\\.5{margin-left:calc(var(--spacing)*.5)}.hexby-desktop-looks .block,.hexby-desktop-looks.block{display:block}.hexby-desktop-looks .flex,.hexby-desktop-looks.flex{display:flex}.hexby-desktop-looks .grid,.hexby-desktop-looks.grid{display:grid}.hexby-desktop-looks .inline-flex,.hexby-desktop-looks.inline-flex{display:inline-flex}.hexby-desktop-looks .size-2\\.5,.hexby-desktop-looks.size-2\\.5{width:calc(var(--spacing)*2.5);height:calc(var(--spacing)*2.5)}.hexby-desktop-looks .size-3,.hexby-desktop-looks.size-3{width:calc(var(--spacing)*3);height:calc(var(--spacing)*3)}.hexby-desktop-looks .size-3\\.5,.hexby-desktop-looks.size-3\\.5{width:calc(var(--spacing)*3.5);height:calc(var(--spacing)*3.5)}.hexby-desktop-looks .size-4,.hexby-desktop-looks.size-4{width:calc(var(--spacing)*4);height:calc(var(--spacing)*4)}.hexby-desktop-looks .size-5,.hexby-desktop-looks.size-5{width:calc(var(--spacing)*5);height:calc(var(--spacing)*5)}.hexby-desktop-looks .size-6,.hexby-desktop-looks.size-6{width:calc(var(--spacing)*6);height:calc(var(--spacing)*6)}.hexby-desktop-looks .size-6\\.5,.hexby-desktop-looks.size-6\\.5{width:calc(var(--spacing)*6.5);height:calc(var(--spacing)*6.5)}.hexby-desktop-looks .size-7,.hexby-desktop-looks.size-7{width:calc(var(--spacing)*7);height:calc(var(--spacing)*7)}.hexby-desktop-looks .size-\\[18px\\],.hexby-desktop-looks.size-\\[18px\\]{width:18px;height:18px}.hexby-desktop-looks .size-\\[22px\\],.hexby-desktop-looks.size-\\[22px\\]{width:22px;height:22px}.hexby-desktop-looks .size-\\[30px\\],.hexby-desktop-looks.size-\\[30px\\]{width:30px;height:30px}.hexby-desktop-looks .h-3\\.5,.hexby-desktop-looks.h-3\\.5{height:calc(var(--spacing)*3.5)}.hexby-desktop-looks .h-6,.hexby-desktop-looks.h-6{height:calc(var(--spacing)*6)}.hexby-desktop-looks .h-6\\.5,.hexby-desktop-looks.h-6\\.5{height:calc(var(--spacing)*6.5)}.hexby-desktop-looks .h-7,.hexby-desktop-looks.h-7{height:calc(var(--spacing)*7)}.hexby-desktop-looks .h-8,.hexby-desktop-looks.h-8{height:calc(var(--spacing)*8)}.hexby-desktop-looks .h-9,.hexby-desktop-looks.h-9{height:calc(var(--spacing)*9)}.hexby-desktop-looks .h-\\[22px\\],.hexby-desktop-looks.h-\\[22px\\]{height:22px}.hexby-desktop-looks .h-\\[30px\\],.hexby-desktop-looks.h-\\[30px\\]{height:30px}.hexby-desktop-looks .h-full,.hexby-desktop-looks.h-full{height:100%}.hexby-desktop-looks .h-px,.hexby-desktop-looks.h-px{height:1px}.hexby-desktop-looks .max-h-\\[380px\\],.hexby-desktop-looks.max-h-\\[380px\\]{max-height:380px}.hexby-desktop-looks .max-h-\\[calc\\(100vh-4rem\\)\\],.hexby-desktop-looks.max-h-\\[calc\\(100vh-4rem\\)\\]{max-height:calc(100vh - 4rem)}.hexby-desktop-looks .min-h-0,.hexby-desktop-looks.min-h-0{min-height:calc(var(--spacing)*0)}.hexby-desktop-looks .min-h-7,.hexby-desktop-looks.min-h-7{min-height:calc(var(--spacing)*7)}.hexby-desktop-looks .min-h-8,.hexby-desktop-looks.min-h-8{min-height:calc(var(--spacing)*8)}.hexby-desktop-looks .min-h-\\[168px\\],.hexby-desktop-looks.min-h-\\[168px\\]{min-height:168px}.hexby-desktop-looks .w-3,.hexby-desktop-looks.w-3{width:calc(var(--spacing)*3)}.hexby-desktop-looks .w-\\[22px\\],.hexby-desktop-looks.w-\\[22px\\]{width:22px}.hexby-desktop-looks .w-\\[220px\\],.hexby-desktop-looks.w-\\[220px\\]{width:220px}.hexby-desktop-looks .w-\\[420px\\],.hexby-desktop-looks.w-\\[420px\\]{width:420px}.hexby-desktop-looks .w-full,.hexby-desktop-looks.w-full{width:100%}.hexby-desktop-looks .w-max,.hexby-desktop-looks.w-max{width:max-content}.hexby-desktop-looks .w-px,.hexby-desktop-looks.w-px{width:1px}.hexby-desktop-looks .max-w-\\[calc\\(100vw-2rem\\)\\],.hexby-desktop-looks.max-w-\\[calc\\(100vw-2rem\\)\\]{max-width:calc(100vw - 2rem)}.hexby-desktop-looks .max-w-full,.hexby-desktop-looks.max-w-full{max-width:100%}.hexby-desktop-looks .min-w-0,.hexby-desktop-looks.min-w-0{min-width:calc(var(--spacing)*0)}.hexby-desktop-looks .min-w-24,.hexby-desktop-looks.min-w-24{min-width:calc(var(--spacing)*24)}.hexby-desktop-looks .min-w-\\[22px\\],.hexby-desktop-looks.min-w-\\[22px\\]{min-width:22px}.hexby-desktop-looks .min-w-\\[52px\\],.hexby-desktop-looks.min-w-\\[52px\\]{min-width:52px}.hexby-desktop-looks .flex-1,.hexby-desktop-looks.flex-1{flex:1}.hexby-desktop-looks .shrink-0,.hexby-desktop-looks.shrink-0{flex-shrink:0}.hexby-desktop-looks .-translate-x-1\\/2,.hexby-desktop-looks.-translate-x-1\\/2{--tw-translate-x:calc(calc(1/2*100%)*-1);translate:var(--tw-translate-x)var(--tw-translate-y)}.hexby-desktop-looks .translate-x-2,.hexby-desktop-looks.translate-x-2{--tw-translate-x:calc(var(--spacing)*2);translate:var(--tw-translate-x)var(--tw-translate-y)}.hexby-desktop-looks .-translate-y-full,.hexby-desktop-looks.-translate-y-full{--tw-translate-y:-100%;translate:var(--tw-translate-x)var(--tw-translate-y)}.hexby-desktop-looks .cursor-default,.hexby-desktop-looks.cursor-default{cursor:default}.hexby-desktop-looks .cursor-pointer,.hexby-desktop-looks.cursor-pointer{cursor:pointer}.hexby-desktop-looks .cursor-text,.hexby-desktop-looks.cursor-text{cursor:text}.hexby-desktop-looks .resize-none,.hexby-desktop-looks.resize-none{resize:none}.hexby-desktop-looks .resize-y,.hexby-desktop-looks.resize-y{resize:vertical}.hexby-desktop-looks .auto-cols-fr,.hexby-desktop-looks.auto-cols-fr{grid-auto-columns:minmax(0,1fr)}.hexby-desktop-looks .grid-flow-col,.hexby-desktop-looks.grid-flow-col{grid-auto-flow:column}.hexby-desktop-looks .grid-cols-3,.hexby-desktop-looks.grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.hexby-desktop-looks .flex-col,.hexby-desktop-looks.flex-col{flex-direction:column}.hexby-desktop-looks .flex-wrap,.hexby-desktop-looks.flex-wrap{flex-wrap:wrap}.hexby-desktop-looks .items-center,.hexby-desktop-looks.items-center{align-items:center}.hexby-desktop-looks .justify-between,.hexby-desktop-looks.justify-between{justify-content:space-between}.hexby-desktop-looks .justify-center,.hexby-desktop-looks.justify-center{justify-content:center}.hexby-desktop-looks .justify-end,.hexby-desktop-looks.justify-end{justify-content:flex-end}.hexby-desktop-looks .gap-0\\.5,.hexby-desktop-looks.gap-0\\.5{gap:calc(var(--spacing)*.5)}.hexby-desktop-looks .gap-1,.hexby-desktop-looks.gap-1{gap:calc(var(--spacing)*1)}.hexby-desktop-looks .gap-1\\.5,.hexby-desktop-looks.gap-1\\.5{gap:calc(var(--spacing)*1.5)}.hexby-desktop-looks .gap-2,.hexby-desktop-looks.gap-2{gap:calc(var(--spacing)*2)}.hexby-desktop-looks .gap-6,.hexby-desktop-looks.gap-6{gap:calc(var(--spacing)*6)}.hexby-desktop-looks .gap-\\[5px\\],.hexby-desktop-looks.gap-\\[5px\\]{gap:5px}.hexby-desktop-looks .justify-self-end,.hexby-desktop-looks.justify-self-end{justify-self:flex-end}.hexby-desktop-looks .truncate,.hexby-desktop-looks.truncate{text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.hexby-desktop-looks .overflow-auto,.hexby-desktop-looks.overflow-auto{overflow:auto}.hexby-desktop-looks .overflow-hidden,.hexby-desktop-looks.overflow-hidden{overflow:hidden}.hexby-desktop-looks .overflow-y-auto,.hexby-desktop-looks.overflow-y-auto{overflow-y:auto}.hexby-desktop-looks .rounded,.hexby-desktop-looks.rounded{border-radius:.25rem}.hexby-desktop-looks .rounded-\\[5px\\],.hexby-desktop-looks.rounded-\\[5px\\]{border-radius:5px}.hexby-desktop-looks .rounded-\\[10px\\],.hexby-desktop-looks.rounded-\\[10px\\]{border-radius:10px}.hexby-desktop-looks .rounded-full,.hexby-desktop-looks.rounded-full{border-radius:3.40282e38px}.hexby-desktop-looks .rounded-lg,.hexby-desktop-looks.rounded-lg{border-radius:var(--radius-lg)}.hexby-desktop-looks .rounded-md,.hexby-desktop-looks.rounded-md{border-radius:var(--radius-md)}.hexby-desktop-looks .rounded-sm,.hexby-desktop-looks.rounded-sm{border-radius:var(--radius-sm)}.hexby-desktop-looks .rounded-xl,.hexby-desktop-looks.rounded-xl{border-radius:var(--radius-xl)}.hexby-desktop-looks .rounded-bl-none,.hexby-desktop-looks.rounded-bl-none{border-bottom-left-radius:0}.hexby-desktop-looks .border,.hexby-desktop-looks.border{border-style:var(--tw-border-style);border-width:1px}.hexby-desktop-looks .border-0,.hexby-desktop-looks.border-0{border-style:var(--tw-border-style);border-width:0}.hexby-desktop-looks .border-2,.hexby-desktop-looks.border-2{border-style:var(--tw-border-style);border-width:2px}.hexby-desktop-looks .border-b,.hexby-desktop-looks.border-b{border-bottom-style:var(--tw-border-style);border-bottom-width:1px}.hexby-desktop-looks .border-l,.hexby-desktop-looks.border-l{border-left-style:var(--tw-border-style);border-left-width:1px}.hexby-desktop-looks .border-accent,.hexby-desktop-looks.border-accent{border-color:var(--accent)}.hexby-desktop-looks .border-danger,.hexby-desktop-looks.border-danger{border-color:var(--danger)}.hexby-desktop-looks .border-light-border,.hexby-desktop-looks.border-light-border{border-color:var(--light-border)}.hexby-desktop-looks .border-lighter-border,.hexby-desktop-looks.border-lighter-border{border-color:var(--lighter-border)}.hexby-desktop-looks .border-sub-20,.hexby-desktop-looks.border-sub-20{border-color:var(--sub-20)}.hexby-desktop-looks .border-transparent,.hexby-desktop-looks.border-transparent{border-color:#0000}.hexby-desktop-looks .border-white,.hexby-desktop-looks.border-white{border-color:var(--white)}.hexby-desktop-looks .\\!bg-light-bg,.hexby-desktop-looks.\\!bg-light-bg{background-color:var(--light-bg)!important}.hexby-desktop-looks .bg-\\[color\\:var\\(--surface-backdrop\\)\\],.hexby-desktop-looks.bg-\\[color\\:var\\(--surface-backdrop\\)\\]{background-color:var(--surface-backdrop)}.hexby-desktop-looks .bg-accent,.hexby-desktop-looks.bg-accent{background-color:var(--accent)}.hexby-desktop-looks .bg-accent-6,.hexby-desktop-looks.bg-accent-6{background-color:var(--accent-6)}.hexby-desktop-looks .bg-background,.hexby-desktop-looks.bg-background{background-color:var(--background)}.hexby-desktop-looks .bg-current,.hexby-desktop-looks.bg-current{background-color:currentColor}.hexby-desktop-looks .bg-dark-bg,.hexby-desktop-looks.bg-dark-bg{background-color:var(--dark-bg)}.hexby-desktop-looks .bg-light-bg,.hexby-desktop-looks.bg-light-bg{background-color:var(--light-bg)}.hexby-desktop-looks .bg-light-border,.hexby-desktop-looks.bg-light-border{background-color:var(--light-border)}.hexby-desktop-looks .bg-lighter-bg,.hexby-desktop-looks.bg-lighter-bg{background-color:var(--lighter-bg)}.hexby-desktop-looks .bg-pop-bg,.hexby-desktop-looks.bg-pop-bg{background-color:var(--pop-bg)}.hexby-desktop-looks .bg-sub-10,.hexby-desktop-looks.bg-sub-10{background-color:var(--sub-10)}.hexby-desktop-looks .bg-sub-20,.hexby-desktop-looks.bg-sub-20{background-color:var(--sub-20)}.hexby-desktop-looks .bg-transparent,.hexby-desktop-looks.bg-transparent{background-color:#0000}.hexby-desktop-looks .bg-white,.hexby-desktop-looks.bg-white{background-color:var(--white)}.hexby-desktop-looks .\\[mask-size\\:contain\\],.hexby-desktop-looks.\\[mask-size\\:contain\\]{-webkit-mask-size:contain;mask-size:contain}.hexby-desktop-looks .\\[mask-position\\:center\\],.hexby-desktop-looks.\\[mask-position\\:center\\]{-webkit-mask-position:50%;mask-position:50%}.hexby-desktop-looks .\\[mask-repeat\\:no-repeat\\],.hexby-desktop-looks.\\[mask-repeat\\:no-repeat\\]{-webkit-mask-repeat:no-repeat;mask-repeat:no-repeat}.hexby-desktop-looks .fill-none,.hexby-desktop-looks.fill-none{fill:none}.hexby-desktop-looks .stroke-current,.hexby-desktop-looks.stroke-current{stroke:currentColor}.hexby-desktop-looks .\\[stroke-width\\:1\\.2\\],.hexby-desktop-looks.\\[stroke-width\\:1\\.2\\]{stroke-width:1.2px}.hexby-desktop-looks .\\[stroke-width\\:1\\.5\\],.hexby-desktop-looks.\\[stroke-width\\:1\\.5\\]{stroke-width:1.5px}.hexby-desktop-looks .\\[stroke-width\\:1\\.6\\],.hexby-desktop-looks.\\[stroke-width\\:1\\.6\\]{stroke-width:1.6px}.hexby-desktop-looks .\\[stroke-width\\:1\\.8\\],.hexby-desktop-looks.\\[stroke-width\\:1\\.8\\]{stroke-width:1.8px}.hexby-desktop-looks .\\[stroke-width\\:2\\],.hexby-desktop-looks.\\[stroke-width\\:2\\]{stroke-width:2px}.hexby-desktop-looks .p-0,.hexby-desktop-looks.p-0{padding:calc(var(--spacing)*0)}.hexby-desktop-looks .p-0\\.5,.hexby-desktop-looks.p-0\\.5{padding:calc(var(--spacing)*.5)}.hexby-desktop-looks .p-1\\.5,.hexby-desktop-looks.p-1\\.5{padding:calc(var(--spacing)*1.5)}.hexby-desktop-looks .p-2\\.5,.hexby-desktop-looks.p-2\\.5{padding:calc(var(--spacing)*2.5)}.hexby-desktop-looks .p-4,.hexby-desktop-looks.p-4{padding:calc(var(--spacing)*4)}.hexby-desktop-looks .px-0\\.5,.hexby-desktop-looks.px-0\\.5{padding-inline:calc(var(--spacing)*.5)}.hexby-desktop-looks .px-1\\.5,.hexby-desktop-looks.px-1\\.5{padding-inline:calc(var(--spacing)*1.5)}.hexby-desktop-looks .px-2,.hexby-desktop-looks.px-2{padding-inline:calc(var(--spacing)*2)}.hexby-desktop-looks .px-2\\.5,.hexby-desktop-looks.px-2\\.5{padding-inline:calc(var(--spacing)*2.5)}.hexby-desktop-looks .px-3,.hexby-desktop-looks.px-3{padding-inline:calc(var(--spacing)*3)}.hexby-desktop-looks .px-4,.hexby-desktop-looks.px-4{padding-inline:calc(var(--spacing)*4)}.hexby-desktop-looks .px-\\[5px\\],.hexby-desktop-looks.px-\\[5px\\]{padding-inline:5px}.hexby-desktop-looks .px-\\[18px\\],.hexby-desktop-looks.px-\\[18px\\]{padding-inline:18px}.hexby-desktop-looks .py-1\\.5,.hexby-desktop-looks.py-1\\.5{padding-block:calc(var(--spacing)*1.5)}.hexby-desktop-looks .py-2,.hexby-desktop-looks.py-2{padding-block:calc(var(--spacing)*2)}.hexby-desktop-looks .py-2\\.5,.hexby-desktop-looks.py-2\\.5{padding-block:calc(var(--spacing)*2.5)}.hexby-desktop-looks .py-\\[3px\\],.hexby-desktop-looks.py-\\[3px\\]{padding-block:3px}.hexby-desktop-looks .pt-1\\.5,.hexby-desktop-looks.pt-1\\.5{padding-top:calc(var(--spacing)*1.5)}.hexby-desktop-looks .pr-2,.hexby-desktop-looks.pr-2{padding-right:calc(var(--spacing)*2)}.hexby-desktop-looks .pb-1,.hexby-desktop-looks.pb-1{padding-bottom:calc(var(--spacing)*1)}.hexby-desktop-looks .pl-2\\.5,.hexby-desktop-looks.pl-2\\.5{padding-left:calc(var(--spacing)*2.5)}.hexby-desktop-looks .text-left,.hexby-desktop-looks.text-left{text-align:left}.hexby-desktop-looks .font-\\[inherit\\],.hexby-desktop-looks.font-\\[inherit\\]{font-family:inherit}.hexby-desktop-looks .font-sans,.hexby-desktop-looks.font-sans{font-family:Hexby CJK,ui-sans-serif,system-ui,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol,Noto Color Emoji}.hexby-desktop-looks .text-sm,.hexby-desktop-looks.text-sm{font-size:var(--text-sm);line-height:var(--tw-leading,var(--text-sm--line-height))}.hexby-desktop-looks .text-xs,.hexby-desktop-looks.text-xs{font-size:var(--text-xs);line-height:var(--tw-leading,var(--text-xs--line-height))}.hexby-desktop-looks .text-\\[9px\\],.hexby-desktop-looks.text-\\[9px\\]{font-size:9px}.hexby-desktop-looks .text-\\[10px\\],.hexby-desktop-looks.text-\\[10px\\]{font-size:10px}.hexby-desktop-looks .text-\\[11px\\],.hexby-desktop-looks.text-\\[11px\\]{font-size:11px}.hexby-desktop-looks .text-\\[12px\\],.hexby-desktop-looks.text-\\[12px\\]{font-size:12px}.hexby-desktop-looks .text-\\[13px\\],.hexby-desktop-looks.text-\\[13px\\]{font-size:13px}.hexby-desktop-looks .leading-\\[1\\.4\\],.hexby-desktop-looks.leading-\\[1\\.4\\]{--tw-leading:1.4;line-height:1.4}.hexby-desktop-looks .leading-\\[1\\.5\\],.hexby-desktop-looks.leading-\\[1\\.5\\]{--tw-leading:1.5;line-height:1.5}.hexby-desktop-looks .leading-normal,.hexby-desktop-looks.leading-normal{--tw-leading:var(--leading-normal);line-height:var(--leading-normal)}.hexby-desktop-looks .font-bold,.hexby-desktop-looks.font-bold{--tw-font-weight:var(--font-weight-bold);font-weight:var(--font-weight-bold)}.hexby-desktop-looks .font-medium,.hexby-desktop-looks.font-medium{--tw-font-weight:var(--font-weight-medium);font-weight:var(--font-weight-medium)}.hexby-desktop-looks .font-normal,.hexby-desktop-looks.font-normal{--tw-font-weight:var(--font-weight-normal);font-weight:var(--font-weight-normal)}.hexby-desktop-looks .font-semibold,.hexby-desktop-looks.font-semibold{--tw-font-weight:var(--font-weight-semibold);font-weight:var(--font-weight-semibold)}.hexby-desktop-looks .tracking-\\[-0\\.01em\\],.hexby-desktop-looks.tracking-\\[-0\\.01em\\]{--tw-tracking:-.01em;letter-spacing:-.01em}.hexby-desktop-looks .tracking-\\[0\\.4px\\],.hexby-desktop-looks.tracking-\\[0\\.4px\\]{--tw-tracking:.4px;letter-spacing:.4px}.hexby-desktop-looks .tracking-wide,.hexby-desktop-looks.tracking-wide{--tw-tracking:var(--tracking-wide);letter-spacing:var(--tracking-wide)}.hexby-desktop-looks .wrap-break-word,.hexby-desktop-looks.wrap-break-word{overflow-wrap:break-word}.hexby-desktop-looks .text-ellipsis,.hexby-desktop-looks.text-ellipsis{text-overflow:ellipsis}.hexby-desktop-looks .whitespace-nowrap,.hexby-desktop-looks.whitespace-nowrap{white-space:nowrap}.hexby-desktop-looks .whitespace-pre,.hexby-desktop-looks.whitespace-pre{white-space:pre}.hexby-desktop-looks .whitespace-pre-wrap,.hexby-desktop-looks.whitespace-pre-wrap{white-space:pre-wrap}.hexby-desktop-looks .\\!text-accent,.hexby-desktop-looks.\\!text-accent{color:var(--accent)!important}.hexby-desktop-looks .text-\\(--lighter-sub\\),.hexby-desktop-looks.text-\\(--lighter-sub\\){color:var(--lighter-sub)}.hexby-desktop-looks .text-accent,.hexby-desktop-looks.text-accent{color:var(--accent)}.hexby-desktop-looks .text-danger,.hexby-desktop-looks.text-danger{color:var(--danger)}.hexby-desktop-looks .text-light-text,.hexby-desktop-looks.text-light-text{color:var(--light-text)}.hexby-desktop-looks .text-main,.hexby-desktop-looks.text-main{color:var(--main)}.hexby-desktop-looks .text-sub,.hexby-desktop-looks.text-sub{color:var(--sub)}.hexby-desktop-looks .text-white,.hexby-desktop-looks.text-white{color:var(--white)}.hexby-desktop-looks .uppercase,.hexby-desktop-looks.uppercase{text-transform:uppercase}.hexby-desktop-looks .tabular-nums,.hexby-desktop-looks.tabular-nums{--tw-numeric-spacing:tabular-nums;font-variant-numeric:var(--tw-ordinal,)var(--tw-slashed-zero,)var(--tw-numeric-figure,)var(--tw-numeric-spacing,)var(--tw-numeric-fraction,)}.hexby-desktop-looks .opacity-50,.hexby-desktop-looks.opacity-50{opacity:.5}.hexby-desktop-looks .opacity-60,.hexby-desktop-looks.opacity-60{opacity:.6}.hexby-desktop-looks .shadow-\\[0_1px_2px_var\\(--board-frame-shadow\\)\\],.hexby-desktop-looks.shadow-\\[0_1px_2px_var\\(--board-frame-shadow\\)\\]{--tw-shadow:0 1px 2px var(--tw-shadow-color,var(--board-frame-shadow));box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.hexby-desktop-looks .shadow-\\[0_2px_8px_var\\(--board-frame-shadow\\)\\],.hexby-desktop-looks.shadow-\\[0_2px_8px_var\\(--board-frame-shadow\\)\\]{--tw-shadow:0 2px 8px var(--tw-shadow-color,var(--board-frame-shadow));box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.hexby-desktop-looks .shadow-\\[0_8px_24px_rgb\\(0_0_0\\/0\\.24\\)\\],.hexby-desktop-looks.shadow-\\[0_8px_24px_rgb\\(0_0_0\\/0\\.24\\)\\]{--tw-shadow:0 8px 24px var(--tw-shadow-color,#0000003d);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.hexby-desktop-looks .shadow-\\[0_12px_32px_rgb\\(0_0_0_\\/_32\\%\\)\\],.hexby-desktop-looks.shadow-\\[0_12px_32px_rgb\\(0_0_0_\\/_32\\%\\)\\]{--tw-shadow:0 12px 32px var(--tw-shadow-color,#00000052);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.hexby-desktop-looks .ring-2,.hexby-desktop-looks.ring-2{--tw-ring-shadow:var(--tw-ring-inset,)0 0 0 calc(2px + var(--tw-ring-offset-width))var(--tw-ring-color,currentcolor);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.hexby-desktop-looks .ring-accent,.hexby-desktop-looks.ring-accent{--tw-ring-color:var(--accent)}.hexby-desktop-looks .ring-offset-1,.hexby-desktop-looks.ring-offset-1{--tw-ring-offset-width:1px;--tw-ring-offset-shadow:var(--tw-ring-inset,)0 0 0 var(--tw-ring-offset-width)var(--tw-ring-offset-color)}.hexby-desktop-looks .transition-colors,.hexby-desktop-looks.transition-colors{transition-property:color,background-color,border-color,outline-color,text-decoration-color,fill,stroke,--tw-gradient-from,--tw-gradient-via,--tw-gradient-to;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.hexby-desktop-looks .transition-transform,.hexby-desktop-looks.transition-transform{transition-property:transform,translate,scale,rotate;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.hexby-desktop-looks .duration-150,.hexby-desktop-looks.duration-150{--tw-duration:.15s;transition-duration:.15s}.hexby-desktop-looks .ease-out,.hexby-desktop-looks.ease-out{--tw-ease:var(--ease-out);transition-timing-function:var(--ease-out)}.hexby-desktop-looks .outline-none,.hexby-desktop-looks.outline-none{--tw-outline-style:none;outline-style:none}.hexby-desktop-looks .select-none,.hexby-desktop-looks.select-none{-webkit-user-select:none;user-select:none}.hexby-desktop-looks .placeholder\\:text-light-text::placeholder,.hexby-desktop-looks.placeholder\\:text-light-text::placeholder{color:var(--light-text)}.hexby-desktop-looks .placeholder\\:text-sub::placeholder,.hexby-desktop-looks.placeholder\\:text-sub::placeholder{color:var(--sub)}.hexby-desktop-looks .focus-within\\:border-accent:focus-within,.hexby-desktop-looks.focus-within\\:border-accent:focus-within{border-color:var(--accent)}@media (hover:hover){.hexby-desktop-looks .hover\\:bg-accent-6:hover,.hexby-desktop-looks.hover\\:bg-accent-6:hover{background-color:var(--accent-6)}.hexby-desktop-looks .hover\\:bg-light-bg:hover,.hexby-desktop-looks.hover\\:bg-light-bg:hover{background-color:var(--light-bg)}.hexby-desktop-looks .hover\\:bg-sub-10:hover,.hexby-desktop-looks.hover\\:bg-sub-10:hover{background-color:var(--sub-10)}.hexby-desktop-looks .hover\\:bg-sub-20:hover,.hexby-desktop-looks.hover\\:bg-sub-20:hover{background-color:var(--sub-20)}.hexby-desktop-looks .hover\\:text-main:hover,.hexby-desktop-looks.hover\\:text-main:hover{color:var(--main)}.hexby-desktop-looks .hover\\:brightness-\\[\\.96\\]:hover,.hexby-desktop-looks.hover\\:brightness-\\[\\.96\\]:hover{--tw-brightness:brightness(.96);filter:var(--tw-blur,)var(--tw-brightness,)var(--tw-contrast,)var(--tw-grayscale,)var(--tw-hue-rotate,)var(--tw-invert,)var(--tw-saturate,)var(--tw-sepia,)var(--tw-drop-shadow,)}}.hexby-desktop-looks .focus\\:border-accent:focus,.hexby-desktop-looks.focus\\:border-accent:focus{border-color:var(--accent)}.hexby-desktop-looks .focus-visible\\:outline-2:focus-visible,.hexby-desktop-looks.focus-visible\\:outline-2:focus-visible{outline-style:var(--tw-outline-style);outline-width:2px}.hexby-desktop-looks .focus-visible\\:-outline-offset-2:focus-visible,.hexby-desktop-looks.focus-visible\\:-outline-offset-2:focus-visible{outline-offset:calc(2px*-1)}.hexby-desktop-looks .focus-visible\\:outline-offset-2:focus-visible,.hexby-desktop-looks.focus-visible\\:outline-offset-2:focus-visible{outline-offset:2px}.hexby-desktop-looks .focus-visible\\:outline-accent:focus-visible,.hexby-desktop-looks.focus-visible\\:outline-accent:focus-visible{outline-color:var(--accent)}.hexby-desktop-looks .aria-disabled\\:cursor-default[aria-disabled=true],.hexby-desktop-looks.aria-disabled\\:cursor-default[aria-disabled=true]{cursor:default}.hexby-desktop-looks .aria-disabled\\:opacity-40[aria-disabled=true],.hexby-desktop-looks.aria-disabled\\:opacity-40[aria-disabled=true]{opacity:.4}.hexby-desktop-looks .aria-expanded\\:border-accent[aria-expanded=true],.hexby-desktop-looks.aria-expanded\\:border-accent[aria-expanded=true]{border-color:var(--accent)}.hexby-desktop-looks .aria-expanded\\:bg-light-bg[aria-expanded=true],.hexby-desktop-looks.aria-expanded\\:bg-light-bg[aria-expanded=true]{background-color:var(--light-bg)}.hexby-desktop-looks .aria-expanded\\:text-main[aria-expanded=true],.hexby-desktop-looks.aria-expanded\\:text-main[aria-expanded=true]{color:var(--main)}.hexby-desktop-looks .aria-expanded\\:shadow-\\[0_0_0_1px_var\\(--accent\\)\\][aria-expanded=true],.hexby-desktop-looks.aria-expanded\\:shadow-\\[0_0_0_1px_var\\(--accent\\)\\][aria-expanded=true]{--tw-shadow:0 0 0 1px var(--tw-shadow-color,var(--accent));box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.hexby-desktop-looks .aria-pressed\\:bg-sub-10[aria-pressed=true],.hexby-desktop-looks.aria-pressed\\:bg-sub-10[aria-pressed=true]{background-color:var(--sub-10)}.hexby-desktop-looks .aria-pressed\\:text-accent[aria-pressed=true],.hexby-desktop-looks.aria-pressed\\:text-accent[aria-pressed=true]{color:var(--accent)}@container titlebar not (min-width:1100px){.hexby-desktop-looks .\\@max-\\[1100px\\]\\/titlebar\\:px-2,.hexby-desktop-looks.\\@max-\\[1100px\\]\\/titlebar\\:px-2{padding-inline:calc(var(--spacing)*2)}}.hexby-desktop-looks .\\[\\&_svg\\]\\:size-2\\.5 svg,.hexby-desktop-looks.\\[\\&_svg\\]\\:size-2\\.5 svg{width:calc(var(--spacing)*2.5);height:calc(var(--spacing)*2.5)}.hexby-desktop-looks .\\[\\&_svg\\]\\:size-3 svg,.hexby-desktop-looks.\\[\\&_svg\\]\\:size-3 svg{width:calc(var(--spacing)*3);height:calc(var(--spacing)*3)}.hexby-desktop-looks .\\[\\&_svg\\]\\:size-3\\.5 svg,.hexby-desktop-looks.\\[\\&_svg\\]\\:size-3\\.5 svg{width:calc(var(--spacing)*3.5);height:calc(var(--spacing)*3.5)}.hexby-desktop-looks .\\[\\&_svg\\]\\:size-4 svg,.hexby-desktop-looks.\\[\\&_svg\\]\\:size-4 svg{width:calc(var(--spacing)*4);height:calc(var(--spacing)*4)}.hexby-desktop-looks .\\[\\&_svg\\]\\:w-3\\.5 svg,.hexby-desktop-looks.\\[\\&_svg\\]\\:w-3\\.5 svg{width:calc(var(--spacing)*3.5)}.hexby-desktop-looks .\\[\\&_svg\\]\\:shrink-0 svg,.hexby-desktop-looks.\\[\\&_svg\\]\\:shrink-0 svg{flex-shrink:0}.hexby-desktop-looks .\\[\\&_svg\\]\\:fill-none svg,.hexby-desktop-looks.\\[\\&_svg\\]\\:fill-none svg{fill:none}.hexby-desktop-looks .\\[\\&_svg\\]\\:stroke-current svg,.hexby-desktop-looks.\\[\\&_svg\\]\\:stroke-current svg{stroke:currentColor}.hexby-desktop-looks .\\[\\&_svg\\]\\:\\[stroke-width\\:1\\.2\\] svg,.hexby-desktop-looks.\\[\\&_svg\\]\\:\\[stroke-width\\:1\\.2\\] svg{stroke-width:1.2px}.hexby-desktop-looks .\\[\\&_svg\\]\\:\\[stroke-width\\:1\\.8\\] svg,.hexby-desktop-looks.\\[\\&_svg\\]\\:\\[stroke-width\\:1\\.8\\] svg{stroke-width:1.8px}.hexby-desktop-looks .\\[\\&_svg\\]\\:text-sub svg,.hexby-desktop-looks.\\[\\&_svg\\]\\:text-sub svg{color:var(--sub)}.hexby-desktop-looks .\\[\\&_svg\\:first-child\\]\\:size-3\\.5 svg:first-child,.hexby-desktop-looks.\\[\\&_svg\\:first-child\\]\\:size-3\\.5 svg:first-child{width:calc(var(--spacing)*3.5);height:calc(var(--spacing)*3.5)}.hexby-desktop-looks .\\[\\&_svg\\:first-child\\]\\:\\[stroke-width\\:1\\.2\\] svg:first-child,.hexby-desktop-looks.\\[\\&_svg\\:first-child\\]\\:\\[stroke-width\\:1\\.2\\] svg:first-child{stroke-width:1.2px}.hexby-desktop-looks .\\[\\&_svg\\:last-child\\]\\:size-3 svg:last-child,.hexby-desktop-looks.\\[\\&_svg\\:last-child\\]\\:size-3 svg:last-child{width:calc(var(--spacing)*3);height:calc(var(--spacing)*3)}}.hexby-desktop-looks,:root[data-theme=\"dark\"] .hexby-desktop-looks,:root[data-hexby-theme=\"dark\"] .hexby-desktop-looks{color-scheme:dark;--accent:#00b08c;--accent-solid:var(--accent);--accent-6:var(--accent)}@supports (color:color-mix(in lab, red, red)){.hexby-desktop-looks,:root[data-theme=\"dark\"] .hexby-desktop-looks,:root[data-hexby-theme=\"dark\"] .hexby-desktop-looks{--accent-6:color-mix(in srgb,var(--accent)6%,transparent)}}.hexby-desktop-looks,:root[data-theme=\"dark\"] .hexby-desktop-looks,:root[data-hexby-theme=\"dark\"] .hexby-desktop-looks{--accent-12:var(--accent)}@supports (color:color-mix(in lab, red, red)){.hexby-desktop-looks,:root[data-theme=\"dark\"] .hexby-desktop-looks,:root[data-hexby-theme=\"dark\"] .hexby-desktop-looks{--accent-12:color-mix(in srgb,var(--accent)12%,transparent)}}.hexby-desktop-looks,:root[data-theme=\"dark\"] .hexby-desktop-looks,:root[data-hexby-theme=\"dark\"] .hexby-desktop-looks{--accent-20:var(--accent)}@supports (color:color-mix(in lab, red, red)){.hexby-desktop-looks,:root[data-theme=\"dark\"] .hexby-desktop-looks,:root[data-hexby-theme=\"dark\"] .hexby-desktop-looks{--accent-20:color-mix(in srgb,var(--accent)20%,transparent)}}.hexby-desktop-looks,:root[data-theme=\"dark\"] .hexby-desktop-looks,:root[data-hexby-theme=\"dark\"] .hexby-desktop-looks{--accent-50:var(--accent)}@supports (color:color-mix(in lab, red, red)){.hexby-desktop-looks,:root[data-theme=\"dark\"] .hexby-desktop-looks,:root[data-hexby-theme=\"dark\"] .hexby-desktop-looks{--accent-50:color-mix(in srgb,var(--accent)50%,transparent)}}.hexby-desktop-looks,:root[data-theme=\"dark\"] .hexby-desktop-looks,:root[data-hexby-theme=\"dark\"] .hexby-desktop-looks{--accent-75:var(--accent)}@supports (color:color-mix(in lab, red, red)){.hexby-desktop-looks,:root[data-theme=\"dark\"] .hexby-desktop-looks,:root[data-hexby-theme=\"dark\"] .hexby-desktop-looks{--accent-75:color-mix(in srgb,var(--accent)75%,transparent)}}.hexby-desktop-looks,:root[data-theme=\"dark\"] .hexby-desktop-looks,:root[data-hexby-theme=\"dark\"] .hexby-desktop-looks{--accent-foreground:white;--chip-on-hover-tint:#00000026;--accent-text:var(--accent);--danger:#ff6b6b;--danger-12:#ff6b6b1f;--white:#fff;--background:#1d1d1f;--alternative-inverse-bg:#e6eaec;--alternative-inverse-main:#232324;--alternative-inverse-sub:#7f7f80;--alternative-inverse-border:#dae4e1;--alternative-inverse-accent:var(--accent);--alternative-inverse-pop-bg:#fff;--alternative-inverse-light-bg:#f3f3f3;--alternative-inverse-warning:#946200;--alternative-inverse-info:#2367c4;--light-border:#27272a;--lighter-border:#3c3c41;--dark-border:#29292c;--main:#fff;--main-6:#ffffff0f;--sub:#959a9c;--sub-5:#8990900d;--sub-10:#8990901a;--sub-20:#89909033;--sub-30:#8990904d;--lighter-sub:#808586;--light-text:#6d6d72;--color:#fff;--pop-bg:var(--background);--light-bg:#313135;--lighter-bg:#28282a;--dark-bg:#16161a;--overlay-shadow:#00000073;--picker-dialog-shadow:#0000001a;--shadow-color:var(--dark-bg);--toast-shadow:#00000073;--device-camera:#000;--app-bg:var(--background);--panel-bg:var(--pop-bg);--panel-bg-raised:var(--light-bg);--panel-border:var(--light-border);--panel-border-strong:var(--lighter-border);--canvas-bg:var(--dark-bg);--canvas-grid:var(--main-6);--canvas-grid-strong:var(--sub-20);--canvas-selection:var(--accent);--canvas-drop-line:#00ffcd;--canvas-drop-target:var(--accent)}@supports (color:color-mix(in lab, red, red)){.hexby-desktop-looks,:root[data-theme=\"dark\"] .hexby-desktop-looks,:root[data-hexby-theme=\"dark\"] .hexby-desktop-looks{--canvas-drop-target:color-mix(in srgb,var(--accent)75%,var(--background))}}.hexby-desktop-looks,:root[data-theme=\"dark\"] .hexby-desktop-looks,:root[data-hexby-theme=\"dark\"] .hexby-desktop-looks{--canvas-drop-child:var(--accent)}@supports (color:color-mix(in lab, red, red)){.hexby-desktop-looks,:root[data-theme=\"dark\"] .hexby-desktop-looks,:root[data-hexby-theme=\"dark\"] .hexby-desktop-looks{--canvas-drop-child:color-mix(in srgb,var(--accent)20%,var(--background))}}.hexby-desktop-looks,:root[data-theme=\"dark\"] .hexby-desktop-looks,:root[data-hexby-theme=\"dark\"] .hexby-desktop-looks{--text-primary:var(--main);--text-secondary:var(--sub);--text-muted:var(--light-text);--accent-muted:var(--accent-6);--warning:#d8a657;--attention:#d8a657;--attention-6:#d8a6571f;--attention-12:#d8a65738;--info:#4d9fff;--review-working:#a617ff;--success:#4fc786;--success-16:#4fc78629;--merged:#ab7df8;--merged-16:#ab7df829;--surface-sunken:var(--lighter-bg);--surface-sunken-hover:var(--light-bg);--surface-hover:var(--light-bg);--surface-card:var(--pop-bg);--surface-backdrop:var(--dark-bg)}@supports (color:color-mix(in lab, red, red)){.hexby-desktop-looks,:root[data-theme=\"dark\"] .hexby-desktop-looks,:root[data-hexby-theme=\"dark\"] .hexby-desktop-looks{--surface-backdrop:color-mix(in srgb,var(--dark-bg)72%,transparent)}}.hexby-desktop-looks,:root[data-theme=\"dark\"] .hexby-desktop-looks,:root[data-hexby-theme=\"dark\"] .hexby-desktop-looks{--settings-dark-preview:#1d1d1f;--settings-light-preview:#fff;--brand-accent:var(--accent);--brand-accent-strong:var(--accent);--workspace-toolbar-bg:var(--pop-bg);--workspace-toolbar-active-bg:var(--light-bg);--workspace-toolbar-chip-bg:var(--lighter-bg);--workspace-toolbar-divider:var(--lighter-border);--workspace-toolbar-text:var(--main);--workspace-toolbar-muted:var(--sub);--workspace-toolbar-accent:var(--accent);--accent-strong:var(--accent);--github-brand:#8b5cf6;--gitlab-brand:#fc6d26;--bitbucket-brand:#2684ff;--bitbucket-brand-secondary:#216bcc;--react-brand:#61dafb;--vue-brand:#42b883;--angular-brand:#ff3b6b;--html-brand:#f16529;--preview-skeleton-bg:var(--lighter-bg);--preview-shimmer-soft:var(--white)}@supports (color:color-mix(in lab, red, red)){.hexby-desktop-looks,:root[data-theme=\"dark\"] .hexby-desktop-looks,:root[data-hexby-theme=\"dark\"] .hexby-desktop-looks{--preview-shimmer-soft:color-mix(in srgb,var(--white)1.3%,transparent)}}.hexby-desktop-looks,:root[data-theme=\"dark\"] .hexby-desktop-looks,:root[data-hexby-theme=\"dark\"] .hexby-desktop-looks{--preview-shimmer-peak:var(--white)}@supports (color:color-mix(in lab, red, red)){.hexby-desktop-looks,:root[data-theme=\"dark\"] .hexby-desktop-looks,:root[data-hexby-theme=\"dark\"] .hexby-desktop-looks{--preview-shimmer-peak:color-mix(in srgb,var(--white)6.89%,transparent)}}.hexby-desktop-looks,:root[data-theme=\"dark\"] .hexby-desktop-looks,:root[data-hexby-theme=\"dark\"] .hexby-desktop-looks{--git-modified:#e2c08d;--git-added:#73c991;--git-deleted:#f14c4c;--git-conflicted:#e4676b;--map-page:var(--accent);--map-component:#8b5cf6;--map-code-file:#4d9fff;--map-edge:#45454c;--pages-page-surface:var(--lighter-bg);--pages-page-border:var(--lighter-border);--pages-component-surface:var(--lighter-bg);--pages-component-border:var(--lighter-border);--pages-selected-surface:var(--light-bg);--pages-selected-border:var(--lighter-sub);--pages-node-dim-border:var(--panel-border);--pages-node-shadow:var(--shadow-color)}@supports (color:color-mix(in lab, red, red)){.hexby-desktop-looks,:root[data-theme=\"dark\"] .hexby-desktop-looks,:root[data-hexby-theme=\"dark\"] .hexby-desktop-looks{--pages-node-shadow:color-mix(in srgb,var(--shadow-color)24%,transparent)}}.hexby-desktop-looks,:root[data-theme=\"dark\"] .hexby-desktop-looks,:root[data-hexby-theme=\"dark\"] .hexby-desktop-looks{--pages-edge:var(--sub);--pages-port-fill:var(--light-bg);--pages-port-stroke:var(--accent);--pages-node-dim:var(--canvas-bg)}@supports (color:color-mix(in lab, red, red)){.hexby-desktop-looks,:root[data-theme=\"dark\"] .hexby-desktop-looks,:root[data-hexby-theme=\"dark\"] .hexby-desktop-looks{--pages-node-dim:color-mix(in srgb,var(--canvas-bg)90%,transparent)}}.hexby-desktop-looks,:root[data-theme=\"dark\"] .hexby-desktop-looks,:root[data-hexby-theme=\"dark\"] .hexby-desktop-looks{--project-tile-bg:#8990901a;--project-tile-folder:#6d6d72;--project-tile-tab:#959a9c;--project-tile-mark:#959a9c;--picker-page-bg:var(--dark-bg);--picker-card-bg:var(--sub-5);--picker-card-hover:var(--sub-10);--picker-chip-bg:transparent;--radius-sm:4px;--radius-md:6px;--board-canvas:#1a1b1d;--board-section:#ffffff08;--board-section-border:#ffffff14;--board-frame-shadow:#00000073;--board-card:#2a2a2f;--board-field-border:var(--lighter-border);--board-sticky-intent:#f2d675;--board-sticky-question:#a9c9f2;--board-sticky-heads-up:#f2b1a8;--board-sticky-note:#d6d9de;--board-sticky-ink:#1b1d1f;--board-mark:#fb923c;--board-mark-12:#fb923c38;--board-highlight:#facc1547;--board-swatch-yellow:#f2d675;--board-swatch-blue:#a9c9f2;--board-swatch-pink:#f2b1a8;--board-swatch-green:#a7e3b5;--board-swatch-purple:#cdb8f5;--board-swatch-gray:#d6d9de;--board-swatch-white:#fff;--board-swatch-ink:#1b1d1f;--board-swatch-orange:#fb923c}:root[data-theme=\"light\"] .hexby-desktop-looks,:root[data-hexby-theme=\"light\"] .hexby-desktop-looks{color-scheme:light;--accent-text:var(--accent)}@supports (color:color-mix(in lab, red, red)){:root[data-theme=\"light\"] .hexby-desktop-looks,:root[data-hexby-theme=\"light\"] .hexby-desktop-looks{--accent-text:color-mix(in srgb,var(--accent)66%,black)}}:root[data-theme=\"light\"] .hexby-desktop-looks,:root[data-hexby-theme=\"light\"] .hexby-desktop-looks{--danger:#d1403f;--danger-12:#d1403f1f;--white:#fff;--background:#fff;--alternative-inverse-bg:#1d1d1f;--alternative-inverse-main:#fff;--alternative-inverse-sub:#959a9c;--alternative-inverse-border:#3c3c41;--alternative-inverse-accent:var(--accent);--alternative-inverse-pop-bg:#1d1d1f;--alternative-inverse-light-bg:#313135;--alternative-inverse-warning:#d8a657;--alternative-inverse-info:#4d9fff;--light-border:#eeecf2;--lighter-border:#dae4e1;--dark-border:#e4e2e8;--main:#232324;--main-6:#2323240f;--sub:#7f7f80;--sub-5:#7f7f800d;--sub-10:#7f7f801a;--sub-20:#7f7f8033;--sub-30:#7f7f804d;--lighter-sub:#949797;--light-text:#a1aaab;--color:#fff;--pop-bg:#fff;--light-bg:#f3f3f3;--lighter-bg:#f5f6f6;--dark-bg:#ebeaed;--overlay-shadow:#00000073;--picker-dialog-shadow:#0000001a;--shadow-color:var(--main);--toast-shadow:#0000001f;--device-camera:#000;--app-bg:var(--background);--panel-bg:var(--pop-bg);--panel-bg-raised:var(--pop-bg);--panel-border:var(--light-border);--panel-border-strong:var(--lighter-border);--canvas-bg:var(--dark-bg);--canvas-grid:var(--main-6);--canvas-grid-strong:var(--sub-20);--canvas-selection:var(--accent);--canvas-drop-line:#00ffcd;--canvas-drop-target:var(--accent)}@supports (color:color-mix(in lab, red, red)){:root[data-theme=\"light\"] .hexby-desktop-looks,:root[data-hexby-theme=\"light\"] .hexby-desktop-looks{--canvas-drop-target:color-mix(in srgb,var(--accent)75%,var(--background))}}:root[data-theme=\"light\"] .hexby-desktop-looks,:root[data-hexby-theme=\"light\"] .hexby-desktop-looks{--canvas-drop-child:var(--accent)}@supports (color:color-mix(in lab, red, red)){:root[data-theme=\"light\"] .hexby-desktop-looks,:root[data-hexby-theme=\"light\"] .hexby-desktop-looks{--canvas-drop-child:color-mix(in srgb,var(--accent)20%,var(--background))}}:root[data-theme=\"light\"] .hexby-desktop-looks,:root[data-hexby-theme=\"light\"] .hexby-desktop-looks{--text-primary:var(--main);--text-secondary:var(--sub);--text-muted:var(--light-text);--accent-muted:var(--accent-6);--warning:#946200;--attention:#946200;--attention-6:#9462001a;--attention-12:#9462002e;--info:#2367c4;--review-working:#8612ce;--success:#2f9d63;--success-16:#2f9d6329;--merged:#8250df;--merged-16:#8250df1f;--surface-sunken:var(--light-bg);--surface-sunken-hover:var(--lighter-bg);--surface-hover:var(--light-bg);--surface-card:var(--pop-bg);--surface-backdrop:var(--main)}@supports (color:color-mix(in lab, red, red)){:root[data-theme=\"light\"] .hexby-desktop-looks,:root[data-hexby-theme=\"light\"] .hexby-desktop-looks{--surface-backdrop:color-mix(in srgb,var(--main)25%,transparent)}}:root[data-theme=\"light\"] .hexby-desktop-looks,:root[data-hexby-theme=\"light\"] .hexby-desktop-looks{--brand-accent:var(--accent);--brand-accent-strong:var(--accent);--workspace-toolbar-bg:var(--pop-bg);--workspace-toolbar-active-bg:var(--light-bg);--workspace-toolbar-chip-bg:var(--lighter-bg);--workspace-toolbar-divider:var(--light-border);--workspace-toolbar-text:var(--main);--workspace-toolbar-muted:var(--sub);--workspace-toolbar-accent:var(--accent);--accent-strong:var(--accent);--github-brand:#8250df;--gitlab-brand:#e24329;--bitbucket-brand:#0052cc;--bitbucket-brand-secondary:#216bcc;--react-brand:#087ea4;--vue-brand:#2f9768;--angular-brand:#dd0031;--html-brand:#e34f26;--preview-skeleton-bg:var(--main)}@supports (color:color-mix(in lab, red, red)){:root[data-theme=\"light\"] .hexby-desktop-looks,:root[data-hexby-theme=\"light\"] .hexby-desktop-looks{--preview-skeleton-bg:color-mix(in srgb,var(--main)7%,var(--dark-bg))}}:root[data-theme=\"light\"] .hexby-desktop-looks,:root[data-hexby-theme=\"light\"] .hexby-desktop-looks{--preview-shimmer-soft:var(--white)}@supports (color:color-mix(in lab, red, red)){:root[data-theme=\"light\"] .hexby-desktop-looks,:root[data-hexby-theme=\"light\"] .hexby-desktop-looks{--preview-shimmer-soft:color-mix(in srgb,var(--white)10%,transparent)}}:root[data-theme=\"light\"] .hexby-desktop-looks,:root[data-hexby-theme=\"light\"] .hexby-desktop-looks{--preview-shimmer-peak:var(--white)}@supports (color:color-mix(in lab, red, red)){:root[data-theme=\"light\"] .hexby-desktop-looks,:root[data-hexby-theme=\"light\"] .hexby-desktop-looks{--preview-shimmer-peak:color-mix(in srgb,var(--white)53%,transparent)}}:root[data-theme=\"light\"] .hexby-desktop-looks,:root[data-hexby-theme=\"light\"] .hexby-desktop-looks{--git-modified:#895503;--git-added:#587c0c;--git-deleted:#ad0707;--git-conflicted:#ad0707;--map-page:var(--accent);--map-component:#8250df;--map-code-file:#0969da;--map-edge:#c6c4cc;--pages-page-surface:var(--lighter-bg);--pages-page-border:var(--lighter-border);--pages-component-surface:var(--lighter-bg);--pages-component-border:var(--lighter-border);--pages-selected-surface:var(--light-bg);--pages-selected-border:var(--lighter-sub);--pages-node-dim-border:var(--panel-border);--pages-node-shadow:var(--shadow-color)}@supports (color:color-mix(in lab, red, red)){:root[data-theme=\"light\"] .hexby-desktop-looks,:root[data-hexby-theme=\"light\"] .hexby-desktop-looks{--pages-node-shadow:color-mix(in srgb,var(--shadow-color)12%,transparent)}}:root[data-theme=\"light\"] .hexby-desktop-looks,:root[data-hexby-theme=\"light\"] .hexby-desktop-looks{--pages-edge:var(--sub);--pages-port-fill:var(--light-bg);--pages-port-stroke:var(--accent-text);--pages-node-dim:var(--canvas-bg)}@supports (color:color-mix(in lab, red, red)){:root[data-theme=\"light\"] .hexby-desktop-looks,:root[data-hexby-theme=\"light\"] .hexby-desktop-looks{--pages-node-dim:color-mix(in srgb,var(--canvas-bg)90%,transparent)}}:root[data-theme=\"light\"] .hexby-desktop-looks,:root[data-hexby-theme=\"light\"] .hexby-desktop-looks{--project-tile-bg:#7f7f801a;--project-tile-folder:#cfcfcf;--project-tile-tab:#7f7f807a;--project-tile-mark:#fff9;--picker-page-bg:#fff;--picker-card-bg:#f2f2f2;--picker-card-hover:#e8e9e9;--picker-chip-bg:#fff;--radius-sm:4px;--radius-md:6px;--board-canvas:#eceef1;--board-section:#ffffffb8;--board-section-border:#11121414;--board-frame-shadow:#11121424;--board-card:#fff;--board-field-border:#bcc0c6;--board-sticky-intent:#fde68a;--board-sticky-question:#bfdbfe;--board-sticky-heads-up:#fecaca;--board-sticky-note:#e5e7eb;--board-sticky-ink:#1b1d1f;--board-mark:#ea580c;--board-mark-12:#ea580c24;--board-highlight:#facc1557;--board-swatch-yellow:#fde68a;--board-swatch-blue:#bfdbfe;--board-swatch-pink:#fecaca;--board-swatch-green:#bbf7d0;--board-swatch-purple:#ddd6fe;--board-swatch-gray:#e5e7eb;--board-swatch-white:#fff;--board-swatch-ink:#1b1d1f;--board-swatch-orange:#ea580c}@keyframes preview-skeleton-shimmer{0%{transform:translate(-100%)}to{transform:translate(100%)}}@property --preview-shimmer-position{syntax:\"<percentage>\";inherits:false;initial-value:-150%}@keyframes preview-element-shimmer{0%{--preview-shimmer-position:-150%}to{--preview-shimmer-position:100%}}.hexby-desktop-looks .canvas-initial-skeleton,.hexby-desktop-looks.canvas-initial-skeleton{container-type:size}.hexby-desktop-looks .canvas-skeleton-scene,.hexby-desktop-looks.canvas-skeleton-scene{aspect-ratio:1150/766;width:min(88cqw,132.115cqh,1150px)}.hexby-desktop-looks .canvas-skeleton-frame,.hexby-desktop-looks.canvas-skeleton-frame{border-radius:4px}@keyframes indeterminate-progress-slide{0%{transform:translate(-100%)}to{transform:translate(340%)}}.hexby-desktop-looks .indeterminate-progress-bar,.hexby-desktop-looks.indeterminate-progress-bar{width:30%;animation:1.4s ease-in-out infinite indeterminate-progress-slide}@keyframes review-toggle-flash{}@keyframes success-badge-pop{0%{opacity:0;transform:scale(.6)}60%{opacity:1;transform:scale(1.08)}to{opacity:1;transform:scale(1)}}@keyframes success-badge-ring{0%{opacity:.5;transform:scale(.75)}to{opacity:0;transform:scale(1.6)}}@keyframes success-badge-draw{0%{stroke-dashoffset:26px}to{stroke-dashoffset:0}}.hexby-desktop-looks .success-badge,.hexby-desktop-looks.success-badge{animation:.42s cubic-bezier(.22,1,.36,1) both success-badge-pop}.hexby-desktop-looks .success-badge svg path,.hexby-desktop-looks.success-badge svg path{stroke-dasharray:26;animation:.45s ease-out .18s both success-badge-draw}.hexby-desktop-looks .success-badge-ring,.hexby-desktop-looks.success-badge-ring{animation:.9s ease-out .12s both success-badge-ring}@media (prefers-reduced-motion:reduce){.hexby-desktop-looks .indeterminate-progress-bar,.hexby-desktop-looks.indeterminate-progress-bar{width:100%;animation:none}.hexby-desktop-looks .success-badge,.hexby-desktop-looks.success-badge,.hexby-desktop-looks .success-badge svg path,.hexby-desktop-looks.success-badge svg path,.hexby-desktop-looks .success-badge-ring,.hexby-desktop-looks.success-badge-ring{animation:none}.hexby-desktop-looks .success-badge svg path,.hexby-desktop-looks.success-badge svg path{stroke-dasharray:none}}.hexby-desktop-looks .map-edge.is-dimmed,.hexby-desktop-looks.map-edge.is-dimmed{stroke:var(--map-edge)}@supports (color:color-mix(in lab, red, red)){.hexby-desktop-looks .map-edge.is-dimmed,.hexby-desktop-looks.map-edge.is-dimmed{stroke:color-mix(in srgb,var(--map-edge)30%,var(--canvas-bg)70%)}}.hexby-desktop-looks .canvas-skeleton-frame:after,.hexby-desktop-looks.canvas-skeleton-frame:after{top:var(--skeleton-plane-top);left:var(--skeleton-plane-left);width:var(--skeleton-plane-width);height:var(--skeleton-plane-height);content:\"\";background:linear-gradient(104deg,transparent 36%,var(--light-bg)50%,transparent 64%);animation:1.8s linear infinite preview-skeleton-shimmer;position:absolute;transform:translate(-100%)}@property --tw-translate-x{syntax:\"*\";inherits:false;initial-value:0}@property --tw-translate-y{syntax:\"*\";inherits:false;initial-value:0}@property --tw-translate-z{syntax:\"*\";inherits:false;initial-value:0}@property --tw-border-style{syntax:\"*\";inherits:false;initial-value:solid}@property --tw-leading{syntax:\"*\";inherits:false}@property --tw-font-weight{syntax:\"*\";inherits:false}@property --tw-tracking{syntax:\"*\";inherits:false}@property --tw-ordinal{syntax:\"*\";inherits:false}@property --tw-slashed-zero{syntax:\"*\";inherits:false}@property --tw-numeric-figure{syntax:\"*\";inherits:false}@property --tw-numeric-spacing{syntax:\"*\";inherits:false}@property --tw-numeric-fraction{syntax:\"*\";inherits:false}@property --tw-shadow{syntax:\"*\";inherits:false;initial-value:0 0 #0000}@property --tw-shadow-color{syntax:\"*\";inherits:false}@property --tw-shadow-alpha{syntax:\"<percentage>\";inherits:false;initial-value:100%}@property --tw-inset-shadow{syntax:\"*\";inherits:false;initial-value:0 0 #0000}@property --tw-inset-shadow-color{syntax:\"*\";inherits:false}@property --tw-inset-shadow-alpha{syntax:\"<percentage>\";inherits:false;initial-value:100%}@property --tw-ring-color{syntax:\"*\";inherits:false}@property --tw-ring-shadow{syntax:\"*\";inherits:false;initial-value:0 0 #0000}@property --tw-inset-ring-color{syntax:\"*\";inherits:false}@property --tw-inset-ring-shadow{syntax:\"*\";inherits:false;initial-value:0 0 #0000}@property --tw-ring-inset{syntax:\"*\";inherits:false}@property --tw-ring-offset-width{syntax:\"<length>\";inherits:false;initial-value:0}@property --tw-ring-offset-color{syntax:\"*\";inherits:false;initial-value:#fff}@property --tw-ring-offset-shadow{syntax:\"*\";inherits:false;initial-value:0 0 #0000}@property --tw-duration{syntax:\"*\";inherits:false}@property --tw-ease{syntax:\"*\";inherits:false}@property --tw-blur{syntax:\"*\";inherits:false}@property --tw-brightness{syntax:\"*\";inherits:false}@property --tw-contrast{syntax:\"*\";inherits:false}@property --tw-grayscale{syntax:\"*\";inherits:false}@property --tw-hue-rotate{syntax:\"*\";inherits:false}@property --tw-invert{syntax:\"*\";inherits:false}@property --tw-opacity{syntax:\"*\";inherits:false}@property --tw-saturate{syntax:\"*\";inherits:false}@property --tw-sepia{syntax:\"*\";inherits:false}@property --tw-drop-shadow{syntax:\"*\";inherits:false}@property --tw-drop-shadow-color{syntax:\"*\";inherits:false}@property --tw-drop-shadow-alpha{syntax:\"<percentage>\";inherits:false;initial-value:100%}@property --tw-drop-shadow-size{syntax:\"*\";inherits:false}@property --tw-outline-style{syntax:\"*\";inherits:false;initial-value:solid}\n\n.hexby-desktop-looks{font:inherit;line-height:inherit}";
document.head.append(ownStyles);

// The page around the runner is a chat app's view that knows today's
// requests (ask, pick, merge, explore). An older copy of the view does not
// hear them, so it is offered none.
const hosted = document.documentElement.dataset.hexbyHost === "1";

// Where the canvas puts its tools and zoom: the right of the bar, as on the
// desktop app's toolbar. An older copy of the page has no place for them.
let tools = document.getElementById("hexby-idea-tools");
if (!tools) {
  tools = document.createElement("div");
  tools.id = "hexby-idea-tools";
  tools.hidden = true;
  bar.append(tools);
}

// Everything the runner loads sits next to it, wherever it was loaded from:
// its own page on the bundles CDN, or a chat app's view that imported it.
const here = (path) => new URL(path, import.meta.url).href;

// A review's page shows the one screen the review viewer names and nothing
// around it: the viewer has its own list of screens.
const inReview = document.documentElement.dataset.hexbyReview === "1";

// A page that compares two versions shows one screen of each, with nothing
// around it: it has its own way to pick the screen.
const bare = document.documentElement.dataset.hexbyBare === "1";
// The newer of two versions being compared takes notes, as on the desktop.
const notesInBare = document.documentElement.dataset.hexbyNotes === "1";
// A page that shows one screen's directions, as the desktop's exploration
// popup does, names that screen here.
const directionsOf = document.documentElement.dataset.hexbyDirections || "";

// hexby.ai's viewers frame this page (a shared page with lab=1, a review's
// page by how it was packed) and speak the messages below. Any other parent
// (a chat app's sandbox) is told nothing.
const inViewer = inReview || params.get("lab") === "1";

// A page that shows the idea inside its own frame (hexby.ai's viewer, or a
// chat app's view) names the idea itself, so the bar keeps only the screens.
const embedded = inViewer || document.documentElement.dataset.hexbyEmbedded === "1";

// The viewer's origin comes from the referrer, as in the desktop runtime;
// with none, nothing private is in these messages, so they go to whoever the
// parent is.
let viewerOrigin = "*";
try {
  if (document.referrer) viewerOrigin = new URL(document.referrer).origin;
} catch (error) {
  console.warn("[hexby-idea] unreadable referrer", error);
}
function tellViewer(type, extra) {
  if (!inViewer || window.parent === window) return;
  window.parent.postMessage(Object.assign({ __hexbyReviewBundle: true, type: type }, extra || {}), viewerOrigin);
}

function setTheme(theme) {
  document.documentElement.dataset.hexbyTheme = theme === "dark" ? "dark" : "light";
}
if (params.has("theme")) setTheme(params.get("theme"));
window.addEventListener("message", (event) => {
  if (!inViewer || event.source !== window.parent) return;
  const data = event.data;
  if (!data || data.__hexbyReviewViewer !== true) return;
  if (data.type === "set-theme") setTheme(data.theme);
  else onViewerMessage(data);
});

// ---------------------------------------------------------------------------
// Zoom for a screen shown alone or in Preview App, as the desktop's component
// view has: the percent in the bar opens 100%, the presets and a stepper, and
// a pinch (or Ctrl/Cmd with the wheel) zooms too. The canvas has its own
// zoom. Only on the idea's own page in a chat app's view.
// ---------------------------------------------------------------------------

const SCREEN_ZOOM_MIN = 0.25;
const SCREEN_ZOOM_MAX = 4;
// The step buttons move in 10% steps, as the desktop's Preview App does
// (ZOOM_STEP in preview-view-toolbar.tsx).
const SCREEN_ZOOM_STEP = 0.1;
const SCREEN_ZOOM_PRESETS = [0.5, 1, 2];
// Kept for the browser tab, so the next version of the idea opens as large.
const SCREEN_ZOOM_KEY = "hexby-idea-screen-zoom";
const zoomable = hosted && !bare && !inReview && !directionsOf;
let screenZoom = 1;
let zoomBox = null;

function applyScreenZoom() {
  mount.style.zoom = screenZoom === 1 ? "" : String(screenZoom);
}

if (zoomable) {
  try {
    const kept = Number.parseFloat(sessionStorage.getItem(SCREEN_ZOOM_KEY) || "");
    if (Number.isFinite(kept) && kept >= SCREEN_ZOOM_MIN && kept <= SCREEN_ZOOM_MAX) screenZoom = kept;
  } catch (error) {
    // Expected: some sandboxes have no storage. The screen opens at 100%.
    console.debug("[hexby-idea] zoom not read", error);
  }
  applyScreenZoom();
}

function setScreenZoom(next) {
  if (!Number.isFinite(next)) return;
  // To a whole percent, so ten steps of 10% land on 200%, not beside it.
  screenZoom = Math.round(Math.min(SCREEN_ZOOM_MAX, Math.max(SCREEN_ZOOM_MIN, next)) * 100) / 100;
  applyScreenZoom();
  try {
    sessionStorage.setItem(SCREEN_ZOOM_KEY, String(screenZoom));
  } catch (error) {
    console.debug("[hexby-idea] zoom not kept", error);
  }
  if (zoomBox) zoomBox.paint();
  // The notes pinned on the screen move with it.
  queuePins();
}

// The zoom at which the whole screen shows without scrolling, never above
// 100%. A smaller screen lays out wider and so shorter, so the first guess
// is corrected a few times.
function fitScreenZoom() {
  const room = window.innerHeight - (bar.style.display === "none" ? 0 : bar.getBoundingClientRect().height);
  let zoom = 1;
  for (let pass = 0; pass < 6; pass += 1) {
    mount.style.zoom = zoom === 1 ? "" : String(zoom);
    const tall = mount.getBoundingClientRect().height;
    if (tall <= room + 1 || tall === 0) break;
    zoom = Math.max(SCREEN_ZOOM_MIN, zoom * (room / tall));
    if (zoom === SCREEN_ZOOM_MIN) break;
  }
  // Down to a whole percent, so the last line is not a pixel out of sight.
  setScreenZoom(Math.floor(zoom * 100) / 100);
  window.scrollTo(0, 0);
}

// The desktop's zoom control, part for part: the canvas's own builder
// (src/idea/canvas/zoom-control.ts), with what a screen shown alone can do.
function buildScreenZoom() {
  const control = HexbyIdeaCanvas.createZoomControl({
    looks: HexbyIdeaCanvas.ZOOM_CONTROL_LOOKS,
    scale: () => screenZoom,
    actions: [
      { label: "Zoom to 100%", onClick: () => setScreenZoom(1) },
      { label: "Zoom to fit", onClick: fitScreenZoom },
    ],
    presets: SCREEN_ZOOM_PRESETS,
    onSetScale: setScreenZoom,
    onStep: (direction) => setScreenZoom(screenZoom + direction * SCREEN_ZOOM_STEP),
    zoomOutTitle: "Zoom out",
    zoomInTitle: "Zoom in",
  });
  const box = document.createElement("div");
  box.id = "hexby-idea-screen-zoom";
  box.append(control.element);
  box.paint = control.paint;
  return box;
}

// Shown with a screen, hidden with the canvas or a message. It sits at the
// right of the page's bar, or floats where the page is drawn without one.
function paintScreenZoom(shown) {
  if (!zoomable) return;
  if (!zoomBox) zoomBox = buildScreenZoom();
  const docked = bar.style.display !== "none";
  zoomBox.dataset.docked = docked ? "1" : "0";
  const home = docked ? bar : document.body;
  if (zoomBox.parentElement !== home || zoomBox.nextElementSibling) home.append(zoomBox);
  zoomBox.hidden = !shown;
  zoomBox.paint();
}

window.addEventListener("wheel", (event) => {
  if (!zoomBox || zoomBox.hidden || (!event.ctrlKey && !event.metaKey)) return;
  // Otherwise the browser zooms the whole chat.
  event.preventDefault();
  setScreenZoom(screenZoom * Math.exp(-event.deltaY * 0.01));
}, { passive: false });

function showMessage(heading, detail) {
  mount.style.display = "none";
  canvas.hidden = true;
  if (zoomBox) zoomBox.hidden = true;
  message.style.display = "block";
  message.replaceChildren();
  const strong = document.createElement("strong");
  strong.textContent = heading;
  message.append(strong, document.createTextNode(detail));
}

class ScreenBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { failed: null };
  }
  static getDerivedStateFromError(error) {
    return { failed: error };
  }
  componentDidCatch(error) {
    console.error("[hexby-idea] screen failed to render", error);
    // A direction fails inside its own stage; the rail and the others stay.
    if (this.props.inline) return;
    // A component found in a page's code may only draw inside that page.
    if (this.props.part) showMessage("This component needs data to be shown on its own", "Open the page it belongs to to see it in use.");
    else showMessage("This screen could not be shown", String((error && error.message) || error));
  }
  render() {
    if (this.state.failed && this.props.inline) {
      return createElement("p", { className: "hexby-idea-direction-failed" }, "This direction could not be shown: " + String((this.state.failed && this.state.failed.message) || this.state.failed));
    }
    return this.state.failed ? null : this.props.children;
  }
}

// ---------------------------------------------------------------------------
// One screen's directions, as the desktop's exploration popup shows them: the
// desktop's own kit (src/idea/idea-exploration-kit.ts) draws the rail with the
// current design first, the stage, Compare against the current design,
// Overview and the device switch. The page around this one (a chat app's
// view) draws the popup's title bar and hears which direction is on show.
// ---------------------------------------------------------------------------

// "My plants, watering timeline" is "Watering timeline" in a rail that is
// all about My plants.
function directionName(direction, base) {
  const name = direction.name || direction.id;
  if (!name.toLowerCase().startsWith(base.name.toLowerCase())) return name;
  const rest = name.slice(base.name.length).replace(/^[\s,:;.\-\u2013\u2014]+/, "");
  return rest ? rest.charAt(0).toUpperCase() + rest.slice(1) : name;
}

function tellDirection(detail) {
  // Also kept on the page, for a popup that starts listening late.
  document.documentElement.dataset.hexbyDirection = JSON.stringify(detail);
  window.dispatchEvent(new CustomEvent("hexby-idea-direction", { detail: detail }));
}

async function showDirections(baseId) {
  bar.style.display = "none";
  const base = screens.find((entry) => entry.id === baseId && !entry.variantOf && !entry.part);
  const directions = screens.filter((entry) => entry.variantOf === baseId);
  if (!base || directions.length === 0) {
    showMessage("No directions to show", "This screen has no directions in this version of the idea.");
    tellDirection(null);
    return;
  }
  const shown = [base, ...directions];
  let kit;
  let modules;
  try {
    [kit, ...modules] = await Promise.all([import(here("./exploration-kit.js")), ...shown.map((entry) => import(here("./" + entry.module)))]);
  } catch (error) {
    console.error("[hexby-idea] directions failed to load", error);
    showMessage("The directions could not be loaded", String((error && error.message) || error));
    tellDirection(null);
    return;
  }
  const drawnOf = new Map(shown.map((entry, index) => [entry.id, modules[index].default]));
  const options = [
    { id: base.id, name: "Current", why: "The design you have now." },
    ...directions.map((entry) => ({ id: entry.id, name: directionName(entry, base), why: entry.why || "" })),
  ];
  const named = new Map(options.map((option) => [option.id, option.name]));
  const first = directions[0].id;
  // Which direction is on show, for the popup's choices. The kit keeps the
  // rail's selection under this name (Workbench, id "main").
  function DirectionShown() {
    const [stored] = kit.useExplorationState("workbench:main", { option: first });
    const id = stored && named.has(stored.option) ? stored.option : first;
    useEffect(() => {
      tellDirection({ id: id, name: named.get(id), current: id === base.id, base: base.id });
    }, [id]);
    return null;
  }
  const stage = (selection) => {
    const drawn = drawnOf.get(selection.option) || drawnOf.get(base.id);
    return createElement(kit.Viewport, null, createElement(ScreenBoundary, { key: selection.option, inline: true }, createElement(drawn)));
  };
  document.documentElement.classList.add("hexby-idea-directions");
  message.style.display = "none";
  canvas.hidden = true;
  tools.hidden = true;
  mount.style.display = "";
  if (root) root.unmount();
  root = createRoot(mount);
  root.render(
    createElement(
      kit.Exploration,
      { title: base.name + " directions" },
      createElement(kit.Workbench, { railTitle: "Directions", options: options, initial: first, compare: base.id }, stage),
      createElement(DirectionShown),
    ),
  );
  markStarted();
}

let root = null;
let started = false;
let showing = 0;
let screens = [];

// The id of the tab that shows every screen at once.
const ALL = "__all";
// The id of the tab that runs the idea like the product: it starts on the
// first screen, and the screens' own links lead from one to the next.
const PREVIEW = "__preview";
// The id of the tab that shows the pages alone, as the desktop's Pages view.
const PAGES = "__pages";
// The id of the tab that shows one screen or component on its own.
const SINGLE = "__single";
// Which one, in the single view: a list of the screens, then the components.
const picker = document.createElement("select");
picker.id = "hexby-idea-pick";
picker.setAttribute("aria-label", "Screen or component to show");
picker.hidden = true;
const pickerBox = document.createElement("span");
pickerBox.id = "hexby-idea-pick-box";
pickerBox.append(picker);
tabs.after(pickerBox);
picker.addEventListener("change", () => {
  const chosen = screens.find((entry) => entry.id === picker.value);
  if (!chosen) return;
  leavePreview();
  void show(chosen);
});
let previewing = false;
// Whether the idea has pages to click through.
let hasPreview = false;
// The screens walked through to get here, for Back.
let trail = [];
let previewBar = null;

function markTab(id) {
  for (const tab of tabs.children) {
    tab.setAttribute("aria-selected", tab.dataset.screen === id ? "true" : "false");
  }
}

function remember(id) {
  try {
    const url = new URL(window.location.href);
    if (id === ALL) url.searchParams.delete("screen");
    else url.searchParams.set("screen", id);
    window.history.replaceState(null, "", url);
  } catch (error) {
    // Expected: a sandboxed document has no address to rewrite. The screen
    // is shown either way; only the address does not remember it.
    console.debug("[hexby-idea] address not updated", error);
  }
}

function markStarted() {
  if (started) return;
  started = true;
  requestAnimationFrame(() => tellViewer("mounted"));
}

// Tells the page around the runner (a chat app's view) what is on show.
function announce(screen) {
  // "preview" says the screen is a stop in Preview App, for the view to
  // open the next version of the idea the same way. An idea with one page
  // has no Preview App yet, and gets it once there is a second.
  window.dispatchEvent(new CustomEvent("hexby-idea-shown", { detail: screen ? Object.assign(named(screen), { preview: previewing || !hasPreview }) : null }));
}

// A screen as the page around the runner hears of it. "id" is the file the
// chat's tools know; "show" is what to ask this page for to see it again,
// which differs for a component found inside a file.
function named(screen) {
  // How many directions the screen has, for the view to offer them again.
  const directions = screens.filter((entry) => entry.variantOf === screen.id).length;
  return { id: screen.file || screen.id, name: screen.name, show: screen.id, part: Boolean(screen.part), variantOf: screen.variantOf || null, directions: directions };
}

async function show(screen) {
  const turn = ++showing;
  markTab(previewing ? PREVIEW : SINGLE);
  picker.value = screen.id;
  picker.hidden = previewing;
  pickerFace.paint();
  // A component is drawn with room around it, not edge to edge.
  // At the width the canvas shows it, in the middle of the page.
  mount.style.padding = screen.kind === "component" ? "24px" : "";
  mount.style.maxWidth = screen.kind === "component" ? "480px" : "";
  mount.style.margin = screen.kind === "component" ? "0 auto" : "";
  let module;
  try {
    module = await import(here("./" + screen.module));
  } catch (error) {
    if (turn !== showing) return;
    console.error("[hexby-idea] screen failed to load", error);
    showMessage("This screen could not be loaded", String((error && error.message) || error));
    if (!started) tellViewer("bundle-error", { message: String((error && error.message) || error) });
    return;
  }
  if (turn !== showing) return;
  // A component found inside a file is drawn from that file's module.
  const drawn = screen.part ? (module.__hexbyParts || {})[screen.part] : module.default;
  if (typeof drawn !== "function" && typeof drawn !== "object") {
    showMessage("This screen has nothing to show", "Its file does not export a component.");
    return;
  }

  message.style.display = "none";
  canvas.hidden = true;
  tools.hidden = true;
  mount.style.display = "";
  // A new root per screen, so one screen's state or crash never leaks into
  // the next.
  if (root) root.unmount();
  root = createRoot(mount);
  root.render(createElement(ScreenBoundary, { key: screen.id, part: Boolean(screen.part) }, createElement(drawn)));

  // Another screen starts at its top: the page kept the last one's scroll,
  // so it opened part way down.
  if (!current || current.id !== screen.id) window.scrollTo(0, 0);
  current = screen;
  paintPreviewBar();
  paintScreenZoom(true);
  remember(screen.id);
  announce(screen);
  tellPlace();
  queuePins();
  // The screen's own layout settles a moment after it is drawn.
  setTimeout(queuePins, 400);
  markStarted();
}

// ---------------------------------------------------------------------------
// The canvas: every screen at once, each drawn live in its own small page at
// a real device size. The canvas itself is src/idea/canvas/idea-canvas.ts,
// built from the desktop canvas's own code and put in here as written.
// ---------------------------------------------------------------------------

var HexbyIdeaCanvas=(function($){"use strict";function St(e){return Math.max(e,160)}function Ot(e,o,r={}){const a=r.preserveOrder?e:[...e].sort((g,l)=>g.name.localeCompare(l.name)||g.id.localeCompare(l.id)),h=[];let c=[],v=0;for(const g of a)v>0&&v+g.width>o&&(h.push(c),c=[],v=0),c.push(g),v+=g.width+150;c.length&&h.push(c);const m={};let u=0;return h.forEach((g,l)=>{const f=g.reduce((A,O)=>A+O.width,0)+150*(g.length-1),p=!(l===h.length-1)&&g.length>1?Math.max(150,150+(o-f)/(g.length-1)):150;let w=0,k=0;for(const A of g)m[A.id]={x:w,y:u},w+=A.width+p,k=Math.max(k,A.height);u+=k+150}),m}const Ne=4,Be=2,ie=13,Tt=9,ye=18/13;function Lt(e){const o=150*e;if(o-Ne-2>=ie*ye)return{fontPx:ie,offsetPx:Ne};const a=Math.min(ie-1,Math.floor((o-Be-1)/ye));return a>=Tt?{fontPx:a,offsetPx:Be}:void 0}"Sample".toLowerCase(),`${"example.com".split(".")[0]}`,"+12025550123".slice(2);const se=.01,zt=.12,ke=8,ae=1.25,He=2.1,It=420,Pt=1,Rt=80,De=["build","dist"];new Set(De);const Nt=De.map(e=>`**/${e}/**`);new Set(Nt);function Bt(e){return e.sections.reduce((o,r)=>o+r.recordIds.length,0)}const L=300,Z=900,je=2e3,Ht=32;function Dt(e){return Math.max(je,Ht*e/We)}const jt=Z*.2,le=180,Ce=120,Fe=600,_e=600,J=2400,We=700,Ft=13,Wt=.66,Gt=40,Zt=8,Vt=14;function Me(e,o){return Math.max(L*2,$t(e,o)-Z+jt)}function $t(e,o){return(Math.min(e.title.length,Vt)*Ft*Wt+Gt+String(Bt(e)).length*Zt)*o/We}const Ge=1500,ee=1.5,Ut=6,Xt=.1,Ze=1.04,Ee=240,Ae=90,Ve=120;function Se(e,o){return e.recordIds.flatMap(r=>{const a=o(r);return a?[{id:r,...a,width:St(a.width)}]:[]})}function Oe(e,o){if(!o.length)return{area:0,minWidth:J};if(e){const r=Ye(o);return{area:o.length*r.width*r.height,minWidth:Math.max(J,r.width*4)}}return{area:o.reduce((r,a)=>r+(a.width+150)*(a.height+150),0),minWidth:Math.max(Math.min(J,o.reduce((r,a)=>r+a.width,0)+150*(o.length-1)),...o.map(r=>r.width))}}function $e(e,o,r,a,h){const c=[];let v=[];const m=u=>{for(const g of v){const l=e[g];c[g]=Math.max(l.minWidth,l.area/u)}v=[]};return e.forEach((u,g)=>{v.push(g);const l=v.reduce((p,w)=>p+e[w].area,0),f=o-a*(v.length-1)-h*2*v.length,d=f>0?l/f:Number.POSITIVE_INFINITY;d>=r&&m(d)}),v.length&&m(Math.max(r,1)),c}function qt(e,o){const r=e.map(l=>({...l,folded:!1})),a=e.map(l=>{const f=l.sections.map(w=>Se(w,o)),d=f.map(w=>Oe(l.tiles,w)),p=l.sections.length>1;return{group:l,sections:f,parts:d,area:d.reduce((w,k)=>w+k.area,0)+(p?d.reduce((w,k)=>w+(le+_e)*k.minWidth,0):0),minWidth:Math.max(...d.map(w=>w.minWidth))}}),h=a.reduce((l,f)=>l+(f.minWidth+L*2+Z)*(f.area/f.minWidth+L*2+je),0),c=Math.max(J+L*2,...a.map(l=>l.minWidth+L*2)),v=Math.max(1,Math.round(Math.sqrt(a.length/ee))),m=l=>{const f={},d={},p=Math.max(1,a.length/v),w=l-p*(L*2+Z)+Z,A=a.reduce((C,z)=>C+z.area,0)/Math.max(w,1)/v,O=$e(a.map(C=>({area:C.area,minWidth:Math.max(C.minWidth,Me(C.group,l)-L*2)})),l,A,Z,L);return a.forEach((C,z)=>{const T=Math.min(O[z],l-L*2);if(f[C.group.id]=C.group.sections.length<2&&!C.group.tiles?Ue(C.sections[0]??[],T,0):T,C.group.sections.length<2)return;const G=C.area/T;$e(C.parts,T,Math.max(G-le,1),Fe,0).forEach((P,W)=>{d[`${C.group.id}#${W}`]=Ue(C.sections[W]??[],Math.min(P,T),Ge)})}),{canvasWidth:l,groupWidths:f,sectionWidths:d}};let u=Math.max(c,Math.sqrt(h*ee)),g=m(u);for(let l=0;l<Ut;l++){const f=qe({groupBy:"area",groups:r,...g},o).bottom;if(f<=0)break;const d=u/f;if(Math.abs(d/ee-1)<Xt)break;u=Math.max(c,Math.sqrt(u*f*ee)),g=m(u)}return g}const Kt=[1,.9,.8,.7,.6,.5],Yt=1.15;function Ue(e,o,r){if(!e.length)return o;const a=Math.max(r,...e.map(u=>u.width)),h={},c=ce(e,o,h),v=Math.max(c.height,...e.map(u=>u.height))*Yt;let m={width:o,area:c.width*c.height};for(const u of Kt){const g=Math.max(a,o*u),l=ce(e,g,h);if(l.height>v)break;const f=l.width*l.height;f<m.area&&(m={width:g,area:f})}return m.width}const Xe=new WeakMap;function qe(e,o){const r=e.groups.flatMap(c=>c.folded?[]:c.sections.flatMap(v=>v.recordIds.map(m=>{const u=o(m);return u?`${u.width}x${u.height}`:"-"}))).join(","),a=Xe.get(e);if(a?.key===r)return a.layout;const h=Qt(e,o);return Xe.set(e,{key:r,layout:h}),h}function Qt(e,o){let r=Ee;const a=e.groups.map(d=>{const p=e.groupWidths[d.id]??J,w=Jt(d,p,e,o);return w.tileWidth&&(r=w.tileWidth),w}),h={},c=[],v=[];let m=0,u=0,g=[];const l=()=>{const d=Math.max(0,...g.map(p=>a[p].height));u+=d+f,m=0,g=[]},f=Dt(e.canvasWidth);return e.groups.forEach((d,p)=>{const w=a[p],k=Math.max(w.width,Me(d,e.canvasWidth));m>0&&m+k>e.canvasWidth*Ze&&l(),c[p]={groupId:d.id,x:m,y:u,width:w.width,height:w.height,folded:d.folded};for(const[A,O]of Object.entries(w.positions))h[A]={x:m+O.x,y:u+O.y};for(const A of w.sectionPanels)v.push({...A,groupId:d.id,x:m+A.x,y:u+A.y});g.push(p),m+=k+Z}),g.length&&l(),{positions:h,frames:c,sectionPanels:v,tileWidth:r,bottom:Math.max(0,u-f)}}function Jt(e,o,r,a){const h={},c=[];if(e.folded)return{width:Me(e,r.canvasWidth),height:0,positions:h,sectionPanels:c};const v=p=>({width:p.width+L*2,height:p.height+L*2}),m=(p,w,k)=>{for(const[A,O]of Object.entries(p))h[A]={x:O.x+w,y:O.y+k}};if(e.sections.length<2){const p=Se(e.sections[0]??{recordIds:[]},a),w={},k=e.tiles?to(p,o,w):Ke(p,o,w);return m(w,L,L),{...v(k),positions:h,sectionPanels:c,tileWidth:e.tiles?Ee:void 0}}let u=0,g=0,l=0,f=[];const d=()=>{const p=Math.max(0,...f.map(w=>w.height));c.push(...f),g+=p+_e,u=0,f=[]};return e.sections.forEach((p,w)=>{const k=Se(p,a);if(!k.length)return;const A=r.sectionWidths[`${e.id}#${w}`]??Math.min(o,Oe(!1,k).minWidth),O={},C=Ke(k,A,O),z=Math.max(Ge,C.width)+Ce*2;u>0&&u+z>o*Ze&&d(),m(O,L+u+Ce,L+g+le),f.push({title:p.title??"",count:k.length,x:L+u,y:L+g,width:z,height:le+C.height+Ce}),l=Math.max(l,u+z),u+=z+Fe}),f.length&&d(),{...v({width:l,height:Math.max(0,g-_e)}),positions:h,sectionPanels:c}}const eo=2.5;function Ke(e,o,r){const a=ce(e,o,r);if(e.length<3||a.height<=a.width*eo)return a;const h=Oe(!1,e).area,c=Math.max(o,Math.sqrt(h*ee),...e.map(v=>v.width));if(c<=o)return a;for(const v of e)delete r[v.id];return ce(e,c,r)}function ce(e,o,r){let h=[{x:0,width:o+150,y:0}],c=0,v=0;for(const m of e){const u=Math.min(m.width,o)+150;let g;for(const d of h){if(d.x+u>o+150+.5)break;let p=0;for(const w of h)if(!(w.x+w.width<=d.x)){if(w.x>=d.x+u)break;p=Math.max(p,w.y)}(!g||p<g.y)&&(g={x:d.x,y:p})}const l=g??{x:0,y:Math.max(...h.map(d=>d.y))};r[m.id]=l,c=Math.max(c,l.x+m.width),v=Math.max(v,l.y+m.height);const f=[];for(const d of h){const p=d.x+d.width;if(p<=l.x||d.x>=l.x+u){f.push(d);continue}d.x<l.x&&f.push({...d,width:l.x-d.x}),p>l.x+u&&f.push({x:l.x+u,width:p-l.x-u,y:d.y})}f.push({x:l.x,width:u,y:l.y+m.height+150}),f.sort((d,p)=>d.x-p.x),h=[];for(const d of f){const p=h[h.length-1];p&&p.y===d.y&&p.x+p.width===d.x?p.width+=d.width:h.push({...d})}}return{width:c,height:v}}function Ye(e){return{width:Math.max(Ee,...e.map(o=>o.width+Ae)),height:Math.max(...e.map(o=>o.height))+Ve}}function to(e,o,r){if(!e.length)return{width:0,height:0};const a=Ye(e),h=Math.max(1,Math.floor((o+Ae)/a.width));e.forEach((v,m)=>{r[v.id]={x:m%h*a.width,y:Math.floor(m/h)*a.height}});const c=Math.ceil(e.length/h);return{width:Math.min(e.length,h)*a.width-Ae,height:c*a.height-Ve}}const oo=.0078;function Te(e){return Number.isFinite(e.zoom)?Math.min(e.maxZoom,Math.max(e.minZoom,e.zoom)):e.minZoom}function no(e,o){return e*Math.exp(-Math.max(-100,Math.min(100,o))*oo)}function ro(e){return typeof e=="number"?{top:e,right:e,bottom:e,left:e}:e}function io(e){const o=ro(e.padding),r=Math.max(1,e.viewport.width-o.left-o.right),a=Math.max(1,e.viewport.height-o.top-o.bottom),h=Te({zoom:Math.min(r/Math.max(1,e.rect.width),a/Math.max(1,e.rect.height)),minZoom:e.minZoom,maxZoom:e.maxZoom});return{pan:{x:o.left+r/2-(e.rect.x+e.rect.width/2)*h,y:o.top+a/2-(e.rect.y+e.rect.height/2)*h},zoom:h}}function so(e){const o=Math.min(e.padding,Math.max(0,(e.viewport.width-e.overlay.width-e.overlay.gap-e.rect.width*e.minZoom)/2)),r=Math.max(1,e.viewport.width-o*2-e.overlay.width-e.overlay.gap),a=Math.max(1,e.viewport.height-e.padding*2),h=Te({zoom:Math.min(r/Math.max(1,e.rect.width),a/Math.max(1,e.rect.height)),minZoom:e.minZoom,maxZoom:e.maxZoom}),c={x:e.viewport.width/2-(e.rect.x+e.rect.width/2)*h,y:e.viewport.height/2-(e.rect.y+e.rect.height/2)*h},m=c.x+(e.rect.x+e.rect.width)*h+e.overlay.gap+e.overlay.width-(e.viewport.width-o);m>0&&(c.x-=m);const u=c.y+e.rect.y*h,g=Math.max(e.rect.height*h,e.overlay.height),l=u+g-(e.viewport.height-e.padding);return l>0&&(c.y-=l),{pan:c,zoom:h}}function Qe(e){const o=Te({zoom:e.nextZoom,minZoom:e.minZoom,maxZoom:e.maxZoom});if(o===e.transform.zoom)return e.transform;if(!Number.isFinite(e.transform.zoom)||e.transform.zoom===0||!Number.isFinite(e.transform.pan.x)||!Number.isFinite(e.transform.pan.y)||!Number.isFinite(e.viewportPoint.x)||!Number.isFinite(e.viewportPoint.y))return{pan:e.transform.pan,zoom:o};const r=(e.viewportPoint.x-e.transform.pan.x)/e.transform.zoom,a=(e.viewportPoint.y-e.transform.pan.y)/e.transform.zoom;return{pan:{x:e.viewportPoint.x-r*o,y:e.viewportPoint.y-a*o},zoom:o}}function Je(e,o,r){return{pan:{x:e.pan.x+o,y:e.pan.y+r},zoom:e.zoom}}const Le="hexby-desktop-looks",ao=8;function lo(e){const{classes:o,icons:r}=e.looks,a=document.createElement("div");a.className=`${Le} ${o.deviceMenuBox}`;const h=document.createElement("button");h.type="button",h.className=o.deviceMenuTrigger,h.setAttribute("aria-expanded","false");const c=document.createElement("div");c.className=o.deviceMenu,c.setAttribute("role","menu"),c.setAttribute("aria-label","Screen sizes"),c.hidden=!0;const v=()=>!c.hidden,m=()=>{c.hidden=!0,h.setAttribute("aria-expanded","false")},u=[],g=()=>{const l=e.current(),f=e.options.find(p=>p.key===l)??e.options[0];if(!f)return;const d=`Screen size: ${f.label}`;h.title=d,h.setAttribute("aria-label",d),h.innerHTML=(r[f.icon]??"")+(r.chevronDown??"");for(const{row:p,key:w}of u){const k=w===l;p.className=k?o.deviceMenuRowSelected:o.deviceMenuRow,p.setAttribute("aria-checked",k?"true":"false")}};for(const l of e.options){const f=document.createElement("button");f.type="button",f.setAttribute("role","menuitemradio"),f.title=l.title,f.innerHTML=r[l.icon]??"";const d=document.createElement("span");d.className=o.deviceMenuRowLabel,d.textContent=l.label,f.append(d),f.addEventListener("click",()=>{m(),e.onChoose(l.key),g()}),u.push({row:f,key:l.key}),c.append(f)}return h.addEventListener("click",()=>{if(v()){m();return}g(),c.hidden=!1,h.setAttribute("aria-expanded","true"),c.style.marginLeft="";const l=c.getBoundingClientRect().right-(document.documentElement.clientWidth-ao);l>0&&(c.style.marginLeft=`${-l}px`)}),document.addEventListener("pointerdown",l=>{v()&&(l.target instanceof Node&&a.contains(l.target)||m())}),document.addEventListener("keydown",l=>{l.key==="Escape"&&v()&&m()}),a.append(h,c),g(),{element:a,close:m,isOpen:v}}function U(e){return Math.round(e*100)}function et(e){const{classes:o,icons:r}=e.looks,a=(y,M)=>{const H=document.createElement(y);return M&&(H.className=M),H},h=a("div",`${Le} ${o.zoomBox}`),c=a("button",o.zoomTrigger);c.type="button",c.setAttribute("aria-label","Zoom options"),c.setAttribute("aria-haspopup","true"),c.setAttribute("aria-expanded","false");const v=document.createTextNode("");c.append(v),c.insertAdjacentHTML("beforeend",r.chevronDown??"");const m=a("div",o.zoomMenu);m.hidden=!0;const u=a("span",o.zoomFieldMirror);u.setAttribute("aria-hidden","true");const g=a("input",o.zoomFieldInput);g.name="zoom",g.inputMode="decimal",g.setAttribute("aria-label","Custom zoom percentage");const l=y=>{g.value=y,u.textContent=y||" "},f=()=>{const y=Number.parseFloat(g.value.replace("%",""));if(!Number.isFinite(y)||y<=0){l(String(U(e.scale())));return}e.onSetScale(y/100)},d=()=>g.value!==String(U(e.scale())),p=()=>!m.hidden,w=()=>{m.hidden||(d()&&f(),m.hidden=!0,c.setAttribute("aria-expanded","false"))},k=y=>{y(),m.hidden=!0,c.setAttribute("aria-expanded","false")},A=[];for(const y of e.actions){const M=a("button",o.zoomMenuAction);M.type="button";const H=a("span","");if(H.textContent=y.label,M.append(H),y.shortcut){const j=a("kbd",o.zoomMenuShortcut);j.textContent=y.shortcut,M.append(j)}M.addEventListener("click",()=>k(y.onClick)),A.push({row:M,action:y}),m.append(M)}const O=a("div",o.zoomPresets),C=[];for(const y of e.presets){const M=a("button",o.zoomPresetOther);M.type="button",M.textContent=`${U(y)}%`,M.addEventListener("click",()=>k(()=>e.onSetScale(y))),C.push({button:M,preset:y}),O.append(M)}const z=(y,M,H,j)=>{const B=a("button",o.zoomStep);return B.type="button",B.title=H,B.setAttribute("aria-label",M),B.innerHTML=y,B.addEventListener("click",()=>e.onStep(j)),B},T=a("form",o.zoomField);T.addEventListener("submit",y=>{y.preventDefault(),f(),m.hidden=!0,c.setAttribute("aria-expanded","false")});const G=a("label",o.zoomFieldLabel),P=a("span",o.zoomFieldSizer);P.append(u,g);const W=a("span",o.zoomFieldUnit);W.setAttribute("aria-hidden","true"),W.textContent="%",G.append(P,W),T.append(G),g.addEventListener("input",()=>l(g.value)),g.addEventListener("blur",()=>{p()&&d()&&f()});const I=a("div",o.zoomStepper);I.append(z(r.zoomOut??"","Zoom out",e.zoomOutTitle,-1),T,z(r.zoomIn??"","Zoom in",e.zoomInTitle,1)),m.append(a("div",o.zoomMenuRule),O,I);const X=()=>{const y=U(e.scale());v.data=`${y}%`;for(const{button:M,preset:H}of C){const j=U(H)===y;M.className=j?o.zoomPresetCurrent:o.zoomPresetOther,M.setAttribute("aria-pressed",j?"true":"false")}document.activeElement!==g&&l(String(y))};return c.addEventListener("click",()=>{if(p()){w();return}for(const{row:y,action:M}of A)y.hidden=M.hidden?.()===!0;m.hidden=!1,c.setAttribute("aria-expanded","true"),l(String(U(e.scale()))),X()}),document.addEventListener("pointerdown",y=>{p()&&(y.target instanceof Node&&h.contains(y.target)||w())}),document.addEventListener("keydown",y=>{y.key==="Escape"&&p()&&w()}),h.append(c,m),X(),{element:h,paint:X,close:w,isOpen:p}}const tt=Object.fromEntries([{id:"general",label:"General",shortcuts:[{id:"quick-open",label:"Quick open or component search",chords:[["primary","P"],["primary","K"]]},{id:"project-search",label:"Search project files",chords:[["primary","shift","F"]]},{id:"toggle-theme",label:"Toggle light or dark theme",chords:[["primary","shift","L"]]},{id:"close-tab-or-window",label:"Close active code tab or window",chords:[["primary","W"]]},{id:"dismiss",label:"Close menu, overlay, or interaction",chords:[["escape"]]}]},{id:"views",label:"Workspace Views",shortcuts:[{id:"view-canvas",label:"Show All Components",chords:[["primary","1"]]},{id:"view-pages",label:"Show Pages",chords:[["primary","2"]]},{id:"view-map",label:"Show the Component Map",chords:[["primary","3"]]},{id:"view-component",label:"Show the Single Component View",chords:[["primary","4"]]},{id:"view-code",label:"Show the Code View",chords:[["primary","5"]]},{id:"view-preview",label:"Show the Preview App",chords:[["primary","6"]]}]},{id:"canvas-map",label:"Canvas & Component Map",shortcuts:[{id:"explore-with-hexby",label:"Explore with Hexby",chords:[["E"]]},{id:"design-mode",label:"Turn Design mode on or off",chords:[["D"]]},{id:"annotate-mode",label:"Turn Annotate mode on or off",chords:[["A"]]},{id:"select-tool",label:"Select tool",chords:[["V"]]},{id:"hand-tool",label:"Hand tool",chords:[["H"]]},{id:"temporary-hand-tool",label:"Temporarily use hand tool",chords:[["space"]]},{id:"enter-interaction",label:"Interact with selected preview",chords:[["enter"]]},{id:"zoom-in",label:"Zoom in",chords:[["+"],["primary","+"]]},{id:"zoom-out",label:"Zoom out",chords:[["-"],["primary","-"]]},{id:"actual-size",label:"Zoom to 100%",chords:[["shift","0"],["primary","0"]]},{id:"zoom-to-fit",label:"Zoom to fit",chords:[["shift","1"]]},{id:"zoom-to-selection",label:"Zoom to selection",chords:[["shift","2"]]},{id:"undo",label:"Undo",chords:[["primary","Z"]]},{id:"redo",label:"Redo",chords:[["primary","shift","Z"]]},{id:"search-variables",label:"Search project variables",chords:[["primary","F"]]},{id:"delete-selection",label:"Delete selection",chords:[["backspace"],["delete"]]},{id:"pan-canvas",label:"Pan canvas",chords:[["arrow-keys"]]},{id:"pan-canvas-faster",label:"Pan canvas faster",chords:[["shift","arrow-keys"]]}]},{id:"code",label:"Code",shortcuts:[{id:"save-file",label:"Save active file",chords:[["primary","S"]]},{id:"apply-json-changes",label:"Apply inspector JSON changes",chords:[["primary","enter"]]}]},{id:"chat",label:"Chat & Comments",shortcuts:[{id:"focus-chat",label:"Focus chat input",chords:[["C"]]},{id:"chat-find",label:"Find in chat",chords:[["primary","F"]]},{id:"send-message",label:"Send message",chords:[["enter"]]},{id:"steer-message",label:"Send message into the running reply",chords:[["primary","enter"]]},{id:"new-line",label:"Insert a new line",chords:[["shift","enter"]]},{id:"apply-document-comment",label:"Save document comment",chords:[["primary","enter"]]},{id:"navigate-suggestions",label:"Navigate command or mention suggestions",chords:[["arrow-keys"]]},{id:"accept-suggestion",label:"Accept command or mention suggestion",chords:[["enter"],["tab"]]}]},{id:"onboarding",label:"Analysis & Onboarding",shortcuts:[{id:"reanalyze-project",label:"Re-run project analysis",chords:[["primary","shift","A"]]}]},{id:"application",label:"Application & Window",shortcuts:[{id:"new-window",label:"New window",chords:[["primary","N"]]},{id:"open-project",label:"Open a project",chords:[["primary","O"]]},{id:"open-settings",label:"Open settings",chords:[["primary",","]]},{id:"reload-preview",label:"Reload the preview",chords:[["primary","R"]]},{id:"preview-back",label:"Back to the previous screen in the Preview App",chords:[["primary","["]]},{id:"toggle-explorer",label:"Toggle the explorer",chords:[["primary","B"]]},{id:"toggle-right-panel",label:"Toggle the right panel",chords:[["primary","alt","B"]]},{id:"ui-zoom-in",label:"Zoom in the Hexby interface",chords:[["primary","shift","alt","+"]]},{id:"ui-zoom-out",label:"Zoom out the Hexby interface",chords:[["primary","shift","alt","-"]]},{id:"ui-zoom-reset",label:"Reset the Hexby interface zoom",chords:[["primary","shift","alt","0"]]}]}].flatMap(e=>e.shortcuts.map(o=>[o.id,o]))),co={ctrl:"Ctrl",meta:"Meta",shift:"Shift",alt:"Alt","arrow-keys":"Arrow keys",backspace:"Backspace",delete:"Delete",enter:"Enter",escape:"Esc",space:"Space",tab:"Tab","+":"+","-":"−",",":",",0:"0",1:"1",2:"2",A:"A",B:"B",C:"C",D:"D",E:"E",F:"F",H:"H",K:"K",L:"L",N:"N",O:"O",P:"P",R:"R",S:"S",V:"V",W:"W",Z:"Z",ArrowLeft:"←",ArrowRight:"→",ArrowUp:"↑",ArrowDown:"↓"};function de(){return typeof navigator>"u"?"other":/Mac|iPhone|iPad|iPod/.test(navigator.platform)?"mac":"other"}function ho(e,o=de()){const r=e.map(a=>a==="primary"?o==="mac"?"⌘":"Ctrl":a==="shift"&&o==="mac"?"⇧":a==="alt"&&o==="mac"?"⌥":co[a]??a);return o==="mac"?r.join(""):r.join("+")}function uo(e,o=de()){return tt[e].chords.map(r=>ho(r,o)).join(" / ")}function po(e){return/^Key[A-Z]$/.test(e.code)?e.code.slice(3):/^Digit[0-9]$/.test(e.code)?e.code.slice(5):e.code==="Space"||e.key===" "?"space":e.key==="Escape"?"escape":e.key==="Enter"?"enter":e.key==="Tab"?"tab":e.key==="Backspace"?"backspace":e.key==="Delete"?"delete":e.key}function mo(e,o,r){const a=o.find(v=>!["primary","ctrl","meta","shift","alt"].includes(v));if(!a||(r==="mac"?e.metaKey:e.ctrlKey)!==o.includes("primary")||(r==="mac"&&e.ctrlKey)!==o.includes("ctrl")||(r==="other"&&e.metaKey)!==o.includes("meta"))return!1;const c=!o.includes("shift")&&(a==="+"&&e.key==="+"||a==="-"&&e.key==="_");return e.altKey!==o.includes("alt")||e.shiftKey!==(o.includes("shift")||c)?!1:a==="arrow-keys"?e.key.startsWith("Arrow"):a==="+"?e.key==="+"||e.key==="="||e.code==="Equal":a==="-"?e.key==="-"||e.key==="_"||e.code==="Minus":po(e).toLowerCase()===a.toLowerCase()}const fo="[enter component name here]",go="[enter page name here]",ot="[describe what you want to build]",xo="[paste your Figma link or Figma Dev Mode code here]",bo="Generate alternatives",wo=[{label:"Show a bolder look",question:"Show me bold new redesigns of this, clearly different from what I have now, next to the current one."},{label:"Prototype a new feature",question:`Let me click through every screen and state of a new feature here before it is built: ${ot}`},{label:"Show a better version",question:"Show me improved versions of this next to what I have now, with the reason for each change."},{label:"Compare two new directions",question:"Show me two clearly different directions for this, next to what I have now."},{label:"Show every state",question:"Show me every state and variant of this, at real size."},{label:"Compare one stronger version",question:"Suggest one stronger version of this and let me compare it with the current one, before and after."},{label:"Show a simpler version",question:"Show me simpler, cleaner versions of this with less on screen, next to what I have now."},{label:"Show phone, tablet and desktop",question:"Show me how this looks on a phone, a tablet and a desktop, side by side."},{label:"Compare light and dark",question:"Show me this in light and dark, side by side."},{label:"Show empty, loading and error",question:"Show me this when it is empty, loading, and when something goes wrong."},{label:"Show long and short text",question:"Show me how this holds up with very long text, very short text, and missing content."},{label:"Walk through a flow",question:"Let me click through this flow step by step, with every state along the way."},{label:"Show tidier spacing",question:"Show me this with tidier spacing and alignment, next to the current one."},{label:"Show it easier to read",question:"Show me easier-to-read versions of this next to the current one: clearer headings, calmer text."},{label:"Show clearer wording",question:"Show me this with clearer wording, in place, next to the current wording."},{label:"Show narrow and wide",question:"Show me this in a narrow space and a wide space, side by side."},{label:"Show different layouts",question:"Show me a few different ways to arrange what is here, next to the current one."},{label:"Show a premium version",question:"Show me more polished versions of this that keep the brand, next to what I have now."}],nt=[{label:bo,hint:"A few fresh looks to compare with yours",icon:"alternatives",question:"Show me bold new redesigns of this, clearly different from what I have now, next to the current one."},{label:"Polish the look",hint:"Tidier spacing, type and colour",icon:"polish",question:"Polish the look of this without changing its layout: spacing, alignment, type and colour. Show it next to what I have now."},{label:"Match a Figma design",hint:"Paste a link, see it rebuilt to match",icon:"figma",question:`Show me this rebuilt to match this Figma design, next to what I have now: ${xo}`},{label:"Match a screenshot",hint:"Attach a picture, see it rebuilt",icon:"picture",question:"Show me this rebuilt to match the screenshot I attached, next to what I have now."},{label:"Show all states",hint:"Hover, empty, error and more",icon:"states",question:"Show me every state and variant of this, at real size."},{label:"Prototype a new feature",hint:"Click through a prototype before it's built",icon:"feature",question:`Let me click through every screen and state of a new feature here before it is built: ${ot}`}],vo=new Set(["Show a bolder look","Show every state","Prototype a new feature"]);[...nt,...wo.filter(e=>!vo.has(e.label))];function yo(e){const o=r=>r.replace(fo,go).replace(/\bcomponent\b/g,"page").replace(/\b(this|your) app\b/g,"$1 site");return e.map(r=>({...r,question:o(r.question),...r.hint===void 0?{}:{hint:o(r.hint)}}))}function ko(e,o){return e}function Co(e,o="components",r){const a=_o;return o==="html"?yo(a):ko(a)}const _o=nt,Mo=new Set(["Match a Figma design","Match a screenshot"]),Eo=Co().filter(e=>!Mo.has(e.label)).filter(e=>e.icon!=="feature");var Ao={classes:{dropdownTrigger:"inline-flex h-6 shrink-0 cursor-pointer items-center gap-1 rounded-md border-0 bg-transparent px-1.5 text-[11px] text-sub transition-colors hover:bg-light-bg hover:text-main focus-visible:outline-2 focus-visible:outline-accent aria-expanded:bg-light-bg aria-expanded:text-main",zoomBox:"relative shrink-0",zoomTrigger:"zoom-indicator inline-flex h-6 shrink-0 cursor-pointer items-center gap-1 rounded-md border-0 bg-transparent px-1.5 text-[11px] text-sub transition-colors hover:bg-light-bg hover:text-main focus-visible:outline-2 focus-visible:outline-accent aria-expanded:bg-light-bg aria-expanded:text-main min-w-[52px] justify-between tabular-nums [&_svg]:size-3",zoomMenu:"absolute top-[calc(100%+6px)] z-20 flex flex-col gap-0.5 rounded-md border border-light-border bg-pop-bg p-1.5 shadow-[0_12px_32px_rgb(0_0_0_/_32%)] right-0 w-[220px]",zoomMenuAction:"zoom-menu-action flex min-h-7 cursor-pointer items-center gap-2 rounded-sm border-0 bg-transparent px-2 text-left text-main transition-colors hover:bg-light-bg focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent justify-between",zoomMenuShortcut:"shrink-0 font-sans text-[10px] text-(--lighter-sub)",zoomMenuRule:"my-1 h-px bg-light-border",zoomPresets:"grid grid-cols-3 gap-1.5",zoomPresetCurrent:"flex h-8 cursor-pointer items-center justify-center rounded-md border border-light-border px-2 tabular-nums transition-colors focus-visible:outline-2 focus-visible:outline-accent bg-accent-6 text-accent hover:bg-sub-20",zoomPresetOther:"flex h-8 cursor-pointer items-center justify-center rounded-md border border-light-border px-2 tabular-nums transition-colors focus-visible:outline-2 focus-visible:outline-accent bg-light-bg text-main hover:bg-sub-20",zoomStepper:"mt-1 flex items-center gap-1.5",zoomField:"flex h-[30px] min-w-0 flex-1 items-center justify-center rounded-sm border border-light-border bg-lighter-bg px-2 text-main tabular-nums focus-within:border-accent",zoomFieldLabel:"flex h-full w-full min-w-0 cursor-text items-center justify-center",zoomFieldSizer:"relative min-w-0 overflow-hidden",zoomFieldMirror:"invisible block whitespace-pre",zoomFieldInput:"absolute inset-0 w-full border-0 bg-transparent p-0 text-main outline-none",zoomFieldUnit:"ml-0.5 shrink-0 text-sub",zoomStep:"flex size-[30px] shrink-0 items-center justify-center rounded-sm border-0 bg-light-bg p-0 text-sub focus-visible:outline-2 focus-visible:outline-accent cursor-pointer hover:text-main",reviewViewSwitch:"grid h-8 auto-cols-fr grid-flow-col items-center gap-0.5 rounded-lg bg-light-bg p-0.5",reviewViewButtonOn:"inline-flex h-7 w-full items-center justify-center gap-1.5 rounded-md border-0 px-3 text-[12px] font-medium focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent @max-[1100px]/titlebar:px-2 [&_svg]:size-3.5 [&_svg]:shrink-0 cursor-default bg-background text-main shadow-[0_1px_2px_var(--board-frame-shadow)]",reviewViewButtonOff:"inline-flex h-7 w-full items-center justify-center gap-1.5 rounded-md border-0 px-3 text-[12px] font-medium focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent @max-[1100px]/titlebar:px-2 [&_svg]:size-3.5 [&_svg]:shrink-0 cursor-pointer bg-transparent text-sub hover:text-main",reviewCloseButton:"inline-flex size-7 cursor-pointer items-center justify-center rounded-md border border-transparent text-sub hover:bg-light-bg hover:text-main focus-visible:outline-2 focus-visible:outline-accent",reviewSendButtonDisabled:"inline-flex h-8 items-center gap-1.5 rounded-lg border px-3 text-xs font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent cursor-default border-light-border text-sub opacity-60",reviewSendButtonFilled:"inline-flex h-8 items-center gap-1.5 rounded-lg border px-3 text-xs font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent cursor-pointer border-accent bg-accent text-white hover:brightness-[.96]",reviewSendButtonOutlined:"inline-flex h-8 items-center gap-1.5 rounded-lg border px-3 text-xs font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent cursor-pointer border-accent bg-transparent text-accent hover:bg-accent-6",compareModeGroup:"flex shrink-0 items-center rounded-md bg-light-bg",compareModeButtonOn:"inline-flex size-6 cursor-pointer items-center justify-center rounded-md focus-visible:outline-2 focus-visible:outline-accent bg-sub-10 text-accent",compareModeButtonOff:"inline-flex size-6 cursor-pointer items-center justify-center rounded-md focus-visible:outline-2 focus-visible:outline-accent text-sub hover:text-main",compareSwitchButton:"flex shrink-0 cursor-pointer items-center gap-1.5 border-0 border-l border-lighter-border bg-transparent pl-2.5 focus-visible:outline-2 focus-visible:outline-accent",compareSwitchTrackOn:"inline-flex h-3.5 w-[22px] shrink-0 items-center rounded-full px-0.5 transition-colors bg-accent",compareSwitchTrackOff:"inline-flex h-3.5 w-[22px] shrink-0 items-center rounded-full px-0.5 transition-colors bg-sub-20",compareSwitchKnobOn:"size-2.5 rounded-full bg-white transition-transform translate-x-2",compareSwitchKnobOff:"size-2.5 rounded-full bg-white transition-transform",compareSwitchLabel:"text-[11px] whitespace-nowrap text-sub",compareWidthGroup:"flex shrink-0 items-center rounded-md bg-light-bg",compareWidthButton:"inline-flex size-6 cursor-pointer items-center justify-center rounded-md border-0 bg-transparent p-0 text-sub transition-colors hover:text-main focus-visible:outline-2 focus-visible:outline-accent aria-disabled:cursor-default aria-disabled:opacity-40 aria-pressed:bg-sub-10 aria-pressed:text-accent [&_svg]:size-3.5 [&_svg]:fill-none [&_svg]:stroke-current [&_svg]:[stroke-width:1.2]",inviteFormBackdrop:"absolute inset-0 z-[1100] flex items-center justify-center bg-[color:var(--surface-backdrop)]",inviteFormCard:"flex max-h-[calc(100vh-4rem)] w-[420px] max-w-[calc(100vw-2rem)] flex-col gap-6 overflow-y-auto rounded-[10px] border border-sub-20 bg-background p-4 shadow-[0_8px_24px_rgb(0_0_0/0.24)]",inviteFormHeading:"m-0 text-sm font-semibold tracking-[-0.01em] text-main",inviteFormLabel:"flex flex-col gap-2 text-xs font-normal text-sub",inviteFormReviewerLabel:"relative flex flex-col gap-2 text-xs font-normal text-sub",inviteFormFieldWrap:"relative",inviteFormChips:"flex min-h-8 flex-wrap items-center gap-[5px] rounded-md border bg-dark-bg px-2.5 py-1.5 border-lighter-border focus-within:border-accent",inviteFormChipsInvalid:"flex min-h-8 flex-wrap items-center gap-[5px] rounded-md border bg-dark-bg px-2.5 py-1.5 border-danger",inviteFormReviewerInput:"min-w-24 flex-1 border-0 bg-transparent p-0.5 font-[inherit] text-xs text-main outline-none placeholder:text-light-text",inviteFormOptional:"text-[11px] text-light-text",inviteFormSummary:"min-h-[168px] resize-y rounded-md border border-lighter-border bg-dark-bg p-2.5 font-[inherit] text-xs leading-[1.4] text-main outline-none placeholder:text-light-text focus:border-accent",inviteFormNotice:"m-0 rounded-lg border border-light-border bg-lighter-bg px-3 py-2.5 text-[11px] leading-normal text-sub",inviteFormError:"m-0 text-[11px] leading-normal text-danger",inviteFormFooter:"flex items-center justify-end gap-2",inviteFormSecondaryButton:"inline-flex h-8 cursor-pointer items-center rounded-md border border-lighter-border bg-transparent px-4 text-xs font-semibold text-main hover:bg-light-bg focus-visible:outline-2 focus-visible:outline-accent",inviteFormPrimaryButton:"inline-flex h-8 items-center rounded-md border-0 bg-accent px-[18px] text-xs font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent cursor-pointer hover:brightness-[.96]",inviteFormPrimaryButtonDisabled:"inline-flex h-8 items-center rounded-md border-0 bg-accent px-[18px] text-xs font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent cursor-default opacity-50",inviteChip:"inline-flex max-w-full items-center gap-1 rounded bg-light-bg px-[5px] py-[3px]",inviteChipName:"min-w-0 truncate text-xs text-main",inviteChipRemove:"inline-flex size-4 shrink-0 cursor-pointer items-center justify-center rounded-full border-0 bg-transparent text-sub hover:bg-light-bg hover:text-main focus-visible:outline-2 focus-visible:outline-accent [&_svg]:size-2.5 [&_svg]:fill-none [&_svg]:stroke-current [&_svg]:[stroke-width:1.8]",inviteAvatarInitialsSmall:"size-[18px] inline-flex shrink-0 items-center justify-center rounded-full bg-accent-6 text-[9px] font-semibold text-accent",toolGroup:"toolbar-group inline-flex items-center gap-1",toolButtonOn:"toolbar-button toolbar-icon-button flex size-[22px] min-w-[22px] cursor-pointer items-center justify-center rounded-sm border-0 bg-transparent p-0 is-active !bg-light-bg !text-accent",toolButtonOff:"toolbar-button toolbar-icon-button flex size-[22px] min-w-[22px] cursor-pointer items-center justify-center rounded-sm border-0 bg-transparent p-0 text-sub",toolIcon:"toolbar-icon block size-[22px] bg-current [mask-position:center] [mask-repeat:no-repeat] [mask-size:contain]",toolbarRule:"h-[22px] w-px shrink-0 bg-light-border",toolbarSubjectName:"min-w-0 overflow-hidden text-[13px] font-semibold text-ellipsis whitespace-nowrap text-main",deviceMenuBox:"relative shrink-0",deviceMenuTrigger:"inline-flex h-6 shrink-0 cursor-pointer items-center gap-1 rounded-md border-0 bg-transparent px-1.5 text-[11px] text-sub transition-colors hover:bg-light-bg hover:text-main focus-visible:outline-2 focus-visible:outline-accent aria-expanded:bg-light-bg aria-expanded:text-main [&_svg]:fill-none [&_svg]:stroke-current [&_svg:first-child]:size-3.5 [&_svg:first-child]:[stroke-width:1.2] [&_svg:last-child]:size-3",deviceMenu:"absolute top-[calc(100%+6px)] z-20 flex flex-col gap-0.5 rounded-md border border-light-border bg-pop-bg p-1.5 shadow-[0_12px_32px_rgb(0_0_0_/_32%)] left-1/2 w-max -translate-x-1/2",deviceMenuRow:"flex min-h-7 cursor-pointer items-center gap-2 rounded-sm border-0 bg-transparent px-2 text-left text-main transition-colors hover:bg-light-bg focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent [&_svg]:size-3.5 [&_svg]:fill-none [&_svg]:stroke-current [&_svg]:[stroke-width:1.2]",deviceMenuRowSelected:"flex min-h-7 cursor-pointer items-center gap-2 rounded-sm border-0 bg-transparent px-2 text-left text-main transition-colors hover:bg-light-bg focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent [&_svg]:size-3.5 [&_svg]:fill-none [&_svg]:stroke-current [&_svg]:[stroke-width:1.2] text-accent",deviceMenuRowLabel:"whitespace-nowrap",previewNavGroup:"inline-flex h-full items-center justify-self-end gap-0.5",previewNavButton:"inline-flex size-[30px] shrink-0 items-center justify-center rounded-md border-0 bg-transparent cursor-pointer [&_svg]:size-4 [&_svg]:fill-none [&_svg]:stroke-current [&_svg]:[stroke-width:1.2] text-sub hover:bg-light-bg hover:text-main",previewNavButtonDisabled:"inline-flex size-[30px] shrink-0 items-center justify-center rounded-md border-0 bg-transparent cursor-pointer [&_svg]:size-4 [&_svg]:fill-none [&_svg]:stroke-current [&_svg]:[stroke-width:1.2] cursor-default text-light-text opacity-50",previewPageIcon:"flex size-3.5 shrink-0 items-center justify-center text-accent [&_svg]:size-3.5",screenPickerBox:"relative h-full min-w-0",screenPickerTrigger:"flex h-full w-full min-w-0 items-center gap-2 rounded-lg border border-lighter-border bg-transparent pr-2 pl-2.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-accent [&_svg]:shrink-0 cursor-pointer hover:bg-light-bg aria-expanded:border-accent aria-expanded:shadow-[0_0_0_1px_var(--accent)]",screenPickerTitle:"min-w-0 flex-1 truncate text-[12px] font-medium text-main",screenPickerMenu:"absolute top-[calc(100%+6px)] right-0 left-0 z-30 flex max-h-[380px] flex-col overflow-hidden rounded-md border border-light-border bg-pop-bg shadow-[0_12px_32px_rgb(0_0_0_/_32%)]",screenPickerSearch:"flex h-9 shrink-0 items-center gap-2 border-b border-light-border px-2.5 [&_svg]:size-3.5 [&_svg]:shrink-0 [&_svg]:text-sub",screenPickerSearchInput:"h-full min-w-0 flex-1 border-0 bg-transparent text-[12px] text-main outline-none placeholder:text-sub",screenPickerList:"flex min-h-0 flex-col gap-0.5 overflow-auto p-1.5",screenPickerEmpty:"m-0 px-2 py-2 text-[12px] text-sub",screenPickerSection:"px-2 pt-1.5 pb-1 text-[10px] font-semibold tracking-wide text-light-text uppercase select-none",screenPickerRow:"flex min-h-8 w-full items-center gap-2 rounded-sm border-0 bg-transparent px-2 text-left text-[12px] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent [&_svg]:shrink-0 cursor-pointer text-main hover:bg-light-bg",screenPickerRowHighlighted:"flex min-h-8 w-full items-center gap-2 rounded-sm border-0 bg-transparent px-2 text-left text-[12px] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent [&_svg]:shrink-0 cursor-pointer text-main bg-light-bg",screenPickerRowTitle:"min-w-0 flex-1 truncate",annotationPin:"absolute inline-flex size-6.5 -translate-y-full items-center justify-center overflow-hidden rounded-full rounded-bl-none border-2 shadow-[0_2px_8px_var(--board-frame-shadow)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent border-white bg-accent pointer-events-auto cursor-pointer",annotationPinActive:"absolute inline-flex size-6.5 -translate-y-full items-center justify-center overflow-hidden rounded-full rounded-bl-none border-2 shadow-[0_2px_8px_var(--board-frame-shadow)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent border-white bg-accent ring-2 ring-accent ring-offset-1 pointer-events-auto cursor-pointer",annotationPinNumber:"text-[10px] font-semibold tabular-nums text-white",annotationComposerTitle:"text-[10px] font-bold tracking-[0.4px] text-light-text uppercase",annotationComposerInput:"w-full resize-none rounded-xl border border-light-border bg-transparent px-3 py-2.5 font-[inherit] text-[13px] text-main outline-none placeholder:text-light-text focus:border-accent",annotationComposerSave:"inline-flex h-8 items-center gap-1.5 rounded-md border-0 bg-accent px-3 text-[13px] font-medium text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent [&_svg]:size-3.5 cursor-pointer hover:brightness-[.96]",annotationComposerSaveDisabled:"inline-flex h-8 items-center gap-1.5 rounded-md border-0 bg-accent px-3 text-[13px] font-medium text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent [&_svg]:size-3.5 cursor-default opacity-50",annotationComposerClose:"-mr-0.5 inline-flex size-5 cursor-pointer items-center justify-center rounded-[5px] border-0 bg-transparent text-light-text hover:bg-sub-10 hover:text-main focus-visible:outline-2 focus-visible:outline-accent [&_svg]:size-2.5",annotationPopoverClose:"-my-1 -mr-1.5 inline-flex size-6 cursor-pointer items-center justify-center rounded-md border-0 bg-transparent text-sub hover:bg-light-bg hover:text-main focus-visible:outline-2 focus-visible:outline-accent",annotationText:"wrap-break-word whitespace-pre-wrap text-[13px] leading-[1.5] text-main",annotationActionAccent:"inline-flex h-6.5 items-center gap-1 rounded-md border-0 bg-transparent px-2 text-[11px] font-semibold whitespace-nowrap focus-visible:outline-2 focus-visible:outline-accent [&_svg]:w-3.5 cursor-pointer text-accent hover:bg-accent-6",annotationActionQuiet:"inline-flex h-6.5 items-center gap-1 rounded-md border-0 bg-transparent px-2 text-[11px] font-semibold whitespace-nowrap focus-visible:outline-2 focus-visible:outline-accent [&_svg]:w-3.5 cursor-pointer text-sub hover:bg-light-bg hover:text-main",annotationActionDisabled:"inline-flex h-6.5 items-center gap-1 rounded-md border-0 bg-transparent px-2 text-[11px] font-semibold whitespace-nowrap focus-visible:outline-2 focus-visible:outline-accent [&_svg]:w-3.5 cursor-default text-light-text"},icons:{chevronDown:'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class=""><path d="m4 6 4 4 4-4"></path></svg>',reviewClose:'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" aria-hidden="true" class="size-4 fill-none stroke-current [stroke-width:1.5]"><path d="m4.5 4.5 7 7m0-7-7 7" stroke-linecap="round"></path></svg>',reviewSend:'<svg viewBox="0 0 16 16" fill="none" aria-hidden="true" class="size-4 shrink-0"><path d="M3.99719 5.27344H9.20116" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"></path><path d="M3.99719 7.38477H6.14609" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"></path><path d="M7.46576 11.2261H3.78381C2.67924 11.2261 1.78381 10.3306 1.78381 9.22606V4.82129C1.78381 3.71672 2.67924 2.82129 3.78381 2.82129H12.2162C13.3208 2.82129 14.2162 3.71672 14.2162 4.82129V9.22606C14.2162 10.3306 13.3208 11.2261 12.2162 11.2261H12.0936" stroke="currentColor" stroke-linecap="round"></path><ellipse cx="9.77616" cy="9.82022" rx="2.57022" ry="2.57022" stroke="currentColor" stroke-linejoin="round"></ellipse><path d="M11.5052 11.9717L12.7475 13.1786" stroke="currentColor" stroke-linecap="round"></path><circle cx="12.2895" cy="4.80928" r="0.668658" fill="currentColor"></circle></svg>',"compareMode:side":'<svg viewBox="0 0 12.2333 13.0731" aria-hidden="true" class="w-3" fill="none" stroke="currentColor" stroke-linejoin="round"><rect x="0.5" y="1.98019" width="11.2333" height="8.698" rx="1"></rect><path d="M6.11668 12.5731L6.11668 0.5" stroke-linecap="round"></path></svg>',"compareMode:slider":'<svg viewBox="0 0 12.2333 9.698" aria-hidden="true" class="w-3" fill="none" stroke="currentColor" stroke-linejoin="round"><rect x="0.5" y="0.5" width="11.2333" height="8.698" rx="1"></rect><path d="M6.11668 9.198L6.11668 0.500001" stroke-linecap="round"></path><path d="M4.31269 3.67659L3.14028 4.849L4.31269 6.02141" stroke-linecap="round"></path><path d="M7.92089 3.67659L9.0933 4.849L7.92089 6.02141" stroke-linecap="round"></path></svg>',"compareMode:before":'<svg viewBox="0 0 12.2333 9.698" aria-hidden="true" class="w-3" fill="none"><rect x="0.5" y="0.5" width="11.2333" height="8.698" rx="1" stroke="currentColor" stroke-linejoin="round"></rect><path d="M4.13918 7.47275V2.0156H6.11674C6.83128 2.0156 7.36089 2.13888 7.70558 2.38544C8.05279 2.62949 8.22639 2.98299 8.22639 3.44593C8.22639 3.71766 8.1572 3.95416 8.01882 4.15544C7.88044 4.3542 7.63388 4.5278 7.27912 4.67624C7.50808 4.73411 7.693 4.81211 7.8339 4.91023C7.97479 5.00835 8.08298 5.1178 8.15846 5.23857C8.23394 5.35682 8.28551 5.48136 8.31319 5.61219C8.34087 5.7405 8.3547 5.86756 8.3547 5.99336C8.3547 6.49655 8.18362 6.86892 7.84144 7.11045C7.49927 7.35199 6.95456 7.47275 6.20732 7.47275H4.13918ZM5.23741 6.61984H6.22996C6.56207 6.61984 6.81241 6.55316 6.98098 6.41982C7.15207 6.28647 7.23761 6.10784 7.23761 5.88391C7.23761 5.72289 7.1961 5.58829 7.11307 5.4801C7.03004 5.3694 6.91682 5.28637 6.77341 5.23102C6.63252 5.17567 6.47149 5.14799 6.29034 5.14799H5.23741V6.61984ZM5.23741 4.27243H6.29034C6.40356 4.27243 6.51175 4.25985 6.6149 4.23469C6.72058 4.20701 6.81367 4.1655 6.89418 4.11015C6.97721 4.0548 7.04262 3.98435 7.09042 3.89881C7.13823 3.81075 7.16213 3.70759 7.16213 3.58934C7.16213 3.35284 7.07281 3.1742 6.89418 3.05344C6.71806 2.93015 6.49162 2.86851 6.21486 2.86851H5.23741V4.27243Z" fill="currentColor"></path></svg>',"compareMode:after":'<svg viewBox="0 0 12.2333 9.698" aria-hidden="true" class="w-3" fill="none"><rect x="0.5" y="0.5" width="11.2333" height="8.698" rx="1" stroke="currentColor" stroke-linejoin="round"></rect><path d="M3.43586 7.51416L5.41661 1.97419H6.60046L8.58121 7.51416H7.46632L7.01423 6.2307H5.01816L4.55841 7.51416H3.43586ZM5.27102 5.25373H6.74222L6.01045 3.05077L5.27102 5.25373Z" fill="currentColor"></path></svg>',"compareMode:overlay":'<svg viewBox="0 0 11.9947 10.9683" aria-hidden="true" class="w-3" fill="none" stroke="currentColor" stroke-linejoin="round"><rect x="0.5" y="0.5" width="8.05375" height="7.59261" rx="1"></rect><rect x="3.44091" y="2.8757" width="8.05375" height="7.59261" rx="1"></rect><path d="M4.85173 2.78099L8.55375 6.27575"></path><path d="M3.33324 4.64962L6.99466 8.1937"></path></svg>',inviteChipRemove:'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" aria-hidden="true" class=""><path d="m4.5 4.5 7 7m0-7-7 7" stroke-linecap="round"></path></svg>',"device:desktop":'<svg viewBox="0 0 16 16" aria-hidden="true" class=""><rect x="2" y="3" width="12" height="8" rx="1" stroke-linejoin="round"></rect><path d="M6 13.5h4M8 11v2.5" stroke-linecap="round"></path></svg>',"device:tablet":'<svg viewBox="0 0 16 16" aria-hidden="true" class=""><rect x="3" y="2.5" width="10" height="11" rx="1.2" stroke-linejoin="round"></rect><path d="M7 11.5h2" stroke-linecap="round"></path></svg>',"device:mobile":'<svg viewBox="0 0 16 16" aria-hidden="true" class=""><rect x="4.5" y="2" width="7" height="12" rx="1.2" stroke-linejoin="round"></rect><path d="M7.2 11.8h1.6" stroke-linecap="round"></path></svg>',previewBack:'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true" class=""><path d="M12.5 8h-9M7 3.5 2.8 8 7 12.5" stroke-linecap="round" stroke-linejoin="round"></path></svg>',previewRestart:'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true" class=""><path d="M13 8a5 5 0 1 1-1.47-3.54M13 2.8v2.4h-2.4" stroke-linecap="round" stroke-linejoin="round"></path></svg>',previewPage:'<svg viewBox="0 0 14 15" fill="none" aria-hidden="true"><path d="M10.7 6.719V3.348a.5.5 0 0 0-.153-.36L8.111.64A.5.5 0 0 0 7.761.5L.997.54A.5.5 0 0 0 .5 1.04V12.28a.5.5 0 0 0 .5.5h4.39" stroke="currentColor" stroke-linecap="round"></path><path d="m7.702 11.565 2.398-2.398m-3.297.9-.9.899a1.696 1.696 0 1 0 2.399 2.398l.899-.9m-.6-4.196.9-.9a1.696 1.696 0 1 1 2.397 2.399l-.899.899" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"></path></svg>',screenPickerScreen:'<svg viewBox="0 0 16 16" aria-hidden="true" class="size-3.5 fill-none stroke-current text-sub [stroke-width:1.2]"><rect x="4.5" y="2" width="7" height="12" rx="1.2" stroke-linejoin="round"></rect><path d="M7.2 11.8h1.6" stroke-linecap="round"></path></svg>',screenPickerChevron:'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="size-3 text-sub"><path d="m4 6 4 4 4-4"></path></svg>',screenPickerCheck:'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="size-3.5 text-accent"><path d="m5 12.5 4.4 4.4L19 7.3"></path></svg>',screenPickerSearch:'<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" class=""><circle cx="7.32863" cy="7.60091" r="4.14193" stroke="currentColor" stroke-linejoin="round"></circle><path d="M10.4736 10.2656L12.8133 12.5388" stroke="currentColor" stroke-linecap="round"></path></svg>',annotationSave:'<svg viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="fill-none stroke-current [stroke-width:1.6]"><path d="M7 12V2M3 6l4-4 4 4"></path></svg>',annotationComposerClose:'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" aria-hidden="true" class="fill-none stroke-current [stroke-width:2]"><path d="m4.5 4.5 7 7m0-7-7 7" stroke-linecap="round"></path></svg>',annotationPopoverClose:'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" aria-hidden="true" class="size-3.5 fill-none stroke-current [stroke-width:1.8]"><path d="m4.5 4.5 7 7m0-7-7 7" stroke-linecap="round"></path></svg>',annotationFix:'<svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6.4 2.2l1.05 2.75L10.2 6 7.45 7.05 6.4 9.8 5.35 7.05 2.6 6l2.75-1.05z"></path><path d="M11.6 8.6l.6 1.5 1.5.6-1.5.6-.6 1.5-.6-1.5-1.5-.6 1.5-.6z"></path></svg>',"compareWidth:desktop":'<svg viewBox="0 0 16 16" aria-hidden="true" class=""><rect x="2" y="3" width="12" height="8" rx="1" stroke-linejoin="round"></rect><path d="M6 13.5h4M8 11v2.5" stroke-linecap="round"></path></svg>',"compareWidth:tablet":'<svg viewBox="0 0 16 16" aria-hidden="true" class=""><rect x="3" y="2.5" width="10" height="11" rx="1.2" stroke-linejoin="round"></rect><path d="M7 11.5h2" stroke-linecap="round"></path></svg>',"compareWidth:mobile":'<svg viewBox="0 0 16 16" aria-hidden="true" class=""><rect x="4.5" y="2" width="7" height="12" rx="1.2" stroke-linejoin="round"></rect><path d="M7.2 11.8h1.6" stroke-linecap="round"></path></svg>',"reviewView:board":'<span class="inline-flex [&amp;_svg]:!size-[18px]"><svg viewBox="-2 -2 28 28" fill="none" aria-hidden="true"><rect x="4" y="4" width="6.5" height="6.5" rx="0.75" class="transition-colors duration-150 ease-out" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linejoin="round"></rect><rect x="4" y="13.5" width="6.5" height="6.5" rx="0.75" class="transition-colors duration-150 ease-out" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linejoin="round"></rect><rect x="13.5" y="4" width="6.5" height="6.5" rx="0.75" class="transition-colors duration-150 ease-out" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linejoin="round"></rect><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="0.75" class="transition-colors duration-150 ease-out" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linejoin="round"></rect></svg></span>',"reviewView:compare":'<svg viewBox="0 0 12.2333 13.0731" aria-hidden="true" class="" fill="none" stroke="currentColor" stroke-linejoin="round"><rect x="0.5" y="1.98019" width="11.2333" height="8.698" rx="1"></rect><path d="M6.11668 12.5731L6.11668 0.5" stroke-linecap="round"></path></svg>',"reviewView:try":'<svg viewBox="0 0 16 16" aria-hidden="true" class=""><path d="M6 4.2v7.6L12.4 8 6 4.2Z" fill="currentColor" stroke="currentColor" stroke-linejoin="round"></path></svg>',zoomOut:`<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
<circle cx="9.43885" cy="9.57965" r="4.37165" stroke="currentColor" stroke-linejoin="round"/>
<path d="M7.63544 9.57965H11.2422" stroke="currentColor" stroke-linecap="round"/>
<path d="M12.7582 12.3927L15.2276 14.792" stroke="currentColor" stroke-linecap="round"/>
</svg>`,zoomIn:`<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
<circle cx="9.43891" cy="9.57965" r="4.37165" stroke="currentColor" stroke-linejoin="round"/>
<path d="M7.6355 9.57965H11.2423" stroke="currentColor" stroke-linecap="round"/>
<path d="M9.44421 7.78152L9.44421 11.3883" stroke="currentColor" stroke-linecap="round"/>
<path d="M12.7583 12.3927L15.2278 14.792" stroke="currentColor" stroke-linecap="round"/>
</svg>`,toolMove:`<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M5.18562 6.13752L7.95739 14.9676C8.09149 15.3947 8.67634 15.4439 8.87982 15.045L10.7791 11.3224C10.827 11.2285 10.9034 11.1521 10.9973 11.1042L14.7199 9.20492C15.1188 9.00144 15.0696 8.41659 14.6425 8.28249L5.81242 5.51072C5.427 5.38974 5.06464 5.7521 5.18562 6.13752Z" stroke="#00B08C"/>
</svg>`,toolHand:`<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M13.4993 9.42185V6.53117C13.4993 6.22451 13.3775 5.93041 13.1607 5.71356C12.9438 5.49672 12.6497 5.3749 12.3431 5.3749C12.0364 5.3749 11.7423 5.49672 11.5255 5.71356C11.3086 5.93041 11.1868 6.22451 11.1868 6.53117M11.1868 8.84372V5.3749C11.1868 5.06824 11.065 4.77414 10.8481 4.55729C10.6313 4.34045 10.3372 4.21863 10.0305 4.21863C9.72386 4.21863 9.42976 4.34045 9.21292 4.55729C8.99607 4.77414 8.87425 5.06824 8.87425 5.3749V6.53117M8.87425 6.53117V9.13279M8.87425 6.53117C8.87425 6.22451 8.75243 5.93041 8.53559 5.71356C8.31874 5.49672 8.02464 5.3749 7.71798 5.3749C7.41132 5.3749 7.11721 5.49672 6.90037 5.71356C6.68353 5.93041 6.56171 6.22451 6.56171 6.53117V11.1563" stroke="currentColor" stroke-linecap="round"/>
<path d="M13.4994 7.68746C13.4994 7.3808 13.6212 7.0867 13.8381 6.86985C14.0549 6.65301 14.349 6.53119 14.6557 6.53119C14.9623 6.53119 15.2564 6.65301 15.4733 6.86985C15.6901 7.0867 15.8119 7.3808 15.8119 7.68746V11.1563C15.8119 12.3829 15.3246 13.5593 14.4573 14.4267C13.5899 15.2941 12.4135 15.7814 11.1868 15.7814H10.0306C8.41179 15.7814 7.42896 15.2842 6.56753 14.4285L4.48624 12.3472C4.28733 12.1269 4.18075 11.8386 4.18857 11.5419C4.1964 11.2451 4.31803 10.9628 4.52828 10.7533C4.73854 10.5438 5.02131 10.4232 5.31805 10.4164C5.61479 10.4096 5.90277 10.5172 6.12237 10.7169L6.71028 11.5419" stroke="currentColor" stroke-linecap="round"/>
</svg>`}},rt={design:'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class=""><path d="M6.5 2.5h-3a1 1 0 0 0-1 1v3M2.5 9.5v3a1 1 0 0 0 1 1h3M9.5 2.5h3a1 1 0 0 1 1 1v3"></path><path d="m8.25 8.25 5.25 2-2.25.75-.75 2.25z" fill="currentColor"></path></svg>',"component-view":'<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="7.934" y="8.034" width="8.139" height="8.139" rx="0.5" class="transition-colors duration-150 ease-out" fill="none" stroke="currentColor" stroke-width="1.25"></rect><path d="M5.359 8.234V5.392h2.808" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"></path><path d="M5.359 15.766v2.842h2.808" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"></path><path d="M18.645 8.234V5.392h-2.808" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"></path><path d="M18.645 15.766v2.842h-2.808" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"></path></svg>',explore:'<svg class="" viewBox="0 0 26 26" fill="none" aria-hidden="true" xmlns="http://www.w3.org/2000/svg"><mask id="_R_0_" style="mask-type:luminance" maskUnits="userSpaceOnUse" x="1" y="0" width="24" height="26"><path d="M13.0001 3.05176e-05L22.7474 5.62762C23.6825 6.16747 24.2585 7.16516 24.2585 8.24487V17.7552C24.2585 18.8349 23.6825 19.8326 22.7474 20.3725L13.0001 26.0001L3.25286 20.3725C2.31781 19.8326 1.74179 18.8349 1.74179 17.7552V8.24487C1.74179 7.16517 2.31781 6.16747 3.25286 5.62762L13.0001 3.05176e-05Z" fill="white"></path><path d="M17.9572 11.1522C17.9572 8.90566 16.136 7.0845 13.8895 7.0845H13.4228C13.348 7.0845 13.2873 7.14521 13.2873 7.22009V9.95041C13.2873 11.4419 14.4964 12.651 15.9879 12.651H17.8216C17.8965 12.651 17.9572 12.5903 17.9572 12.5154V11.1522Z" fill="black"></path><path d="M12.5938 0.198666C12.5938 0.0952055 12.4826 0.029864 12.3922 0.0802237L7.99345 2.53128C7.95048 2.55522 7.92385 2.60054 7.92385 2.64972L7.92386 12.5155C7.92386 12.5904 7.98456 12.6511 8.05944 12.6511H9.89314C11.3847 12.6511 12.5938 11.442 12.5938 9.95048V0.198666Z" fill="black"></path><path d="M17.9585 13.5252C17.9581 13.4506 17.8976 13.3904 17.823 13.3904H15.9885C14.497 13.3904 13.2879 14.5995 13.2879 16.091L13.2879 26.1943C13.2879 26.299 13.4015 26.3641 13.4919 26.3113L17.9449 23.7096C17.9867 23.6852 18.0123 23.6403 18.0121 23.5918L17.9585 13.5252Z" fill="black"></path><path d="M12.5938 15.5174C12.5938 14.3427 11.6414 13.3904 10.4667 13.3904H8.05944C7.98456 13.3904 7.92385 13.4511 7.92385 13.5259V18.8527C7.92385 18.9275 7.98456 18.9882 8.05944 18.9882H9.12297C11.0398 18.9882 12.5938 17.4343 12.5938 15.5174Z" fill="black"></path></mask><rect x="0" y="0" width="26" height="26" fill="currentColor" stroke="none" mask="url(#_R_0_)"></rect></svg>',pick:'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class=""><path d="m5 12.5 4.4 4.4L19 7.3"></path></svg>',merge:'<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M4.75054 9.77412C5.00269 9.84083 5.218 10.005 5.34912 10.2304C5.48024 10.4559 5.51643 10.7242 5.44972 10.9764C5.38301 11.2285 5.21887 11.4438 4.99341 11.5749C4.76795 11.7061 4.49963 11.7422 4.24749 11.6755C3.99535 11.6088 3.78003 11.4447 3.64891 11.2192C3.51779 10.9938 3.4816 10.7254 3.54831 10.4733C3.61502 10.2212 3.77916 10.0058 4.00462 9.87472C4.23008 9.7436 4.4984 9.70741 4.75054 9.77412ZM4.75054 9.77412L5.88863 5.36432M11.4609 7.48045C11.713 7.54716 11.9813 7.51097 12.2068 7.37985C12.4323 7.24873 12.5964 7.03341 12.6631 6.78127C12.7298 6.52913 12.6936 6.26081 12.5625 6.03535C12.4314 5.80989 12.2161 5.64575 11.9639 5.57904C11.7118 5.51233 11.4435 5.54852 11.218 5.67964C10.9925 5.81076 10.8284 6.02608 10.7617 6.27822C10.695 6.53036 10.7312 6.79868 10.8623 7.02414C10.9934 7.2496 11.2087 7.41374 11.4609 7.48045Z" stroke="currentColor" stroke-linejoin="round"></path><path d="M5.44972 10.9762L5.92508 11.1019C7.58881 11.5421 10.4674 11.2356 11.2722 8.19331L11.4609 7.48028" stroke="currentColor"></path><circle cx="6.18456" cy="4.43455" r="1.28806" stroke="currentColor"></circle></svg>',compare:'<svg viewBox="0 0 12.2333 13.0731" aria-hidden="true" class="" fill="none" stroke="currentColor" stroke-linejoin="round"><rect x="0.5" y="1.98019" width="11.2333" height="8.698" rx="1"></rect><path d="M6.11668 12.5731L6.11668 0.5" stroke-linecap="round"></path></svg>',alternatives:'<svg viewBox="0 0 12.2333 13.0731" aria-hidden="true" class="" fill="none" stroke="currentColor" stroke-linejoin="round"><rect x="0.5" y="1.98019" width="11.2333" height="8.698" rx="1"></rect><path d="M6.11668 12.5731L6.11668 0.5" stroke-linecap="round"></path></svg>',polish:'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class=""><path d="M6.4 2.2l1.05 2.75L10.2 6 7.45 7.05 6.4 9.8 5.35 7.05 2.6 6l2.75-1.05z"></path><path d="M11.6 8.6l.6 1.5 1.5.6-1.5.6-.6 1.5-.6-1.5-1.5-.6 1.5-.6z"></path></svg>',figma:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" class=""><path d="M15.852 8.981h-4.588V0h4.588c2.476 0 4.49 2.014 4.49 4.49s-2.014 4.491-4.49 4.491zM12.735 7.51h3.117c1.665 0 3.019-1.355 3.019-3.019s-1.355-3.019-3.019-3.019h-3.117V7.51zm0 1.471H8.148c-2.476 0-4.49-2.014-4.49-4.49S5.672 0 8.148 0h4.588v8.981zm-4.587-7.51c-1.665 0-3.019 1.355-3.019 3.019s1.354 3.02 3.019 3.02h3.117V1.471H8.148zm4.587 15.019H8.148c-2.476 0-4.49-2.014-4.49-4.49s2.014-4.49 4.49-4.49h4.588v8.98zM8.148 8.981c-1.665 0-3.019 1.355-3.019 3.019s1.355 3.019 3.019 3.019h3.117V8.981H8.148zM8.172 24c-2.489 0-4.515-2.014-4.515-4.49s2.014-4.49 4.49-4.49h4.588v4.441c0 2.503-2.047 4.539-4.563 4.539zm-.024-7.51a3.023 3.023 0 0 0-3.019 3.019c0 1.665 1.365 3.019 3.044 3.019 1.705 0 3.093-1.376 3.093-3.068v-2.97H8.148zm7.704 0h-.098c-2.476 0-4.49-2.014-4.49-4.49s2.014-4.49 4.49-4.49h.098c2.476 0 4.49 2.014 4.49 4.49s-2.014 4.49-4.49 4.49zm-.097-7.509c-1.665 0-3.019 1.355-3.019 3.019s1.355 3.019 3.019 3.019h.098c1.665 0 3.019-1.355 3.019-3.019s-1.355-3.019-3.019-3.019h-.098z"></path></svg>',picture:'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class=""><rect x="2" y="3" width="12" height="10" rx="1.6"></rect><circle cx="5.6" cy="6.4" r="1.1"></circle><path d="m2.4 11.4 3.3-3 2.4 2.1 2.2-1.9 3.3 3"></path></svg>',states:'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true" class=""><rect x="1.5" y="3" width="3.75" height="10" rx="0.8" stroke="currentColor"></rect><rect x="6.125" y="3" width="3.75" height="10" rx="0.8" stroke="currentColor"></rect><rect x="10.75" y="3" width="3.75" height="10" rx="0.8" stroke="currentColor"></rect></svg>',feature:'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class=""><rect x="2" y="2" width="5" height="5" rx="1"></rect><rect x="9" y="9" width="5" height="5" rx="1"></rect><rect x="2" y="9" width="5" height="5" rx="1"></rect><path d="M11.5 2.5v4M9.5 4.5h4"></path></svg>',flow:'<svg viewBox="0 0 16 16" aria-hidden="true" class=""><path d="M6 4.2v7.6L12.4 8 6 4.2Z" fill="currentColor" stroke="currentColor" stroke-linejoin="round"></path></svg>'};const D=Ao,So=D,Oo=typeof rt>"u"?{}:rt,te={desktop:{width:1280,height:800,label:"Desktop"},tablet:{width:768,height:1024,label:"Tablet"},phone:{width:390,height:844,label:"Mobile"}},To=4e3,Lo=480,it=96,zo=6,Io=40,Po=32,Ro=4*1280+450,he=64,No=1.25,Bo=10,Ho=50,st=4,Do=[.5,1,2],at="http://www.w3.org/2000/svg";function S(e,o){const r=document.createElement(e);return r.className=o,r}function N(e,o){const r=de();return tt[o].chords.some(a=>mo(e,a,r))}function jo(e){return e instanceof HTMLElement&&(e.matches("input, textarea, select")||e.isContentEditable)}function Fo(e){const{host:o}=e;let r={pan:{x:0,y:0},zoom:1},a="move",h=!1,c="desktop";const v={};let m,u=!0,g,l,f=[],d,p;const w=S("div","hexby-idea-world"),k=document.createElementNS(at,"svg");k.setAttribute("class","hexby-idea-grid");const A=S("div","hexby-idea-overlay"),O=S("div","hexby-idea-outline");O.hidden=!0;const C=S("div","hexby-idea-selection-menu");C.hidden=!0;const z=S("div","hexby-idea-sections");let T=[],G="all";A.append(O,C,z),o.append(w,k,A);const P=()=>({width:o.clientWidth,height:o.clientHeight}),W=()=>h?"hand":a,I=t=>f.find(n=>n.screen.id===t),X=!!e.onCompareDirections,y=t=>d?t.screen.id===d||t.screen.variantOf===d:(G==="all"||t.screen.kind!=="component")&&!(X&&t.screen.variantOf),M=()=>f.filter(y),H=t=>!!t.variantOf||f.some(n=>n.screen.variantOf===t.id);function j(t){return{x:t.x-75,y:t.y-75,width:t.width+150,height:t.height+150}}function B(t){const{pan:n,zoom:i}=r;return{x:t.x*i+n.x,y:t.y*i+n.y,width:t.width*i,height:t.height*i}}function Wo(){k.replaceChildren();const t=P();for(const n of M()){const i=B(j(n.rect));if(i.x>t.width||i.y>t.height||i.x+i.width<0||i.y+i.height<0)continue;const s=document.createElementNS(at,"rect");s.setAttribute("x",String(Math.round(i.x)+.5)),s.setAttribute("y",String(Math.round(i.y)+.5)),s.setAttribute("width",String(Math.round(i.width))),s.setAttribute("height",String(Math.round(i.height))),s.setAttribute("stroke-dasharray",`${st} ${st}`),k.append(s)}}function Go(){for(const n of T){const i=n.label,s=B(n.rect);i.style.transform=`translate(${s.x}px, ${s.y-zo}px) translateY(-100%)`,i.style.maxWidth=`${Math.max(0,s.width)}px`,i.style.visibility=s.width<Io?"hidden":""}const t=Lt(r.zoom);for(const n of f){const i=n.screen.id===m,s=y(n)?t??(i?{fontPx:9,offsetPx:2}:void 0):void 0;if(n.label.hidden=!s,n.label.dataset.selected=i?"true":"false",!s)continue;const x=B(n.rect);n.label.style.fontSize=`${s.fontPx}px`,n.label.style.lineHeight=`${Math.round(s.fontPx*ye)}px`,n.label.style.maxWidth=`${Math.max(0,x.width)}px`,n.label.style.transform=`translate(${x.x}px, ${x.y-s.offsetPx}px) translateY(-100%)`}}function Zo(){const t=I(m);if(O.hidden=!t,C.hidden=!t,!t)return;for(const x of xt)x.button.hidden=x.when?!x.when(t.screen):!1;const n=B(t.rect);O.style.transform=`translate(${n.x}px, ${n.y}px)`,O.style.width=`${n.width}px`,O.style.height=`${n.height}px`;const i=n.x+n.width+C.offsetWidth<=P().width,s=i?n.x+n.width:n.x+n.width-C.offsetWidth-8;C.style.transform=`translate(${s}px, ${i?n.y:n.y+8}px)`}function F(){const{pan:t,zoom:n}=r;w.style.transform=`translate3d(${t.x}px, ${t.y}px, 0) scale(${n})`,w.style.setProperty("--hexby-idea-inverse-zoom",String(1/n)),v.control?.paint(),Wo(),Go(),Zo()}function oe(){g!==void 0&&(cancelAnimationFrame(g),g=void 0)}function ne(t){oe(),r=t,u=!1,F()}function lt(t){if(t.length===0)return;const n=Math.min(...t.map(b=>b.x)),i=Math.min(...t.map(b=>b.y)),s=Math.max(...t.map(b=>b.x+b.width)),x=Math.max(...t.map(b=>b.y+b.height));return{x:n,y:i,width:s-n,height:x-i}}const ct=t=>t.map(n=>n.rect),Vo=()=>T.length>0?T.map(t=>t.rect):ct(M());function ue(t){const n=lt(t),i=P();!n||i.width===0||i.height===0||(oe(),r=io({rect:n,viewport:i,padding:he,minZoom:se,maxZoom:ke}),F())}function dt(){ue(Vo()),u=!1}function re(){const t=T[0]?[T[0].rect]:ct(M());ue(t);const n=lt(t);if(n){const i=Math.max(r.zoom,zt),s=P(),x=n.width*i>s.width-he*2;r={zoom:i,pan:{x:x?he-n.x*i:(s.width-n.width*i)/2-n.x*i,y:Math.min(i===r.zoom?r.pan.y:1/0,he+Po-n.y*i)}},F()}u=!0}function q(t){const n=P();ne(Qe({transform:r,nextZoom:t,viewportPoint:{x:n.width/2,y:n.height/2},minZoom:se,maxZoom:ke}))}function $o(t){const n=P();if(n.width===0||n.height===0)return;const i=()=>so({rect:t.rect,viewport:P(),padding:Rt,overlay:{width:C.offsetWidth,height:C.offsetHeight,gap:0},minZoom:se,maxZoom:Pt});if(l===t.screen.id&&r.zoom>=i().zoom*No)return;if(oe(),u=!1,window.matchMedia?.("(prefers-reduced-motion: reduce)").matches){r=i(),F();return}const s=r,x=performance.now(),b=_=>{const E=Math.min(1,(_-x)/It),R=1-(1-E)**3,Y=P();if(Y.width===0||Y.height===0){r=s,g=void 0;return}const Q=i();r={zoom:s.zoom+(Q.zoom-s.zoom)*R,pan:{x:s.pan.x+(Q.pan.x-s.pan.x)*R,y:s.pan.y+(Q.pan.y-s.pan.y)*R}},F(),g=E<1?requestAnimationFrame(b):void 0};g=requestAnimationFrame(b)}function K(t,n={}){const i=I(t),s=i?.screen.id!==m;if(m=i?.screen.id,i){for(const x of f)x.box.style.zIndex="";i.box.style.zIndex="1"}F(),s&&e.onSelect?.(i?.screen),i&&s&&n.fly!==!1&&$o(i)}function ht(t,n){const i=o.getBoundingClientRect(),s=(t-i.left-r.pan.x)/r.zoom,x=(n-i.top-r.pan.y)/r.zoom,b=E=>s>=E.x&&s<=E.x+E.width&&x>=E.y&&x<=E.y+E.height,_=M();return _.find(E=>b(E.rect))??_.find(E=>b(j(E.rect)))}const ze=t=>t.screen.kind==="component";function ut(t){const n=new Map,i=new Set(t.map(s=>s.screen.id));for(const s of t){const x=s.screen.variantOf,b=!d&&x&&i.has(x)?x:s.screen.id;n.set(b,[...n.get(b)??[],s])}return n}function pt(t){return{width:Math.max(...t.map(n=>n.rect.width)),height:t.reduce((n,i)=>n+i.rect.height,0)+150*(t.length-1)}}function mt(t,n){let i=n.y;for(const s of t)s.rect.x=n.x,s.rect.y=i,s.box.style.left=`${s.rect.x}px`,s.box.style.top=`${s.rect.y}px`,i+=s.rect.height+150}function Uo(t){const n=ut(t),i=[...n.entries()].map(([x,b])=>({id:x,name:x,sourceFile:x,...pt(b)})),s=Ot(i,Ro,{preserveOrder:!0});for(const[x,b]of n)mt(b,s[x]??{x:0,y:0})}function Xo(t){const n=new Map,i=t.map(b=>{const _=ut(b.of);for(const[E,R]of _)n.set(E,R);return{id:b.name,title:b.name,caption:"",sections:[{recordIds:[..._.keys()]}],tiles:!1,foldedByDefault:!1}}),s=b=>{const _=n.get(b);return _?pt(_):void 0},x=qe({groupBy:"folder",groups:i.map(b=>({...b,folded:!1})),...qt(i,s)},s);for(const[b,_]of n)mt(_,x.positions[b]??{x:0,y:0});t.forEach((b,_)=>{const E=x.frames[_];if(!E)return;const R=S("div","hexby-idea-group-frame");R.style.left=`${E.x}px`,R.style.top=`${E.y}px`,R.style.width=`${E.width}px`,R.style.height=`${E.height}px`;const Y=S("div","hexby-idea-section"),Q=S("span","hexby-idea-section-name");Q.textContent=b.name;const At=S("span","hexby-idea-section-count");At.textContent=String(b.count),Y.append(Q,At),Y.title=b.name,T.push({label:Y,panel:R,rect:{x:E.x,y:E.y,width:E.width,height:E.height}})}),w.prepend(...T.map(b=>b.panel)),z.append(...T.map(b=>b.label))}function pe(){const t=M(),n=d?t:t.filter(_=>!ze(_)),i=d?[]:t.filter(ze),s=_=>`/${_.screen.path||"components"}`,x=[...new Set(i.map(s))].sort(),b=[];n.length>0&&b.push({name:"Pages",count:n.filter(_=>d||!_.screen.variantOf).length,of:n});for(const _ of x){const E=i.filter(R=>s(R)===_);b.push({name:_,count:E.length,of:E})}for(const _ of T)_.panel.remove(),_.label.remove();T=[],b.length>1?Xo(b):b[0]&&Uo(b[0].of),u?re():F()}function qo(t){const n=()=>{if(o.clientWidth===0||o.clientHeight===0)return;let i=0;try{i=t.page.contentDocument?.documentElement.scrollHeight??0}catch(x){console.debug("[hexby-idea] frame not measured",x)}const s=Math.min(To,Math.max(ze(t)?it:te[c].height,i));Math.abs(s-t.rect.height)<=1||(t.rect.height=s,t.page.style.height=`${s}px`,pe())};t.measure=n,t.page.addEventListener("load",()=>{n(),window.setTimeout(n,500),window.setTimeout(n,1800),Ko(t)})}function Ko(t){let n=null;try{n=t.page.contentDocument}catch(i){console.debug("[hexby-idea] frame not reachable",i)}n&&n.addEventListener("wheel",i=>{if(!i.ctrlKey&&!i.metaKey)return;i.preventDefault();const s=t.page.getBoundingClientRect(),x=o.getBoundingClientRect(),b=s.width/Math.max(1,t.page.offsetWidth);Ct(i,{x:s.left-x.left+i.clientX*b,y:s.top-x.top+i.clientY*b})},{passive:!1})}function Yo(t){const n=t.kind==="component"?{width:Lo,height:it}:te[c],i=S("div","hexby-idea-frame"),s=document.createElement("iframe");s.title=t.name,s.setAttribute("tabindex","-1"),s.style.width=`${n.width}px`,s.style.height=`${n.height}px`,s.srcdoc=e.frameDocument(t),i.append(s),i.style.width=`${n.width}px`;const x=S("button","hexby-idea-frame-name");x.type="button",x.textContent=t.name,x.title=t.name,x.dataset.screen=t.id,x.style.fontSize=`${ie}px`;const b={screen:t,rect:{x:0,y:0,width:n.width,height:n.height},box:i,page:s,label:x,measure:()=>{}};return qo(b),b}function ft(){for(const t of f)t.box.remove(),t.label.remove();f=e.screens.map(Yo),w.append(...f.map(t=>t.box)),A.prepend(...f.map(t=>t.label)),u=!0,I(m)||(m=void 0),I(d)||(d=void 0),Ie(),pe()}const me=S("div","hexby-idea-group-bar"),gt=S("span",""),fe=S("button","hexby-idea-control");fe.type="button",fe.textContent="All screens",fe.addEventListener("click",()=>Pe(void 0)),me.append(gt,fe),me.hidden=!0,o.append(me);function Ie(){const t=I(d);me.hidden=!t,gt.textContent=t?`Directions for ${t.screen.name}`:"";for(const n of f)n.box.hidden=!y(n)}function Pe(t){d=I(t)?.screen.id,K(void 0),Ie(),u=!0,pe()}const Qo=de(),V=t=>uo(t,Qo);function Jo(t){const n=S("button","hexby-idea-menu-entry");n.type="button",n.setAttribute("role","menuitem"),t.title&&(n.title=t.title),t.fits&&(n.dataset.fits=t.fits);const i=S("span","hexby-idea-menu-icon");i.innerHTML=t.icon?Oo[t.icon]??"":"";const s=S("span","");return s.textContent=t.label,n.append(i,s),n}const ge=S("div","hexby-idea-menu-stack");ge.setAttribute("role","menu"),ge.setAttribute("aria-label","Screen actions");const xt=[],en={label:"Compare directions",icon:"compare",run:t=>{const n=t.variantOf??t.id,i=e.screens.find(s=>s.id===n);e.onCompareDirections&&i?e.onCompareDirections(i):Pe(n)},when:t=>!d&&!X&&H(t)},tn={label:"Open in Component View",icon:"component-view",run:t=>e.onOpen(t.id)};for(const t of[...e.actions??[],en,tn]){const n=Jo(t);n.addEventListener("click",()=>{const i=I(m);if(!i)return;const s=B(i.rect),x=o.getBoundingClientRect();t.run(i.screen,{rect:{left:x.left+s.x,top:x.top+s.y,width:s.width,height:s.height}})}),xt.push({button:n,when:t.when}),ge.append(n)}C.append(ge);const bt=S("div","hexby-idea-controls");function wt(t,n,i,s){const x=S("button",D.classes.toolButtonOff);x.type="button",x.title=`${n} (${i})`,x.setAttribute("aria-label",n);const b=S("span",D.classes.toolIcon),_=`url("data:image/svg+xml,${encodeURIComponent(t)}")`;return b.style.maskImage=_,b.style.setProperty("-webkit-mask-image",_),x.append(b),x.addEventListener("click",()=>we(s)),x}const vt=wt(D.icons.toolMove??"","Move / Select",V("select-tool"),"move"),yt=wt(D.icons.toolHand??"","Hand",V("hand-tool"),"hand"),xe=S("div",`${Le} ${D.classes.toolGroup}`);xe.setAttribute("role","group"),xe.setAttribute("aria-label","Canvas tools"),xe.append(vt,yt);function be(){const t=W();for(const[n,i]of[[vt,"move"],[yt,"hand"]]){const s=t===i;n.className=s?D.classes.toolButtonOn:D.classes.toolButtonOff,s?n.setAttribute("aria-pressed","true"):n.removeAttribute("aria-pressed")}o.dataset.tool=t}function we(t){a=t,be()}const ve=et({looks:D,scale:()=>r.zoom,actions:[{label:"Zoom to 100%",shortcut:V("actual-size"),onClick:()=>q(1)},{label:"Zoom to fit",shortcut:V("zoom-to-fit"),onClick:dt},{label:"Zoom to selection",shortcut:V("zoom-to-selection"),hidden:()=>!m,onClick:()=>{const t=I(m);t&&(ue([t.rect]),u=!1)}}],presets:Do,onSetScale:t=>q(t),onStep:t=>q(t>0?r.zoom*ae:r.zoom/ae),zoomOutTitle:`Zoom out (${V("zoom-out")})`,zoomInTitle:`Zoom in (${V("zoom-in")})`});v.control=ve;const kt=()=>ve.close(),on=lo({looks:D,options:[{key:"desktop",label:te.desktop.label,title:"Desktop (1280 x 800)",icon:"device:desktop"},{key:"tablet",label:te.tablet.label,title:"Tablet (768 x 1024)",icon:"device:tablet"},{key:"phone",label:te.phone.label,title:"Mobile (390 x 844)",icon:"device:mobile"}],current:()=>c,onChoose:t=>{t!==c&&(c=t,ft())}});bt.append(xe,ve.element,on.element),(e.controlsHost??o).append(bt);function Ct(t,n){const i=t.deltaMode===1?16:t.deltaMode===2?window.innerHeight:1;if(ne(Qe({transform:r,nextZoom:no(r.zoom,t.deltaY*i),viewportPoint:n,minZoom:se,maxZoom:ke})),t.deltaY<0){const s=o.getBoundingClientRect();l=ht(n.x+s.left,n.y+s.top)?.screen.id}}o.addEventListener("wheel",t=>{if(t.target instanceof Element&&t.target.closest(".hexby-idea-controls"))return;if(t.preventDefault(),t.ctrlKey||t.metaKey){const s=o.getBoundingClientRect();Ct(t,{x:t.clientX-s.left,y:t.clientY-s.top});return}const n=t.shiftKey?t.deltaX||t.deltaY:t.deltaX,i=t.shiftKey?0:t.deltaY;ne(Je(r,-n*He,-i*He))},{passive:!1});const _t=t=>t.preventDefault();o.addEventListener("gesturestart",_t,{passive:!1}),o.addEventListener("gesturechange",_t,{passive:!1}),o.addEventListener("pointerdown",t=>{const n=t.target instanceof Element?t.target:null;if(n?.closest(".hexby-idea-controls, .hexby-idea-selection-menu"))return;if(kt(),(t.button===1||W()==="hand")&&(t.button===0||t.button===1)){t.preventDefault(),oe(),p={pointerId:t.pointerId,x:t.clientX,y:t.clientY,pan:{...r.pan}},o.setPointerCapture(t.pointerId),o.dataset.panning="true";return}if(t.button!==0)return;const s=n?.closest(".hexby-idea-frame-name"),x=s?I(s.dataset.screen):ht(t.clientX,t.clientY);oe(),!(x&&t.detail>1)&&K(x?.screen.id)}),o.addEventListener("pointermove",t=>{!p||t.pointerId!==p.pointerId||ne({zoom:r.zoom,pan:{x:p.pan.x+(t.clientX-p.x),y:p.pan.y+(t.clientY-p.y)}})});const Mt=t=>{!p||t.pointerId!==p.pointerId||(p=void 0,o.dataset.panning="false",o.hasPointerCapture(t.pointerId)&&o.releasePointerCapture(t.pointerId))};o.addEventListener("pointerup",Mt),o.addEventListener("pointercancel",Mt),A.addEventListener("click",t=>{if(t.detail!==0||!(t.target instanceof HTMLElement))return;const n=t.target.closest(".hexby-idea-frame-name");n&&K(n.dataset.screen)}),window.addEventListener("keydown",t=>{if(o.hidden||jo(t.target))return;if(N(t,"actual-size")){t.preventDefault(),q(1);return}if(N(t,"zoom-to-fit")){t.preventDefault(),dt();return}if(N(t,"zoom-in")){t.preventDefault(),q(r.zoom*ae);return}if(N(t,"zoom-out")){t.preventDefault(),q(r.zoom/ae);return}if(N(t,"zoom-to-selection")){const b=I(m);if(!b)return;t.preventDefault(),ue([b.rect]),u=!1;return}if(N(t,"temporary-hand-tool")){t.preventDefault(),document.activeElement instanceof HTMLButtonElement&&document.activeElement.blur(),t.repeat||(h=!0,be());return}if(N(t,"dismiss")){if(ve.isOpen()){kt();return}we("move"),K(void 0);return}if(N(t,"select-tool")){we("move");return}if(N(t,"hand-tool")){we("hand");return}const n=N(t,"pan-canvas-faster");if(!n&&!N(t,"pan-canvas"))return;const i=n?Ho:Bo,x={ArrowLeft:[i,0],ArrowRight:[-i,0],ArrowUp:[0,i],ArrowDown:[0,-i]}[t.key];x&&(t.preventDefault(),ne(Je(r,x[0],x[1])))}),window.addEventListener("keyup",t=>{N(t,"temporary-hand-tool")&&(h=!1,be())}),window.addEventListener("resize",()=>{o.hidden||(u?re():F())});let Et=o.clientWidth>0&&o.clientHeight>0,Re={width:o.clientWidth,height:o.clientHeight};return typeof ResizeObserver<"u"&&new ResizeObserver(()=>{const t={width:o.clientWidth,height:o.clientHeight},n=t.width>0&&t.height>0;if(n&&!Et){for(const i of f)i.measure();u?re():F()}else n&&u&&(t.width!==Re.width||t.height!==Re.height)&&re();n&&(Re=t),Et=n}).observe(o),o.tabIndex=-1,be(),ft(),{showDirections:t=>Pe(t),showOnly:t=>{if(t===G)return;G=t;const n=I(m);n&&!y(n)&&K(void 0),Ie(),u=!0,pe()},shown:()=>{u?re():F()},select:t=>K(t,{fly:!1})}}return $.SCREEN_MENU_IDEAS=Eo,$.ZOOM_CONTROL_LOOKS=So,$.createIdeaCanvas=Fo,$.createZoomControl=et,Object.defineProperty($,Symbol.toStringTag,{value:"Module"}),$})({});

// Half the desktop pin's width (size-6.5, 26px).
const PIN_HALF_PX = 13;

// The desktop's looks for the page's own controls, handed over with the
// canvas (src/idea/desktop-looks).
function desktopLooks() {
  return HexbyIdeaCanvas.ZOOM_CONTROL_LOOKS;
}

// The list of screens as the desktop's screen picker (screen-picker.tsx):
// the screen on show, and under it a box to search and the screens by
// group. The page's own list underneath keeps what is chosen, so the page
// around this one still reads and sets it there.
const pickerFace = (() => {
  const look = desktopLooks().classes;
  const icons = desktopLooks().icons;
  pickerBox.className = "hexby-desktop-looks";
  const box = document.createElement("div");
  box.className = look.screenPickerBox;
  const trigger = document.createElement("button");
  trigger.type = "button";
  trigger.className = look.screenPickerTrigger;
  trigger.setAttribute("aria-haspopup", "dialog");
  trigger.setAttribute("aria-expanded", "false");
  const title = document.createElement("span");
  title.className = look.screenPickerTitle;
  trigger.append(title);
  trigger.insertAdjacentHTML("beforeend", icons.screenPickerChevron || "");
  const menu = document.createElement("div");
  menu.className = look.screenPickerMenu;
  menu.setAttribute("role", "dialog");
  menu.setAttribute("aria-label", "Go to a screen");
  menu.hidden = true;
  const search = document.createElement("label");
  search.className = look.screenPickerSearch;
  search.innerHTML = icons.screenPickerSearch || "";
  const field = document.createElement("input");
  field.className = look.screenPickerSearchInput;
  field.placeholder = "Go to a screen";
  field.setAttribute("aria-label", "Go to a screen");
  field.spellcheck = false;
  search.append(field);
  const list = document.createElement("div");
  list.className = look.screenPickerList;
  list.setAttribute("role", "listbox");
  list.setAttribute("aria-label", "Screens");
  menu.append(search, list);
  box.append(trigger, menu);
  pickerBox.append(box);

  const close = () => {
    menu.hidden = true;
    trigger.setAttribute("aria-expanded", "false");
  };
  const paint = () => {
    const chosen = picker.selectedOptions[0];
    title.textContent = chosen ? chosen.textContent : "";
    trigger.setAttribute("aria-label", "Screen: " + title.textContent + ". Go to a screen");
  };
  const fill = () => {
    const query = field.value.trim().toLowerCase();
    list.replaceChildren();
    for (const group of picker.querySelectorAll("optgroup")) {
      const options = Array.from(group.children).filter((option) => !option.hidden && !option.disabled && option.textContent.toLowerCase().includes(query));
      if (options.length === 0) continue;
      const section = document.createElement("div");
      section.setAttribute("role", "group");
      section.setAttribute("aria-label", group.label);
      const heading = document.createElement("div");
      heading.className = look.screenPickerSection;
      heading.textContent = group.label;
      section.append(heading);
      for (const option of options) {
        const row = document.createElement("button");
        row.type = "button";
        row.className = look.screenPickerRow;
        row.setAttribute("role", "option");
        row.setAttribute("aria-selected", option.value === picker.value ? "true" : "false");
        const name = document.createElement("span");
        name.className = look.screenPickerRowTitle;
        name.textContent = option.textContent;
        row.append(name);
        if (option.value === picker.value) row.insertAdjacentHTML("beforeend", icons.screenPickerCheck || "");
        row.addEventListener("click", () => {
          close();
          if (picker.value === option.value) return;
          picker.value = option.value;
          picker.dispatchEvent(new Event("change"));
        });
        section.append(row);
      }
      list.append(section);
    }
    if (list.children.length > 0) return;
    const none = document.createElement("p");
    none.className = look.screenPickerEmpty;
    none.textContent = "No screen matches \u201c" + field.value.trim() + "\u201d.";
    list.append(none);
  };
  trigger.addEventListener("click", () => {
    if (!menu.hidden) {
      close();
      return;
    }
    field.value = "";
    fill();
    menu.hidden = false;
    trigger.setAttribute("aria-expanded", "true");
    field.focus();
  });
  field.addEventListener("input", fill);
  field.addEventListener("keydown", (event) => {
    if (event.key !== "Enter") return;
    const first = list.querySelector("button");
    if (first) first.click();
  });
  document.addEventListener("pointerdown", (event) => {
    if (!menu.hidden && !box.contains(event.target)) close();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !menu.hidden) close();
  });
  picker.addEventListener("change", paint);
  return { paint: paint };
})();

let board = null;
// The last one selected on the canvas: what Single Component View opens on.
let pickedOnCanvas = null;

// The small page a frame is: the same libraries as the idea's own page, and
// one screen. Built as a string because a chat app's view may hold frames
// only this way (a written-in document), never by address.
function frameDocument(screen) {
  return [
    "<!doctype html><html><head><meta charset='utf-8'>",
    "<meta name='viewport' content='width=device-width, initial-scale=1'>",
    "<script type='importmap'>", JSON.stringify({"imports":{"react":"https://esm.sh/react@19","react/jsx-runtime":"https://esm.sh/react@19/jsx-runtime","react-dom":"https://esm.sh/react-dom@19?external=react","react-dom/client":"https://esm.sh/react-dom@19/client?external=react","lucide-react":"https://esm.sh/lucide-react@0.511.0?external=react"}}), "</" + "script>",
    "<script src='https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4'></" + "script>",
    "<style>html,body{margin:0}", screen.kind === "component" ? "body{padding:24px}" : "", "#hexby-frame-note{padding:32px;font:14px system-ui;color:#52525b}</style></head>",
    "<body><div id='hexby-frame-root'></div><script type='module'>",
    // A component that cannot draw with no data says so, not nothing.
    "window.addEventListener('error', () => { if (document.getElementById('hexby-frame-note')) return; const note = document.createElement('p'); note.id = 'hexby-frame-note'; note.textContent = 'This needs data to be shown on its own.'; document.body.append(note); });",
    "import { createElement } from 'react'; import { createRoot } from 'react-dom/client';",
    "import(", JSON.stringify(here("./" + screen.module)), ").then((module) => {",
    "const drawn = ", screen.part ? "(module.__hexbyParts || {})[" + JSON.stringify(screen.part) + "]" : "module.default", ";",
    "createRoot(document.getElementById('hexby-frame-root')).render(createElement(drawn));",
    "}).catch((error) => { const note = document.createElement('p'); note.id = 'hexby-frame-note';",
    "note.textContent = 'This screen could not be shown: ' + ((error && error.message) || error); document.body.append(note); });",
    "</" + "script></body></html>",
  ].join("");
}

// Tells the page around the runner (a chat app's view) what the person asked
// for on a screen.
function tellPage(type, screen) {
  window.dispatchEvent(new CustomEvent(type, { detail: named(screen) }));
}

// What the view does with an entry of a screen's menu, told with the
// screen's box so the Explore box opens beside it, as on the desktop.
function tellPageAbout(type, screen, place, more) {
  window.dispatchEvent(new CustomEvent(type, { detail: Object.assign(named(screen), { rect: place.rect }, more || {}) }));
}

function screenMenu() {
  const explorable = (screen) => !screen.variantOf && !screen.part;
  return [{
    label: "Design",
    icon: "design",
    run: (screen, place) => {
      // Design works on a screen shown alone, so it opens there first.
      tellPageAbout("hexby-idea-design", screen, place);
      leavePreview();
      void show(screen);
    },
  }].concat(HexbyIdeaCanvas.SCREEN_MENU_IDEAS.map((idea) => ({
    label: idea.label,
    icon: idea.icon,
    title: idea.hint,
    fits: "tall",
    when: explorable,
    run: (screen, place) => tellPageAbout("hexby-idea-explore", screen, place, { question: idea.question, idea: idea.label }),
  })), [{
    label: "Explore with Hexby",
    icon: "explore",
    fits: "short",
    when: explorable,
    run: (screen, place) => tellPageAbout("hexby-idea-explore", screen, place),
  }, {
    label: "Pick this direction",
    icon: "pick",
    when: (screen) => Boolean(screen.variantOf),
    run: (screen) => tellPage("hexby-idea-pick", screen),
  }, {
    label: "Merge with another",
    icon: "merge",
    when: (screen) => Boolean(screen.variantOf),
    run: (screen) => tellPage("hexby-idea-merge", screen),
  }]);
}

function openBoard() {
  board = HexbyIdeaCanvas.createIdeaCanvas({
    host: canvas,
    controlsHost: tools,
    screens: screens,
    frameDocument: frameDocument,
    onOpen: (id) => {
      const screen = screens.find((entry) => entry.id === id);
      if (!screen) return;
      leavePreview();
      void show(screen);
    },
    // A chat app's view lists what the desktop's component menu lists:
    // Design, the Explore ideas (one Explore with Hexby entry on a short
    // canvas), and for a direction, what to do with it. hexby.ai's viewer
    // has none of these.
    actions: hosted && !inViewer ? screenMenu() : [],
    // A chat app's view shows directions in its exploration popup.
    onCompareDirections: hosted && !inViewer ? (screen) => tellPage("hexby-idea-directions", screen) : undefined,
    // Tells the page around the runner (a chat app's view) what is selected.
    onSelect: (screen) => {
      if (screen) pickedOnCanvas = screen.id;
      window.dispatchEvent(new CustomEvent("hexby-idea-selected", { detail: screen ? named(screen) : null }));
    },
  });
}

// ---------------------------------------------------------------------------
// Clicking through the idea. A control that leads to another screen names it:
// data-go="<screen id>", or a link to "#<screen id>" (design-guide.ts tells
// the model so). Following one works on any single screen; the Preview app
// tab adds a place to start and a way back.
// ---------------------------------------------------------------------------

function screenLinkedFrom(target) {
  for (let node = target; node && node !== mount && node.getAttribute; node = node.parentElement) {
    const href = node.getAttribute("href") || "";
    const id = node.getAttribute("data-go") || (href.startsWith("#") ? href.slice(1) : "");
    if (!id) continue;
    return screens.find((entry) => entry.id === id) || null;
  }
  return null;
}

mount.addEventListener("click", (event) => {
  const next = screenLinkedFrom(event.target);
  if (!next) return;
  // A link to "#home" would otherwise scroll or change the address.
  event.preventDefault();
  if (!current || next.id === current.id) return;
  trail.push(current.id);
  void show(next);
});

function paintPreviewBar() {
  if (!previewing) {
    if (previewBar) previewBar.hidden = true;
    return;
  }
  if (!previewBar) {
    previewBar = document.createElement("div");
    previewBar.id = "hexby-idea-preview-bar";
    previewBar.className = "hexby-desktop-looks hexby-idea-controls";
  }
  // Docked in the page's bar where there is one; floating only on a page
  // drawn without its bar.
  const docked = bar.style.display !== "none";
  previewBar.dataset.docked = docked ? "1" : "0";
  const home = docked ? bar : document.body;
  if (previewBar.parentElement !== home) home.append(previewBar);
  // The desktop's Preview App controls (preview-header-controls.tsx): icon
  // buttons, then the page's icon and name (preview-view-toolbar.tsx).
  const look = desktopLooks().classes;
  const icons = desktopLooks().icons;
  const button = (icon, title, enabled, onClick) => {
    const control = document.createElement("button");
    control.type = "button";
    control.className = enabled ? look.previewNavButton : look.previewNavButtonDisabled;
    control.innerHTML = icon || "";
    control.title = title;
    control.setAttribute("aria-label", title);
    if (!enabled) control.setAttribute("aria-disabled", "true");
    control.addEventListener("click", () => { if (enabled) onClick(); });
    return control;
  };
  const group = document.createElement("div");
  group.className = look.previewNavGroup;
  group.append(
    button(icons.previewBack, "Back", trail.length > 0, () => {
      const id = trail.pop();
      const previous = screens.find((entry) => entry.id === id);
      if (previous) void show(previous);
    }),
    // Opened part way through (a newer version opens where the person
    // was), there is a first screen to go back to without a trail.
    button(icons.previewRestart, "Restart from the first screen", trail.length > 0 || Boolean(current && firstPage() && current.id !== firstPage().id), startPreview),
  );
  const pageIcon = document.createElement("span");
  pageIcon.className = look.previewPageIcon;
  pageIcon.setAttribute("aria-hidden", "true");
  pageIcon.innerHTML = icons.previewPage || "";
  const name = document.createElement("span");
  name.className = look.toolbarSubjectName;
  name.textContent = current ? current.name : "";
  previewBar.replaceChildren(group, pageIcon, name);
  previewBar.hidden = false;
}

// A variant is another take on a screen, not a place in the product. Nor is
// a component.
function firstPage() {
  return screens.find((entry) => !entry.variantOf && !entry.kind) || screens[0];
}

function startPreview() {
  previewing = true;
  trail = [];
  void show(firstPage());
}

// Leaving the preview for a screen picked by hand, or for the canvas.
function leavePreview() {
  previewing = false;
  trail = [];
  paintPreviewBar();
}

function showAll(only) {
  const pagesOnly = only === PAGES;
  leavePreview();
  showing += 1;
  markTab(pagesOnly ? PAGES : ALL);
  if (root) {
    root.unmount();
    root = null;
  }
  mount.style.display = "none";
  message.style.display = "none";
  canvas.hidden = false;
  tools.hidden = false;
  picker.hidden = true;
  paintScreenZoom(false);
  if (!board) openBoard();
  board.showOnly(pagesOnly ? "pages" : "all");
  board.shown();
  current = null;
  remember(ALL);
  announce(null);
  tellPlace();
  queuePins();
  markStarted();
}

// ---------------------------------------------------------------------------
// Notes from hexby.ai's viewer: people pin a note to a part of a screen. The
// viewer keeps the notes; this page says what is under a point, draws the
// numbered pins on their elements, and reports clicks on them. The messages
// are the viewer's (hexby-web components/explore/lab-bridge.ts).
//
// A note's anchor is this page's own business, stored as given: the screen,
// the element's position under the screen's root, and its tag and text to
// find it again after the screen changed a little.
// ---------------------------------------------------------------------------

let current = null;
let marks = [];
// The idea's own notes still open (idea.json). hexby.ai's viewer draws its
// own comments instead, which it sends as marks.
let ideaNotes = [];
let activeMark = null;
let lastPlaced = "";
let pinLayer = null;
let pinsQueued = false;

function tellViewerEvent(event) {
  if (!inViewer || window.parent === window) return;
  window.parent.postMessage({ type: "explorationEvent", event: event }, viewerOrigin);
}

function shortText(element) {
  return (element.innerText || element.textContent || "").trim().split(/\s+/).join(" ").slice(0, 60);
}

function anchorOf(element) {
  const path = [];
  for (let node = element; node && node !== mount; node = node.parentElement) {
    path.unshift(Array.prototype.indexOf.call(node.parentElement.children, node));
  }
  return {
    screen: current.id,
    path: path,
    tag: element.tagName.toLowerCase(),
    text: shortText(element),
    // The viewer lists a note only while its screen is the one on show.
    view: { "choice:Screen": current.name },
  };
}

function elementOf(anchor) {
  if (!current || !anchor || anchor.screen !== current.id || !Array.isArray(anchor.path)) return null;
  let node = mount;
  for (const index of anchor.path) {
    node = node && node.children ? node.children[index] : null;
  }
  if (node && node !== mount && node.tagName && node.tagName.toLowerCase() === anchor.tag) return node;
  // The screen was edited since: look for the same kind of element saying
  // the same thing.
  if (typeof anchor.tag !== "string" || !anchor.text) return null;
  for (const candidate of mount.getElementsByTagName(anchor.tag)) {
    if (shortText(candidate) === anchor.text) return candidate;
  }
  return null;
}

function boxOf(rect) {
  return { x: rect.left, y: rect.top, w: rect.width, h: rect.height };
}

// What gets a pin: the viewer's comments inside hexby.ai, the idea's own
// notes everywhere else.
function pinned() {
  if (inViewer) return marks;
  // Two versions side by side are for looking at, not for notes.
  // A note is pinned on a file's own drawing, not on a part shown alone.
  // Clicking through the app is not the time for them either.
  if (!current || (bare && !notesInBare) || current.part || previewing) return [];
  return ideaNotes.filter((note) => note.screen === current.id).map((note) => ({
    id: note.id,
    number: Number(note.id.slice(1)),
    note: note,
    anchor: note.anchor ? { screen: note.screen, path: note.anchor.path, tag: note.anchor.tag, text: note.anchor.text } : null,
  }));
}

function drawPins() {
  pinsQueued = false;
  if (!inViewer && ideaNotes.length === 0 && !pinLayer) return;
  if (!pinLayer) {
    pinLayer = document.createElement("div");
    pinLayer.id = "hexby-idea-pins";
    document.body.append(pinLayer);
  }
  pinLayer.replaceChildren();
  pinLayer.classList.add("hexby-desktop-looks");
  const pinLook = desktopLooks().classes;
  const bar = document.getElementById("hexby-idea-bar");
  const floor = bar && !bar.hidden ? bar.getBoundingClientRect().bottom : 0;
  let placed = "";
  for (const mark of pinned()) {
    // A note on the whole screen is pinned to the screen's corner.
    const element = mark.anchor ? elementOf(mark.anchor) : mark.note ? mount : null;
    if (!element) continue;
    const rect = element.getBoundingClientRect();
    // Scrolled under the bar at the top: its pin would sit on the bar.
    if (rect.top < floor) continue;
    const pin = document.createElement("button");
    pin.type = "button";
    // The desktop's pin (preview-comment-layer.tsx): round with one square
    // corner, lifted by its own height. Its square corner points at the
    // element's corner from above, so the pin never covers the element's
    // own first letters.
    pin.className = mark.id === activeMark ? pinLook.annotationPinActive : pinLook.annotationPin;
    const number = document.createElement("span");
    number.className = pinLook.annotationPinNumber;
    number.textContent = String(mark.number);
    pin.append(number);
    pin.setAttribute("aria-label", "Annotation " + mark.number + " on this preview");
    if (mark.id === activeMark) pin.dataset.active = "true";
    pin.style.left = Math.max(2, rect.left) + "px";
    pin.style.top = Math.max(floor + 2 + 2 * PIN_HALF_PX, rect.top) + "px";
    pin.addEventListener("click", () => {
      if (inViewer) {
        tellViewerEvent({ kind: "feedback-click", id: mark.id, box: boxOf(pin.getBoundingClientRect()) });
        return;
      }
      // The page around the runner (a chat app's view) shows the note.
      window.dispatchEvent(new CustomEvent("hexby-idea-note", { detail: {
        id: mark.id,
        text: mark.note.text,
        author: mark.note.author || "",
        screen: { id: current.id, name: current.name },
        tag: mark.note.anchor ? mark.note.anchor.tag : "",
        anchorText: mark.note.anchor ? mark.note.anchor.text : "",
      } }));
    });
    pinLayer.append(pin);
    if (mark.id === activeMark) {
      const box = boxOf(pin.getBoundingClientRect());
      const seen = box.y + box.h > 0 && box.y < window.innerHeight && box.x + box.w > 0 && box.x < window.innerWidth;
      placed = seen ? JSON.stringify(box) : "hidden";
    }
  }
  // Where the open note's pin is now, so the viewer's card follows it; with
  // no box, the card hides until the pin is back in sight.
  if (activeMark && placed !== lastPlaced) {
    lastPlaced = placed;
    tellViewerEvent(placed && placed !== "hidden"
      ? { kind: "feedback-place", id: activeMark, box: JSON.parse(placed) }
      : { kind: "feedback-place", id: activeMark });
  }
}

function queuePins() {
  if (pinsQueued || (!inViewer && ideaNotes.length === 0)) return;
  pinsQueued = true;
  requestAnimationFrame(drawPins);
}

function captureAt(requestId, x, y) {
  const reply = (extra) => {
    window.parent.postMessage(Object.assign({ __hexbyReviewBundle: true, type: "anchor-captured", requestId: requestId }, extra), viewerOrigin);
  };
  const element = current ? document.elementFromPoint(x, y) : null;
  if (!element || element === mount || !mount.contains(element)) {
    reply({ ok: false });
    return;
  }
  const text = shortText(element);
  reply({
    ok: true,
    anchor: anchorOf(element),
    label: text ? element.tagName.toLowerCase() + " \"" + text.slice(0, 32) + "\"" : element.tagName.toLowerCase(),
    box: boxOf(element.getBoundingClientRect()),
  });
}

function reveal(id) {
  const mark = marks.find((entry) => entry.id === id);
  if (!mark || !mark.anchor) return;
  const go = () => {
    const element = elementOf(mark.anchor);
    if (element) element.scrollIntoView({ block: "center", behavior: "smooth" });
    lastPlaced = "";
    queuePins();
    // The smooth scroll ends a little later.
    setTimeout(queuePins, 500);
  };
  const screen = screens.find((entry) => entry.id === mark.anchor.screen);
  if (screen && (!current || current.id !== screen.id)) void show(screen).then(go);
  else go();
}

function onViewerMessage(data) {
  if (data.type === "anchor-capture" && typeof data.requestId === "string") {
    captureAt(data.requestId, Number(data.x), Number(data.y));
  } else if (data.type === "lab-marks") {
    marks = (Array.isArray(data.notes) ? data.notes : []).filter(
      (note) => note && typeof note.id === "string" && typeof note.number === "number" && note.anchor,
    );
    const nextActive = typeof data.activeId === "string" ? data.activeId : null;
    if (nextActive !== activeMark) lastPlaced = "";
    activeMark = nextActive;
    queuePins();
  } else if (data.type === "lab-reveal" && typeof data.id === "string") {
    reveal(data.id);
  }
}

// What is on show, in words, saved with a note so its reader knows the view.
function tellPlace() {
  tellViewerEvent({ kind: "snapshot", place: [current ? "Screen: " + current.name : "View: All screens"] });
}

window.addEventListener("scroll", queuePins, true);
window.addEventListener("resize", queuePins);

function addTab(id, label, onClick) {
  const tab = document.createElement("button");
  tab.type = "button";
  tab.className = "hexby-idea-tab";
  tab.setAttribute("role", "tab");
  tab.dataset.screen = id;
  tab.textContent = label;
  tab.addEventListener("click", onClick);
  tabs.append(tab);
}

async function start() {
  const response = await fetch(here("./idea.json"), { cache: "no-cache" });
  if (!response.ok) throw new Error("idea.json answered " + response.status);
  const idea = await response.json();
  screens = (idea.screens || []).map((screen) => ({
    id: screen.id,
    name: screen.name || screen.id,
    variantOf: typeof screen.variantOf === "string" ? screen.variantOf : null,
    why: typeof screen.why === "string" ? screen.why : "",
    kind: screen.kind === "component" ? "component" : null,
    path: typeof screen.path === "string" ? screen.path : null,
    module: "screens/" + screen.id + ".js",
  }));

  for (const part of Array.isArray(idea.parts) ? idea.parts : []) {
    if (!part || typeof part.id !== "string" || typeof part.in !== "string" || typeof part.export !== "string") continue;
    if (!screens.some((entry) => entry.id === part.in)) continue;
    screens.push({
      id: part.id,
      name: part.name || part.export,
      variantOf: null,
      kind: "component",
      path: typeof part.path === "string" ? part.path : null,
      module: "screens/" + part.in + ".js",
      part: part.export,
      file: part.in,
    });
  }

  ideaNotes = (Array.isArray(idea.notes) ? idea.notes : []).filter(
    (note) => note && typeof note.id === "string" && typeof note.screen === "string" && typeof note.text === "string" && note.resolved !== true,
  );

  title.textContent = idea.title || "Untitled idea";
  document.title = idea.title || "Hexby idea";
  if (embedded) title.style.display = "none";

  if (screens.length === 0) {
    bar.style.display = "flex";
    showMessage("No screens yet", "This idea has no screens to show.");
    tellViewer("mounted");
    return;
  }
  if (directionsOf) {
    await showDirections(directionsOf);
    return;
  }

  // The desktop app's views, by its names. With one screen there is nothing
  // to lay side by side, and nowhere to click through to.
  if (screens.length > 1) addTab(ALL, "All Components", () => showAll(ALL));
  if (screens.some((screen) => screen.kind) && screens.some((screen) => !screen.kind)) addTab(PAGES, "Pages", () => showAll(PAGES));
  addTab(SINGLE, "Single Component View", () => {
    leavePreview();
    // With nothing picked, a page: components may be saved first.
    void show(current || screens.find((entry) => entry.id === pickedOnCanvas) || screens.find((entry) => !entry.kind) || screens[0]);
  });
  hasPreview = screens.filter((screen) => !screen.variantOf && !screen.kind).length > 1;
  if (hasPreview) addTab(PREVIEW, "Preview App", startPreview);
  const listed = (label, entries) => {
    if (entries.length === 0) return;
    const group = document.createElement("optgroup");
    group.label = label;
    for (const entry of entries) {
      const option = document.createElement("option");
      option.value = entry.id;
      option.textContent = entry.name;
      // A chat app's view lists directions in its exploration popup, not
      // with the screens.
      if (entry.variantOf) option.dataset.variantOf = entry.variantOf;
      group.append(option);
    }
    picker.append(group);
  };
  listed("Pages", screens.filter((screen) => !screen.kind));
  const folders = [];
  for (const screen of screens) {
    const folder = screen.kind ? "/" + (screen.path || "components") : null;
    if (folder && !folders.includes(folder)) folders.push(folder);
  }
  for (const folder of folders.sort()) {
    listed(folder, screens.filter((screen) => screen.kind && "/" + (screen.path || "components") === folder));
  }
  // Embedded, one screen needs no bar at all: there is nothing to switch and
  // the page around it names the idea.
  bar.style.display = !inReview && !bare && (screens.length > 1 || !embedded) ? "flex" : "none";

  // A page with no address of its own (a chat app's view) names the screen
  // to open on its root element instead.
  const wantedId = params.get("screen") || document.documentElement.dataset.hexbyScreen;
  const wanted = screens.find((screen) => screen.id === wantedId);
  if (bare && wantedId && !wanted) {
    showMessage("Not in this version", "This screen does not exist in this version of the idea.");
    return;
  }
  const pages = screens.filter((screen) => !screen.variantOf && !screen.kind);
  if (wanted) {
    // A newer version of the idea opens where the person was: in Preview
    // App when they were clicking through it (the view marks the page).
    if (hosted && !inReview && !bare && document.documentElement.dataset.hexbyPreview === "1" && pages.length > 1 && pages.includes(wanted)) {
      previewing = true;
      trail = [];
    }
    await show(wanted);
  }
  // In a chat the person asked for a design, so it opens on the design
  // itself: Preview App where there are pages to click through, else the
  // one page. The canvas is a tab away.
  else if (hosted && !inReview && !bare && pages.length > 1) {
    markTab(PREVIEW);
    startPreview();
  } else if (hosted && !inReview && !bare && pages.length === 1) await show(pages[0]);
  else if (screens.length > 1 && !inReview && !bare) showAll(ALL);
  else await show(screens[0]);
}

start().catch((error) => {
  console.error("[hexby-idea] failed to start", error);
  // Lets a page that wrote this one into a frame try something else (a chat
  // app's view asks for the idea's latest version). The mark is for a page
  // that starts listening after this happened.
  document.documentElement.dataset.hexbyIdeaFailed = "1";
  window.dispatchEvent(new CustomEvent("hexby-idea-failed"));
  bar.style.display = "none";
  showMessage("This idea could not be opened", String((error && error.message) || error));
  tellViewer("bundle-error", { message: String((error && error.message) || error) });
});
