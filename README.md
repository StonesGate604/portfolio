# Portfolio

Zekai Wang's portfolio: a physics-driven cover, a filterable index, thirteen project pages, an archive that lists every work, and an about page. The left column stays in place while the right one scrolls.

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
| Home introduction, About page, email, résumés | `js/about.js` |
| Footer | `foot` in `js/app.js` |
| Colours, type, layout | `css/site.css` |
| Cover animation (gravity, bounce, trail, timing) | constants at the top of `js/cover.js` |
| Dot-to-page transition | `enter` and `leave` in `js/app.js` |

When you add a picture to `assets/img`, also add its width and height to `js/sizes.js`.

## Links

- `/` cover, then the site
- `/#home` introduction, selected projects, a few works from the archive
- `/#projects` all projects
- `/#uiux`, `/#industrial`, `/#installation` filtered index, skipping the cover (`/uiux/` and `/industrial/` also work)
- `/#tabletop-os`, `/#robocam`, ... one project
- `/#archive` the full list; `/#archive/rain`, ... one work
- `/#about`

## Libraries

[three.js](https://threejs.org) 0.170.0 and [cannon-es](https://github.com/pmndrs/cannon-es) 0.20.0, both MIT, in `vendor/`. Open Sans from Google Fonts.
