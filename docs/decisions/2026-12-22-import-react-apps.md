# Import Next.js and TanStack Start apps with one command

`npx create-spacepress --import` converts an app in place. It follows Codemod's `next-to-tanstack-start`: a program with no model call, which plans every change first, writes nothing when it can't finish, and names the file and reason. The code is our own. Their codemod runs on their engine and writes TanStack Start, so only the approach carries over.

It ships in `create-spacepress` because that package is already on npm and needs no compiler release. `spacepress-migrate` stays the importer for content systems and isn't published.

The compiler decides what works. The importer writes the plan to a temporary copy and runs `spacepress check` there. Anything the compiler refuses is reported against the original file, and the project stays as it was.

A Next.js server file never moves to the browser, even when that would make it work: its contents were never public. TanStack Start already sends its components to the browser, so there a component PHP can't run may become an island. It must not reach an async function, a server module, a data file or a private variable.

Server code compiles to PHP. Components that use hooks or handlers stay React islands and take their props as JSON. PHP can't render React, so an island whose props depend on the request is missing from the HTML until its JavaScript runs. The report names each one. This is the main cost for search engines and first paint, and the reason the importer keeps as much as it can on the server.

Middleware, layout guards, server function middleware and request-changing `next.config` options stop the import. Dropping one could publish a page that used to be private. So does code that runs when a file loads, a package that decides on the server who sees its children, and a layout that can redirect, throw or leave out its children. SpacePress protects pages with `export const access`, so a check written as layout code has to become an access rule. The importer doesn't guess an access rule for a server action either.
