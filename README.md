# morepriyam.com

My personal site: what I've built, with the measurements and links behind it.

- `/` home: short and long bio, selected work, experience
- `/work/pulse-editor`: Swift and Kotlin video engine for React Native, with benchmark charts
- `/writing/uploads`: why uploads crawled behind our proxy, with an interactive HTTP/2 flow-control figure
- `/work/pulse`: Pulse and PulseVault, my M.S. thesis
- `/resume.pdf`: one-page resume

Built with Next.js 15 (App Router, all pages static), plain CSS and Golos Text. Light and dark follow the system, with a control in the footer. The share image is drawn by `app/opengraph-image.tsx`.

```sh
npm install
npm run dev
```

Screens in `media/` are my own captures of Pulse. The demo footage in them is *Big Buck Bunny* (Blender Foundation, CC BY 3.0).
