# Let a Start SPA choose its browser router

A Start SPA can nest layouts, check the session and load data before it shows a destination. Compiling each view independently would lose the shared React state that survives those transitions.

Both SPA imports turn the generated list of destinations into WordPress pages. Each page starts the same browser entry. With `--native-router`, the importer writes navigation code into the app and redirects shared components to that same module. With `--client-router`, the app keeps TanStack Router.

Keeping TanStack Router alone would preserve its full API but require that dependency in every converted SPA. The generated module covers fewer features and needs its own tests. Both modes require JavaScript for page content. Adding a destination requires updating the page and the browser tree together.
