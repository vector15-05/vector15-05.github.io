# Portfolio

Source for [vector15-05.github.io](https://vector15-05.github.io), built with [Astro](https://astro.build).

```bash
npm install
npm run dev      # http://localhost:4321
npm run check    # type check
npm run build    # output in dist/
```

## Editing

| To change | Edit |
| --- | --- |
| Name, about text, links, email, experience, skills, smaller projects | `src/data/site.ts` |
| A project write-up | `src/content/projects/<project>.md` |
| A project's picture or demo | `src/components/ProjectVisual.astro` |
| Resume | Replace `public/resume.pdf` |
| Colours and type | `src/styles/global.css` |
| The torii background | `src/components/ToriiField.astro` |

To feature a new project, add a Markdown file to `src/content/projects/`, copy the fields at the top of an existing one. To give it a picture or demo, add one in `ProjectVisual.astro`.

## Publishing

Every push to `main` builds and deploys through `.github/workflows/deploy.yml`. In the repository's settings, Pages must use **GitHub Actions** as its source.
