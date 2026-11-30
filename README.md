<div align="center">

# Keyframe Studio

**A 2D keyframe and motion-design editor that runs in your browser,<br>with OGraf broadcast-graphics export.**

<img src="docs/demo.gif" alt="An animated lower third, a masked landscape and a spinning star, made in Keyframe Studio" width="720">

</div>

This repository holds the **ready-to-run build** of the editor. Download it and start it. There is nothing to compile and no packages to install.

## Start it (Windows)

1. Click **Code → Download ZIP** at the top of this page, or download the zip from **[Releases](../../releases/latest)**.
2. Unzip it anywhere.
3. Double-click **`start.bat`**.

The browser opens the editor at **http://127.0.0.1:4173/**. Keep the black window open while you use it; close it to stop the editor.

- If Node.js 18 or newer is already on the computer, `start.bat` uses it.
- If not, the first start downloads a portable Node.js (about 30 MB) into this folder's `runtime` folder and checks it against the official checksum. Nothing is installed on the computer and no admin rights are needed.
- If port 4173 is taken, the next free port is used. The window shows the address.

**macOS / Linux:** install [Node.js](https://nodejs.org) 18 or newer, then run `./start.sh`.

### Options

| Command | What it does |
|---|---|
| `start.bat --port 5500` | Start on another port |
| `start.bat --lan` | Also open it to other computers on your network (the window lists the addresses) |

On a network address, the browser turns off a few features (keeping imported media across reloads, the clipboard). Each person gets everything when they run it on their own computer.

## What you can do

<img src="docs/editor.png" alt="The editor: stage, layer list, Inspector and a timeline with keyframes" width="100%">

- Shapes, pen paths, text, images and video, with masks and track mattes
- Keyframes with easing curves, shape (path) keyframes and motion paths
- Ready-made templates: lower third, title card, scoreboard, corner bug
- Export to **OGraf** packages for broadcast graphics, to GIF, and to JSON projects
- Your work is saved in the browser automatically; **File → Export** saves it as a file

## Reporting a problem

Open an [issue](../../issues) and include what you did, what you expected and what happened. A screenshot or the exported project file helps a lot.

## About

Keyframe Studio is an independent prototype built from scratch during an internship. It is not a production integration of any broadcast system. Released under the [MIT License](LICENSE).
