<div align="center">

# Keyframe Studio

**A 2D keyframe and motion-design editor that runs in your browser,<br>with OGraf broadcast-graphics export.**

<img src="docs/demo.gif" alt="An animated lower third, a masked landscape and a spinning star, made in Keyframe Studio" width="720">

</div>

This repository holds the **ready-to-run build** of the editor. Download it and start it. There is nothing to compile and no packages to install.

## Quick start (Windows, about 1 minute)

| Step | What to do | What you should see |
|---|---|---|
| **1. Download** | Open **[Releases → latest](../../releases/latest)** and click the file **`keyframe-studio-….zip`** under *Assets*. | A zip of about 2 MB in your Downloads folder. |
| **2. Unzip** | Right-click the zip → **Extract All…** → **Extract**. | A folder that contains **`keyframe-studio`**. Do not run anything from inside the zip itself. |
| **3. Start** | Open the **`keyframe-studio`** folder and double-click **`start.bat`**. | A black window opens, then the editor opens in your browser at **http://127.0.0.1:4173/**. |
| **4. Use it** | Leave the black window open while you work. | The editor runs as long as that window is open. |
| **5. Stop** | Close the black window. | The editor stops. Your work is kept in the browser for next time. |

**If Windows shows a warning** ("Windows protected your PC" or "Open File – Security Warning"): click **More info → Run anyway**, or **Run**. Windows shows this for scripts downloaded from the internet; `start.bat` only starts the local editor.

**The first start may take a little longer** when Node.js 18+ is not on the computer: it downloads a portable Node.js (about 30 MB) into this folder's `runtime` folder and checks it against the official checksum. Nothing is installed on the computer and no admin rights are needed. Later starts are instant.

**The browser did not open?** Copy the address shown in the black window (usually `http://127.0.0.1:4173/`) into Chrome or Edge. If port 4173 is taken, the window shows the next free port it used.

**Keep your work:** projects are saved automatically in this browser only. To keep a project or send it to someone, use **File → Export** and save the file.

**macOS / Linux:** install [Node.js](https://nodejs.org) 18 or newer, then run `./start.sh` in the unzipped folder.

<details>
<summary><b>Türkçe hızlı başlangıç</b></summary>

1. **[Releases → latest](../../releases/latest)** sayfasında *Assets* altındaki **`keyframe-studio-….zip`** dosyasını indir.
2. Zip'e sağ tıkla → **Tümünü ayıkla** → **Ayıkla**. Zip'in içinden çalıştırma, önce çıkar.
3. Çıkan klasörün içindeki **`keyframe-studio`** klasöründe **`start.bat`**'a çift tıkla. Editör tarayıcıda **http://127.0.0.1:4173/** adresinde açılır.
4. Çalışırken siyah pencereyi açık bırak; kapatınca editör durur.

- Windows uyarı verirse (**"Windows bilgisayarınızı korudu"** ya da **"Güvenlik uyarısı"**): **Ek bilgi → Yine de çalıştır** ya da **Çalıştır**.
- Bilgisayarda Node.js yoksa ilk açılış biraz sürer (yaklaşık 30 MB taşınabilir Node indirilir, kurulum ve yönetici izni gerekmez).
- Tarayıcı açılmazsa siyah penceredeki adresi Chrome ya da Edge'e yapıştır.
- Çalışmaların sadece bu tarayıcıda saklanır. Saklamak ya da birine göndermek için **File → Export** ile dosyaya kaydet.

</details>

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
