# Somoye Olatunji: Portfolio

Static site (HTML, CSS, vanilla JS). No build step. Open `index.html` in a browser to preview.

## Swap in your Canva exports
Keep the same file names in `/assets` and the site picks them up automatically:

| File | What it is | Suggested size |
|---|---|---|
| `profile.png` | Your photo (hero) | 800×800, square |
| `og-image.png` | Link preview image (WhatsApp, X, LinkedIn) | 1200×630 |
| `favicon.png` | Browser tab icon | 64×64 |
| `work-1.mp4` … `work-4.mp4` | Motion graphics videos | 16:9, under 5 MB each |
| `work-1.png` … `work-4.png` | Cover frame shown before play | 1280×720 |

Need more projects? Copy a `<figure class="work">` block in `index.html` and point it to `work-5.mp4` / `work-5.png`.

## Fill in the blanks
Search `index.html` for `[EDIT]`: dates, stats, testimonials, project titles and your live URL.

## Deploy updates
```bash
git add -A && git commit -m "Update content" && git push
```
GitHub Pages rebuilds within about a minute.
