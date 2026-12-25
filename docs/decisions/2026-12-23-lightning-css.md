# Bundle stylesheets with Lightning CSS

The compiler had its own CSS scanner and minifier. It refused `composes` and `:global`, left nesting as written for browsers that can't read it, and gave every module's `@keyframes` a name that another stylesheet could overwrite. Each fix would have been more CSS to maintain by hand.

`crates/spacepress-css` now does this work on Lightning CSS, the engine Vite uses. The crate knows nothing about routes or projects. Its caller finds files and names emitted ones, so another bundler in this repository or downstream can use the same code. It prints for the browsers Vite's default target names. `light-dark()` and `:dir()` stay as written, because Lightning CSS's versions ignore the page's `color-scheme` and `dir` attribute.

We don't run Lightning CSS's minifier over a stylesheet. It merges declarations and moves them, and some pages change: it folds `translate` into `transform`, and prints `font` after the `font-variant-numeric` it resets. The crate minifies each declaration alone, which adds the prefixes and leaves the order as written. The files are a few percent larger for it.

Class names keep the form `<file stem>_<class>`, so a rebuild doesn't rename what a site already styles. Lightning CSS's own naming depends on a hash of the path.

The Rust crate has no stable release, so its version is exact and an upgrade needs a read of its changes. It is MPL-2.0, as `cssparser` already was. It adds about 0.5 MB, compressed, to the browser compiler. It also asks for a random hash seed, which that compiler can't provide: `.cargo/config.toml` sets `getrandom_backend="custom"` and the crate returns a fixed one. A repository that builds the compiler for `wasm32-unknown-unknown` from our source archive needs the same setting.

The static exporter still finds `@font-face` rules with `oxc-css-parser`. It edits the original bytes, and Lightning CSS doesn't keep them.

Lightning CSS stops at CSS it can't read, and its error recovery also drops the valid declarations before it. Published stylesheets have such CSS, and their users can't edit them. `src/prepare.rs` therefore walks each file first, with the tokenizer Lightning CSS uses. It leaves out what browsers skip and warns with the place. It keeps what Lightning CSS can't read but a browser may, like `li::before::marker` or `(min-width:0\0)`, and puts the author's text back after printing. Custom properties, `@supports` conditions and numbers without a unit go the same way, because Lightning CSS changes what they mean. A local `@import` after other rules is inlined where it is, as the old bundler did. A remote one there never loads, so it is left out with a warning.

A few lines of CSS can become gigabytes: each `&` turns into the selector around it, a file can be imported again and again, and `composes` gives a class the names of every class it reaches. All of these take what they make beyond their input from one budget of 64 MB for the whole program (`src/budget.rs`). A large project doesn't use it up, because only repetition takes from it. The largest package we found, Vaadin Lumo, takes 2.2 MB. A build that needs more is refused with the place. Separate limits for each step came first, and each review found a way past them.

Two limits aren't about size. Brackets and imports more than 64 deep are refused, because Lightning CSS reads each level on the stack. A maths function with more than three levels is kept as written, because Lightning CSS reads the inside of one again for each type it could have, and the time doubles with each level. It also panics for a percentage beside a plain number, as in `scale: calc(1 + 50%)`, so such a value is kept as written too.

A plugin's approved browser entry is a hash that covers its stylesheets as built. This changes their bytes, so a plugin whose island imports CSS needs its `plugins.lock.json` entry approved again after the upgrade.
