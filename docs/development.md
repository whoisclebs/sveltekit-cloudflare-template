# Development guide

## Set up

You need [Node.js 24](https://nodejs.org/) or later.

```sh
npm ci
npm run dev
```

## Checks

| Command | What it does |
| --- | --- |
| `npm run check` | Everything CI runs |
| `npm run format` | Format and apply the safe fixes of Biome |
| `npm test` | Tests only |
| `npm run preview` | Build and run in the Workers runtime |

Before opening a pull request, run them all:

```sh
npm run check
```

## Layout

| Path | What it is |
| --- | --- |
| `src/routes/` | Pages and their data |
| `src/lib/` | Code without a page, and its tests |
| `cloudflare.config.ts` | Cloudflare deploy and bindings |

## Releases

Maintainers do not edit versions by hand. After each merge, [Release Please](https://github.com/googleapis/release-please) updates a release pull request with the next version and the [changelog](../CHANGELOG.md), from the titles of the merged pull requests. Merging that pull request creates the tag and the GitHub release.

GitHub does not start CI by itself on a pull request opened by a workflow. When the release pull request asks for it, review the changes and choose **Approve workflows to run**.

Each push to `main` goes to Cloudflare Workers after CI passes, once you configure it:

1. Create the repository variable `CLOUDFLARE_ACCOUNT_ID`.
2. Create the repository secret `CLOUDFLARE_API_TOKEN`, with the permission to edit Workers.

Until then CI skips the job. To deploy from your machine, run `npx cf auth login` and `npm run deploy`.
