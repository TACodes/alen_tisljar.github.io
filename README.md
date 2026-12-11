# Alen Tišljar · Software Developer

My CV as a tiny retro 16-bit RPG with synthwave colours. Press Enter (or click **View my CV**), then walk down a street in Zagreb at dusk: each building is a part of my CV. A plain PDF version is one click away.

**▶ [View it live](https://tacodes.github.io/alen_tisljar.github.io/)**

![Title screen: pixel-art Zagreb skyline at sunset with a "View my CV" button](assets/img/screenshot-title.png)

![The game: the hero on a cobbled street in front of the Training Dojo, between Alen's house and the Adventurers' Guild, with a dialog box underneath](assets/img/screenshot-game.png)

## How to play

Just keep pressing **Enter**: the hero walks to the next place and goes inside. After the save point you start again from the beginning.

| Key | Does |
| --- | --- |
| Enter | Next place |
| ← → | Walk |
| ↑ / Esc | Go inside / back to the street |

On a phone, use the on-screen A and ◀ ▶ buttons. You can also click or tap a building, the **NEXT** button in each window, or the section buttons under the street.

## What's inside

| Place | CV section | Shows |
| --- | --- | --- |
| Alen's house | STATUS | Who I am, where I work, how to reach me |
| Training dojo | SKILLS | Languages, abilities and everyday tools |
| Adventurers' guild | QUESTS | Work experience and side projects |
| Library | RECORDS | Education and certificates |
| Save point | SAVE CV | "Save your progress?" YES downloads the CV as a PDF, NO starts the walk again |

A link like `#quests` opens the game straight at that place.

## How it works

Plain HTML, CSS and JavaScript, with no framework and no build step. It's hosted on GitHub Pages.

- `assets/js/cv-data.js`: all CV content in one place. The page and the PDF are both built from it.
- `assets/js/scene.js`: the pixel-art title scene, drawn on a `<canvas>`.
- `assets/js/world.js`: the walkable street and its buildings, also on a `<canvas>`.
- `assets/js/sprite.js`: the hero sprite, shared by both scenes.
- `assets/js/game.js`: walking, keyboard/touch/mouse input, the place windows and the typewriter dialog box.
- `tools/build-cv-pdf.sh`: regenerates `assets/pdf/Alen_Tisljar_CV.pdf` (a real text PDF) from `cv-data.js` using Node and WeasyPrint.

```sh
tools/build-cv-pdf.sh   # run after editing cv-data.js
tools/version-assets.sh # run after editing any CSS or JS
```

Animations respect `prefers-reduced-motion` (walking to a place is instant there), and the screen-reader text doesn't depend on the typewriter effect. The section buttons under the street make every part of the CV reachable without the game.
