# ruth-dm.co.uk

Ruth Dillon-Mansfield's personal site. Built with [Astro](https://astro.build) as a static site and hosted on Netlify.

## Writing a new post

1. Make a folder: `src/content/posts/<slug>/`.
2. Copy `docs/new-post-template.md` into it as `index.md` and fill in the details at the top.
3. Put the post's images in the same folder and refer to them as `./image.jpg`.
4. Commit and push. Netlify builds and publishes it, and its share image is made automatically.

The build checks every post's details. If a description is missing, a topic is misspelt or a date is wrong, the build stops and says which post and which field.

## Where things live

| What | Where |
|---|---|
| Posts | `src/content/posts/<slug>/index.md` |
| Code projects | `src/content/projects/<name>/index.md` |
| Search titles and descriptions for other pages | `src/data/pages.yml` |
| Categories, colours, "Currently wondering" questions, Popular list, ad unit | `src/data/site.ts` |
| Redirects (old URLs → new) | `public/_redirects` |
| Page designs | `src/pages/`, `src/components/` |
| Styles | `src/styles/global.css` (site), `src/styles/prose.css` (posts) |

## Commands

```sh
npm install
npm run dev      # local preview at http://localhost:4321
npm run build    # build the site into dist/
npm run seo      # after a build: writes reports/seo.md, every page's title, description and any problems
```

## Notes

- Staging and deploy previews are automatically noindexed and run no analytics or ads. Only the production build on ruth-dm.co.uk is indexed and tracked.
- Older post images that live on Cloudinary stay there, served through Cloudinary's automatic resizing.
- `public/sw.js` removes the old Gatsby site's offline cache from returning visitors' browsers. Keep it until at least mid-2027.
