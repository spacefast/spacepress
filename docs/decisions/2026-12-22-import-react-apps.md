# Import Next.js and TanStack Start apps with one command

`npx create-spacepress --import` converts an app in place. It follows Codemod's `next-to-tanstack-start`: a program with no model call, which plans every change first, writes nothing when it can't finish, and names the file and reason. The code is our own. Their codemod runs on their engine and writes TanStack Start, so only the approach carries over.

It ships in `create-spacepress` because that package is already on npm. The command still needs a release after 1.0.1: that compiler can't bundle fonts the import uses or load a page's `.client.ts` files. `spacepress-migrate` stays the importer for content systems and isn't published.

The project changes in one step. Every file the import replaces or removes is copied into the project first, because a clean `git status` says nothing about ignored files. A failed write or Ctrl+C puts them back, and `--undo-import` does the same later. Paths outside the project and symbolic links are refused.

The compiler decides what works. The importer writes the plan to a temporary copy and runs `spacepress check` there. Anything the compiler refuses is reported against the original file, and the project stays as it was.

A Next.js server file never moves to the browser, even when that would make it work: its contents were never public. TanStack Start already sends its components to the browser, so there a component PHP can't run may become an island. It must not reach an async function, a server module, a data file or a private variable.

Server code compiles to PHP. Browser components reach the first HTML by the means SpacePress already has. The build renders an island whose props are fixed. A component that needs only `useState`, `useEffect` and `useRef` is handed to the Interactivity API compiler when its props come from the request, so PHP prints it. The importer tries that first and falls back to a React island when the compiler refuses. An island that needs full React and request data is still missing from the HTML until its JavaScript runs, and the report names it.

Next.js already sent every Pages Router component to the browser, so those pages stay React, one island per page. Their loaders must not follow. `getStaticProps` runs in Node before each build and its answer is written into the page, which lets the build render the page to HTML and lets the loader use any npm package. The cost is that `revalidate` stops working and paths outside `getStaticPaths` answer 404. `getServerSideProps` and API handlers run per request, so they become plain JavaScript that compiles to PHP, with their types cut out.

In Node, a file's own code runs when it is first imported, and apps rely on that for settings, clients and checks. PHP has no such moment. So each server file becomes one function that runs that code from top to bottom, after the files it imports, once per request, and keeps its values in one object. An earlier version turned single constants into functions instead. Two reviews found uses it had missed, where a flag that was off read as on, so the importer now converts files whole.

What a name refers to comes from Babel's scope analysis, and types are erased by Node's own stripper. Next.js calls `getInitialProps` on whatever a page exports, so the importer follows that component through every wrapper to its function and refuses what it can't follow. A test runs about 40 handlers as written and as converted, and compares the answers.

React contexts often wrap a whole page. Islands were separate React roots, which cut those off. The island runtime now renders an island inside another one's children through the outer root. A bundler setting couldn't do this, because the pieces are only put together in the page.

Browser code whose types SpacePress's stricter check refuses gets `// @ts-nocheck`. It ran before the import with the same types. The importer also bundles the browser code in its temporary copy, because an app that type-checks can still fail to build.

Middleware, layout guards, server function middleware and `next.config` options that change requests stop the import. Fixed redirects and rewrites between the app's own pages are the exception: each becomes a page. Dropping one could publish a page that used to be private. So does code that runs when a file loads, a package that decides on the server who sees its children, and a layout that can redirect, throw or leave out its children. SpacePress protects pages with `export const access`, so a check written as layout code has to become an access rule. The importer doesn't guess an access rule for a server action either.

Node also kept values from one request to the next. PHP forgets them, so a rate limit or a used-code list held in memory would quietly stop working. The importer works out which objects each expression in the server code can hold, and whether each was made while files load or for one request. Request code that changes one from loading is refused. A value made once, such as a database connection, is fine when three things hold: neither the request nor the time has a part in making it, making it does nothing else anyone could notice, and nobody can look before it is made. A time from loading that is later compared with the clock is refused as well. When an app is too tangled to follow within a fixed amount of work, the import is refused.

Next.js's build cuts branches that only a server takes, whatever form the test has. SpacePress's own browser build now does this for every app: it treats `typeof window` as known, except in workers. Tests that ask through a function, an object or another file are settled by the importer.
