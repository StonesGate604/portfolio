# Portfolio

Zekai Wang's portfolio: a physics-driven cover, twelve projects that can be filtered by tag, fifteen project pages, an archive of all other works, a gallery of posters and illustrations, and an about page. The left column stays in place while the right one scrolls.

No build step. Serve the folder and open it:

```
python3 -m http.server 8000
```

(Opening `index.html` by double-click does not work, because browsers block JavaScript modules from `file://`.)

## Where things are

| To change | Edit |
| --- | --- |
| Project text, pictures, tags, order | `js/projects.js` |
| Archive: smaller works, list labels, filters | `js/archive.js` |
| Gallery: posters and illustrations, their order and captions | `js/gallery.js` |
| Introduction beside the projects, About page, email, résumés | `js/about.js` |
| A work in code that runs in the page | its files in `play/`, and `run` in `js/archive.js`; start, stop and restart are in `js/sketch.js` |
| Footer | `foot` in `js/views.js` |
| Colours, type, layout | `css/site.css`; the Chinese type rules are the last block |
| Cover animation (gravity, bounce, trail, timing) | constants at the top of `js/cover.js` |
| Black box replay sounds (first visit is silent) | `js/cover-sound.js` and `assets/intro.wav`. Box impact, lid opening and dot landing follow the animation clock in `js/cover.js`. |
| Dot-to-page transition | `enter` and `leave` in `js/entrance.js` |
| Markup of a page or of a kind of figure | `js/views.js` |
| The orange dot in the menu and lists | `js/dot.js` |
| Click sound | `js/click-sound.js` and `assets/click.wav` |
| Which covers move, and how long each one takes | `js/card-motion.js` |
| The large picture over the Gallery | `js/viewer.js` |
| A new kind of page, or an old address that should lead somewhere else | `PAGES` and `locate` in `js/app.js` |
| A drawing or game with code of its own, fetched on one page only | `PARTS` in `js/app.js` |
| F’all’s playable cabinet: buttons, loading, when it stops | `js/fall.js`; the 3D cabinet and the Unity game are in `assets/fall/` |
| A “try it” button on a project page | `demo` in `js/projects.js`, with its own address and words in `js/zh.js` |
| RoboCam’s next version: who does what, the eyes, the clamp | `js/robocam.js` |
| RoboCam’s page: warm ground under drawings and models (`tile` in `at`), words beside a tall picture (`layout: 'plan aside'`) | the `.robo` rules in `css/site.css` |
| Stack Anyway’s two diagrams | `js/stack.js` |
| co-Stroke: the drawing at the top, papers, tables and diagram | `js/strokes.js`; the recorded strokes are in `js/strokes-data.js`. The prototype that runs in the page is `assets/costroke/index.html`, a copy of `ui-prototype/index.html` in the co-Stroke repository |
| Stages of the process in the list beside a page | `chapters`, as lists: the stage, then its parts |
| A case study page (Stack Anyway): title and facts on top, list of parts always beside it | `look: 'vfc wk case'`; `chapters` names the parts, `sub: true` makes a part belong to the one before it, `label`, `quote`, `decide` and `notes` are figures |
| A clear link to a longer story | `more` in `js/projects.js` |
| A place kept for work still to come (dashed box) | `slots` in `js/projects.js`; replace it with a picture or `steps` when the work is done |
| The VR Rehab Table’s small pin game and its charts | `js/pins.js`, `js/rehab.js` |
| Tabletop OS’s cover on hover (speed, pauses, size of the piece, colours) | constants at the top of `js/tabletop.js` |
| Stack Anyway’s cover on hover (when it leaps, comes back and hits, how far it draws back) | constants in `js/stack-mark.js` |
| Recoil of Reverse Slingshot’s cover on hover (rate of fire, push, muzzle climb) | `EVERY`, `push` and `climb` in `js/recoil.js` |

When you add a picture to `assets/img`, also add its width and height to `js/sizes.js`.

## Links

- `/` cover, then the site. The words of its sentence move, glow and respond (`js/words.js`)
- Two languages: the button top right switches between English (the default) and Chinese (`js/lang.js`). English text is in `js/projects.js`, `js/archive.js`, `js/gallery.js` and `js/about.js`, the Chinese text for it in `js/zh.js`; a text missing there shows in English. `?lang=zh` or `?lang=en` opens the site in that language.
- `/#projects` all projects
- `/#uiux`, `/#industrial`, `/#games`, ... projects with one tag, skipping the cover (`/uiux/`, `/industrial/` and `/creative/` also work)
- `/#tabletop-os`, `/#robocam`, ... one project
- `/#archive` the full list; `/#archive/rain`, ... one work
- `/#gallery` the wall of pictures; `/#gallery/samurai`, ... one picture, large
- `/#about`

## Libraries

[three.js](https://threejs.org) 0.170.0 and [cannon-es](https://github.com/pmndrs/cannon-es) 0.20.0, both MIT, and [p5.js](https://p5js.org) 1.11.11 with p5.sound, LGPL 2.1, in `vendor/`. Open Sans from Google Fonts. Chinese text is set in Noto Sans SC (OFL, `assets/fonts/`), cut down to the characters the site uses by `tools/zh-font.py`; run it again after adding a lot of Chinese text.
