This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://127.0.0.1:3000](http://127.0.0.1:3000) (or the port shown) with your browser to see the result.

### Troubleshooting

**"Unable to acquire lock" or "port 3000 in use"**  
Run `npm run dev:kill` then `npm run dev`, or use `npm run dev:restart` to clear the lock and restart the dev server.

**"EMFILE: too many open files" warnings (macOS)**  
These are non-fatal warnings from the file watcher. The dev server includes an automatic fix via `scripts/dev.sh` that attempts to raise the file descriptor limit. If warnings persist, you can manually increase the limit by running:

```bash
ulimit -n 10240
npm run dev:internal
```

Or add to your shell profile (`~/.zshrc` or `~/.bash_profile`):

```bash
ulimit -n 10240
```

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Poppins](https://fonts.google.com/specimen/Poppins) from Google Fonts.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
