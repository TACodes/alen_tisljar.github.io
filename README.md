# Alen Tišljar · Software Developer

My CV as a retro 16-bit RPG title screen with synthwave colours. Press Enter (or click **View my CV**) and browse my experience through a game menu. A plain PDF version is one click away.

**▶ [View it live](https://tacodes.github.io/alen_tisljar.github.io/)**

![Title screen: pixel-art Zagreb skyline at sunset with a "View my CV" button](assets/img/screenshot-title.png)

![Game menu: Status, Skills, Quests, Side Quests, Items, Records and Save CV, with the Status panel and dialog box](assets/img/screenshot-menu.png)

## What's inside

| Menu | Shows |
| --- | --- |
| STATUS | Who I am, where I work, how to reach me |
| SKILLS | Languages, frameworks and what I use them for |
| QUESTS | Work experience |
| SIDE QUESTS | Personal and side projects |
| ITEMS | Everyday tools |
| RECORDS | Education and certificates |
| SAVE CV | Download the CV as a PDF |

## How it works

Plain HTML, CSS and JavaScript, with no framework and no build step. It's hosted on GitHub Pages.

- `assets/js/cv-data.js`: all CV content in one place. The page and the PDF are both built from it.
- `assets/js/scene.js`: the pixel-art scene, drawn on a `<canvas>`.
- `assets/js/game.js`: the menu, panels and typewriter dialog box. Keyboard friendly: ↑ ↓ and Enter.
- `tools/build-cv-pdf.sh`: regenerates `assets/pdf/Alen_Tisljar_CV.pdf` (a real text PDF) from `cv-data.js` using Node and WeasyPrint.

```sh
tools/build-cv-pdf.sh   # run after editing cv-data.js
```

Animations respect `prefers-reduced-motion`, and the screen-reader text doesn't depend on the typewriter effect.
