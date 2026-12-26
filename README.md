# Portfolio

Zekai Wang's portfolio: a physics-driven cover, a home page, a filterable project page, thirteen project pages and an about page.

No build step. Serve the folder and open it:

```
python3 -m http.server 8000
```

(Opening `index.html` by double-click does not work, because browsers block JavaScript modules from `file://`.)

## Where things are

| To change | Edit |
| --- | --- |
| Project text, pictures, tags, order | `js/projects.js` |
| Home introduction, About page, email, résumés | `js/about.js` |
| Footer | `foot` in `js/app.js` |
| Colours, type, layout | `css/site.css` |
| Cover animation (gravity, bounce, trail, timing) | constants at the top of `js/cover.js` |
| Dot-to-page transition | `enter` and `leave` in `js/app.js` |

When you add a picture to `assets/img`, also add its width and height to `js/sizes.js`.

## Links

- `/` cover, then the site
- `/#home` home page
- `/#work`, `/#uiux`, `/#industrial`, `/#installation` filtered projects, skipping the cover (`/uiux/` and `/industrial/` also work)
- `/#tabletop-os`, `/#robocam`, ... one project
- `/#about`

## Libraries

[three.js](https://threejs.org) 0.170.0 and [cannon-es](https://github.com/pmndrs/cannon-es) 0.20.0, both MIT, in `vendor/`. Open Sans from Google Fonts.
