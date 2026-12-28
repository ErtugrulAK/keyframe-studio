<div align="center">

# 🎬 Keyframe Studio

**A 2D keyframe and motion-design editor that runs in your browser.**<br>
Draw, mask and animate vector scenes, then export them as broadcast graphics (OGraf), animated GIFs, PNG sequences, WebM videos or project files.

[![Download](https://img.shields.io/github/v/release/ErtugrulAK/keyframe-studio?include_prereleases&label=download&color=35c8b0)](../../releases)
[![Windows](https://img.shields.io/badge/Windows-double--click%20start.bat-0078D4?logo=windows&logoColor=white)](#-quick-start-windows-about-1-minute)
[![macOS / Linux](https://img.shields.io/badge/macOS%20%7C%20Linux-./start.sh-555?logo=linux&logoColor=white)](#macos--linux)
[![No install](https://img.shields.io/badge/install-nothing-2ea44f)](#-quick-start-windows-about-1-minute)
[![License: MIT](https://img.shields.io/badge/license-MIT-yellow.svg)](LICENSE)

<img src="docs/demo.gif" alt="An animated lower third, a masked landscape and a spinning star, made in Keyframe Studio" width="720">

<sub>☝️ Made in Keyframe Studio and exported with its own GIF encoder.</sub>

</div>

---

This repository holds the **ready-to-run build** of the editor. Download it and start it: there is nothing to compile, no packages to install and no admin rights needed.

## 🚀 Quick start (Windows, about 1 minute)

| Step | What to do | What you should see |
|---|---|---|
| **1. Download** | Open **[Releases](../../releases)** and, under the newest release at the top, click the file **`keyframe-studio-….zip`** under *Assets*. | A zip of about 2 MB in your Downloads folder. |
| **2. Unzip** | Right-click the zip → **Extract All…** → **Extract**. | A folder that contains **`keyframe-studio`**. Do not run anything from inside the zip itself. |
| **3. Start** | Open the **`keyframe-studio`** folder and double-click **`start.bat`**. | A black window opens, then the editor opens in your browser at **http://127.0.0.1:4173/**. |
| **4. Use it** | Leave the black window open while you work. | The editor runs as long as that window is open. |
| **5. Stop** | Close the black window. | The editor stops. Your work is kept in the browser for next time. |

New here? Open **File → New from Template…**, pick a lower third and press <kbd>Space</kbd> to play it.

<details>
<summary><b>⚠️ Windows shows a warning</b></summary>

"Windows protected your PC" or "Open File – Security Warning": click **More info → Run anyway**, or **Run**. Windows shows this for scripts downloaded from the internet; `start.bat` only starts the local editor.
</details>

<details>
<summary><b>⏳ The first start takes longer</b></summary>

When Node.js 18+ is not on the computer, `start.bat` downloads a portable Node.js (about 30 MB) into this folder's `runtime` folder and checks it against the official checksum. Nothing is installed on the computer. Later starts are instant.
</details>

<details>
<summary><b>🌐 The browser did not open</b></summary>

Copy the address shown in the black window (usually `http://127.0.0.1:4173/`) into Chrome or Edge. If port 4173 is taken, the window shows the next free port it used.
</details>

<details>
<summary><b>💾 Keeping your work</b></summary>

Projects are saved automatically in this browser only. To keep a project or send it to someone, use **File → Export** and save the file; **File → Import** opens it again on any computer.
</details>

### macOS / Linux

Install [Node.js](https://nodejs.org) 18 or newer, then run `./start.sh` in the unzipped folder.

### Options

| Command | What it does |
|---|---|
| `start.bat --port 5500` | Start on another port |
| `start.bat --lan` | Also open it to other computers on your network (the window lists the addresses) |

On a network address, the browser turns off a few features (keeping imported media across reloads, the clipboard). Each person gets everything when they run it on their own computer.

## ✨ What you can do

| | | |
|:---:|:---:|:---:|
| 🎞️ **Keyframe animation**<br><sub>Position, rotation, scale, opacity, Trim Path; bezier easing per segment; play forward or in reverse</sub> | 🎭 **Masks & Track Matte**<br><sub>Draw masks on the canvas, cut holes, use any layer as a matte</sub> | ✏️ **Vector paths**<br><sub>Pen tool, editable paths, corner ↔ smooth points with handles</sub> |
| 📈 **Motion curves**<br><sub>Curve editor, value and speed graphs, presets, paste CSS easing</sub> | 🧩 **Layers & groups**<br><sub>Parenting, locks, Boolean operations, Shape to Path</sub> | 📡 **Broadcast mode**<br><sub>A live director panel that plays sequences with IN/OUT motion</sub> |
| 📦 **OGraf export**<br><sub>Web-standard broadcast graphics packages, checked per layer first; multi-step graphics from timeline step markers; every sequence in one package</sub> | 🖼️ **GIF, PNG & WebM**<br><sub>Frame-exact animated GIF, transparent PNG sequence or WebM video</sub> | 📱 **Any screen**<br><sub>Desktop, half-screen windows, tablets and phones</sub> |
| 🧲 **Layout modifiers**<br><sub>Auto Size, Text Box, Auto Follow, Look At, Justify, Repeater: lower thirds that fit their text</sub> | 🎚️ **Keyed mattes**<br><sub>Track Matte feather, strength and gradient angle keyframed like any property</sub> | 🧰 **Ready-made graphics**<br><sub>New from Template: lower third, corner bug, scoreboard, title card</sub> |
| 🛤️ **Motion paths**<br><sub>A layer follows a drawn path and turns with the direction of travel; a keyed path shows on the stage, drag a key to move it</sub> | ✨ **Layer effects**<br><sub>Drop shadow, glow, blur and blend modes, in the editor and in every export</sub> | 🔷 **Shape keyframes**<br><sub>Key a path's outline and it morphs between keys</sub> |
| 🎛️ **Operator controls**<br><sub>Counters, toggles, swappable images and presets an operator changes live in the OGraf graphic</sub> | 🎥 **Video layers**<br><sub>A video file or link plays on the stage and follows the timeline</sub> | 🕘 **Named history**<br><sub>Every undo step listed by name; jump back to any of them</sub> |

## 🎬 Made with Keyframe Studio

Every clip below is a Keyframe Studio scene, exported by the editor's own GIF exporter. The first four are the ready-made graphics behind **File → New from Template…**.

<table>
<tr>
<td width="33%"><img src="docs/gallery/lower-third.gif" alt="A lower third sliding in: a name and a role on a dark bar with a red accent"><br><sub><b>Lower third</b>: a name and a role that slide in.</sub></td>
<td width="33%"><img src="docs/gallery/title-card.gif" alt="A centred title with an underline and a subtitle fading in"><br><sub><b>Title card</b>: a title, an underline and a subtitle.</sub></td>
<td width="33%"><img src="docs/gallery/scoreboard.gif" alt="A compact scoreboard in the top left corner: HOME 2, 1 AWAY"><br><sub><b>Scoreboard</b>: two teams and a score.</sub></td>
</tr>
<tr>
<td><img src="docs/gallery/corner-bug.gif" alt="A LIVE bug with a red dot in the top right corner"><br><sub><b>Corner bug</b>: a LIVE badge.</sub></td>
<td><img src="docs/gallery/motion-path.gif" alt="A glowing dart following a curved path and turning with it"><br><sub><b>Motion path</b>: a glowing layer follows a curve.</sub></td>
<td><img src="docs/gallery/shape-morph.gif" alt="A glowing star that morphs into a round badge and back"><br><sub><b>Shape keyframes</b>: one outline, a star and a badge.</sub></td>
</tr>
</table>

## 📸 A look inside

<table>
<tr>
<td width="50%"><img src="docs/editor.png" alt="The editor: stage, layers, Inspector and timeline with keyframes"><br><sub><b>The editor</b>: stage, layer list, Inspector and a timeline with keyframes.</sub></td>
<td width="50%"><img src="docs/masks.png" alt="Editing a mask on the canvas with bezier handles"><br><sub><b>Masks</b>: edited right on the canvas, with bezier handles.</sub></td>
</tr>
<tr>
<td><img src="docs/curves.png" alt="The Motion Curve Editor with an overshoot curve"><br><sub><b>Motion Curve Editor</b>: drag the handles or pick a preset.</sub></td>
<td><img src="docs/broadcast.png" alt="Broadcast mode with the live director panel"><br><sub><b>Broadcast mode</b>: play sequences live from the director panel.</sub></td>
</tr>
</table>

<p align="center"><img src="docs/phone.png" alt="Keyframe Studio on a phone-sized screen" width="240"><br><sub>📱 The same editor on a phone.</sub></p>

## ⌨️ Handy keys

| Key | Does |
|---|---|
| <kbd>Space</kbd> | Play / pause |
| <kbd>Shift</kbd> + <kbd>Space</kbd> | Play in reverse |
| <kbd>K</kbd> | Keyframe the selected layers' transform at the playhead |
| <kbd>Ctrl</kbd> + <kbd>←</kbd> / <kbd>→</kbd> | Previous / next keyframe |
| <kbd>Ctrl</kbd> + <kbd>Z</kbd> / <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>Z</kbd> | Undo / redo |
| <kbd>?</kbd> | Every shortcut (also **Help → Keyboard Shortcuts**) |

## 📁 What is in the folder

| File | What it is |
|---|---|
| `start.bat` / `start.sh` | Starts the editor (Windows / macOS and Linux) |
| `server.mjs` | A small local server with no dependencies; it only serves the `app` folder on your computer |
| `app/` | The editor itself, already built |
| `tools/get-node.ps1` | Downloads a checksum-verified portable Node.js when the computer has none |
| `runtime/` | Created on first start only if Node.js had to be downloaded; delete it any time |

## 🐞 Reporting a problem

Open an [issue](../../issues) and include what you did, what you expected and what happened. A screenshot or the exported project file helps a lot.

## 🧭 About

Keyframe Studio is an **independent prototype** built from scratch during an internship. It explores how much 2D motion design can be done in a lightweight browser workflow before reaching for heavier real-time graphics tools. It is not a production integration of any broadcast system.

Released under the [MIT License](LICENSE) © 2026 ErtugrulAK.
