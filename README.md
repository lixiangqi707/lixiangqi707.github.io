# Xiangqi Li

[Academic homepage](https://lixiangqi707.github.io/) hosted on GitHub Pages.

The site uses static HTML, CSS and JavaScript. Run `python -m http.server 8000 --bind 127.0.0.1` in the repository root for a local preview.

## Updating the site

- Edit the biography, publications, news, education and honors in `index.html`.
- Each publication has a space-separated `data-topic` list. Use `multimodal` for multimodal models, `scene` for 3D vision and `continual` for continual learning. Combine topics when applicable. Link the figure to its full-size image.
- `style.css` controls the layout. `site.js` handles filtering, enlarged figures and the illustrated spatial reasoning demo. The demo pairs fixed questions with highlights over `assets/desk.svg`. All publications and links remain accessible without JavaScript.
- Publish by pushing to the Pages source branch, `main`.

## Credits

- Inter by the Inter Project Authors, distributed under the [SIL Open Font License](assets/inter-license.txt). The Latin variable webfont is from [Fontsource](https://fontsource.org/fonts/inter).
- Contact icons from [Lucide](https://lucide.dev/) and [Simple Icons](https://simpleicons.org/).
- Institutional marks from [ICT](https://ict.cas.cn/) and [HFUT](https://en.hfut.edu.cn/ABOUT_HFUT/Logo.htm).
- Research figures come from the publications and project pages linked alongside them.
