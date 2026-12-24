# WordPress posts are opt-in

WordPress's installer writes a "Hello world!" post, and WordPress always has posts, categories and tags. An app that
only declared Notes still had a public post, a posts feed and a sitemap entry for it. We had been hiding these one
surface at a time.

Posts are now on when the app exports `extend("posts")` or reads `db.posts`, which the compiler already records.
Otherwise the site has none: no address, feed, sitemap entry, screen or REST route. `extend()` stays as it is, since
it also covers pages and users and is in 1.0.

## Sites that already have posts

The first deploy of this version looks for a post besides the installer's untouched one, in the trash too, and saves the
answer under the deploy lock. With one, posts stay on. The answer is saved because a plugin can write a post later, and
that must not publish a blog. An app that declares posts and later stops is asked again. Until a site has decided,
everything stays on.

An app that ran before this version also keeps `/users` and `/menus` in SpacePress's API, since something outside
the app may call them. A new site has `/users` when the app declares or reads users, and `/menus` where a theme or
plugin registers a menu location, which a separate front end needs. The Users screen always stays: it is how an
administrator adds an editor.

## The installer's post

It counts as no post while nobody has saved it. Pages, lists, feeds and the API leave it out, and core's REST route
still returns it by ID to someone who wants to edit or delete it. We delete nothing.

## Costs

WordPress keeps the `post` type registered, because core and plugins expect it, so a plugin's own SQL can still find
hidden posts. A site installed in another language may not be recognized as untouched and then keeps posts on. That is
the safe mistake: showing a sample does less harm than hiding someone's writing.
