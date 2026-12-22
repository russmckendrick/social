# Russ Social

[www.russ.social](https://www.russ.social/) is Russ McKendrick’s personal showcase, built with React 19, TypeScript, Vite and Tailwind CSS v4. See [DESIGN.md](DESIGN.md) for the Pulse Amplified layout, colour tokens and interactions.

## Development

```sh
pnpm install
pnpm run dev
pnpm run lint
pnpm run build
pnpm run preview
```

Both Vite servers and Cloudflare Pages use the same feed handler in `server/proxy.ts`. The production build requires the Pages Function in `functions/api/proxy.ts` for same-origin feed requests. Direct browser requests are a fallback where the upstream site supports them.

## Content

- Edit `src/config.ts` for the profile, social links, app dock, books, GitHub username and feed locations. Books are configured oldest first. Store app icons in `public/apps` or `public/site-icons`.
- `useMixedContent` loads the blog and record collection independently. The proxy's `view=shelf` response includes the total and the six newest releases. The ordinary proxy still returns the full feed.
- `useTunes` reads the weekly RSS feed and its namespaced artwork. `useGitHub` loads the profile and featured repositories. The contribution calendar uses `react-github-calendar`.
- Check keyboard focus, system and manually selected themes, reduced motion, and wide and narrow layouts after visual changes.

## Deployment

`pnpm run deploy` builds the site and deploys to Cloudflare Pages with Wrangler. The GitHub Actions deployment workflow is disabled.
