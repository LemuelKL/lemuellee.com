# lemuellee.com

[![Netlify Status](https://api.netlify.com/api/v1/badges/45350a5c-bdf7-48e4-a2ca-26332fc3c7ae/deploy-status)](https://app.netlify.com/sites/lemuellee/deploys)

A personal homepage hung like a small gallery: public-domain paintings with short notes beside them, set in Fraunces and Instrument Sans, in light and dark. Built with Astro and Tailwind CSS. The CV at `/cv` prints to a two-page A4 PDF.

## Development

```sh
bun install
bun run dev     # http://localhost:4321
bun run lint    # type check and formatting
bun run build
```

Paintings and their captions live in `src/data/art.ts`, the CV in `src/data/cv.ts`.

## License

This template is open-source software licensed under the [BSD 3-Clause "New" or "Revised" License](https://github.com/LemuelKL/lemuellee.com/blob/main/LICENSE). Feel free to fork, modify, and use it in your projects.
