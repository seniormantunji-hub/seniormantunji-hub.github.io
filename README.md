# Somoye Olatunji: Portfolio

Static site (HTML, CSS, vanilla JS). No build step. Open `index.html` in a browser to preview.

## Swap in your own files
Keep the same file names in `/assets` and the site picks them up automatically:

| File | What it is | Suggested size |
|---|---|---|
| `profile.png` | Your photo (hero) | 800×1000, portrait |
| `og-image.png` | Link preview image (WhatsApp, X, LinkedIn) | 1200×630 |
| `favicon.png` | Browser tab icon | 64×64 |
| `voice-1.mp3` … `voice-4.mp3` | Voice over demos | MP3, 30–90 seconds each |

Need more demos? Copy a `<figure class="demo">` block in `index.html` and point it to `voice-5.mp3`.

## Fill in the blanks
Search `index.html` for `[EDIT]`: dates, stats, testimonials, project titles and your live URL.

## Deploy updates
```bash
git add -A && git commit -m "Update content" && git push
```
GitHub Pages rebuilds within about a minute.
