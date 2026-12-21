# G0746: Kinetic Catoptric

A single-screen 2D HTML5 Canvas horror/puzzle game built with vanilla HTML, CSS and JavaScript modules. No framework or game engine is required.

## Run in VS Code
1. Extract `G0746_Kinetic_Catoptric.zip`.
2. Open the extracted `G0746_Kinetic_Catoptric` folder in VS Code.
3. Install the **Live Server** extension if it is not already installed.
4. Right-click `index.html` and choose **Open with Live Server**.

You can also run a local server from the project folder:
```bash
python -m http.server 5500
```
Then open `http://localhost:5500` in your browser.

## Controls
- Left / Right Arrow: tilt the reflector.
- W / Up Arrow: build crank momentum.
- S / Down Arrow: reduce momentum.
- Space: rotate mirror panels by 45 degrees.
- P: pause/resume.
- R: restart.
- Mouse: click and drag in the canvas to tilt the reflector.

## Levels
- Level 1 — The Quiet Array: controlled alignment tutorial.
- Level 2 — The Hollow Gale: gust lulls drain momentum and demand faster operation.

## Project structure
```text
G0746_Kinetic_Catoptric/
├── index.html
├── favicon.svg
├── README.md
├── .gitignore
├── css/
│   └── style.css
└── js/
    ├── main.js
    ├── game.js
    ├── input.js
    ├── levels.js
    ├── mechanics.js
    ├── renderer.js
    └── ui.js
```

## GitHub Pages
In the repository, open **Settings → Pages**, choose **Deploy from a branch**, select `main` and `/ (root)`, then save. Wait for deployment and open the URL shown there.
