# blog

This is the blog that powers `heymousa.dev`, built on
[next.js](https://nextjs.org/) and MDX, and
deployed to [Netlify](https://www.netlify.com).

## How to run

First, install [Node.js](https://nodejs.org/) 22 and the dependencies:

```bash
npm install
```

### Development

```bash
npm run dev
```

Then open [localhost:3000](http://localhost:3000).

### Deployment

#### Staging

Open a pull request into `develop`. Netlify builds a deploy preview for it.

#### Production

Merge `develop` into `main`. Netlify deploys `main` to `heymousa.dev`.

## Architecture

### Pages

Every page is an MDX file at `app/<route>/page.mdx`. It can import
React components, and images from `public/images/`.

The styles for Markdown elements (headings, paragraphs, links) are
in `mdx-components.tsx`.

## Credits

Inspired by [rauchg/blog](https://github.com/rauchg/blog) by
[Guillermo Rauch](https://rauchg.com).

## License

The code is [MIT](LICENSE) licensed. The writing (the `.mdx` pages in
`app/`) and the images (`public/images/` and `app/icon.png`) are
© Muhamad Ali Mousa, all rights reserved.
