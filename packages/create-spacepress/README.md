# `create-spacepress`

Scaffold a ready-to-run **SpacePress** (`spacepress.dev`) project with TypeScript schemas, sample Markdown content, server-rendered TSX pages, a form backed by a mutation, and coding-agent setup — running on local WordPress with zero Docker or Rust setup.

## Requirements

- **Node.js 22+** and npm

## Usage

```bash
npm create spacepress@latest my-app
cd my-app
npm run dev
```

Pass `-- --no-install` to create the directory without running `npm install`:

```bash
npm create spacepress@latest my-app -- --no-install
```

Existing destination directories are never overwritten.

## Import a Next.js or TanStack Start app

In the app's own folder, with a clean Git tree and its dependencies installed:

```bash
npx create-spacepress@latest --import
```

It converts the app in place, compiles the result before writing it, and lists what to check. An app it can't convert is left as it was, with the file and reason for each problem. Every file it replaces or removes is copied to `.spacepress-import-backup/`, and `--undo-import` puts them back. The last step runs your package manager's normal install, package scripts included. `--no-install` skips it. Options: `--dry-run`, `--no-install`, `--allow-dirty`, `--json`. `--dry-run` changes nothing in your project, but like an import it runs the app's own Sass and MDX packages, so use it on code you trust.

What converts, and what needs your changes first: [Import a Next.js or TanStack Start app](https://spacepress.dev/docs/getting-started/installation#import-a-nextjs-or-tanstack-start-app).

## Documentation & License

- [Quick Start](https://spacepress.dev/quick-start) · [Installation & Setup](https://spacepress.dev/docs/getting-started/installation)
- License: MIT
