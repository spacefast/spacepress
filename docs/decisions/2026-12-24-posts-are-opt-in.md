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
that must not publish a blog. An app that declares posts and later stops is asked again, also when a host rolled back
to it without a deploy: a post saved while posts are declared marks an earlier "off" to be asked again. A build that is
only being prepared never changes the live one. An upgrade with an unchanged
schema only saves the answer and runs no migration. Until a site has decided,
everything stays on.

An app that ran before this version also keeps `/users` and `/menus` in SpacePress's API, since something outside
the app may call them. A new site has `/users` when the app declares or reads users, and `/menus` where a theme or
plugin registers a menu location, which a separate front end needs. The Users screen always stays: it is how an
administrator adds an editor.

## The installer's post

It counts as no post while nobody has saved it or synced it to a file. Pages, lists, feeds and the API leave it out, and
core's REST route returns it by ID only to someone who may edit it. We delete nothing.

Categories and tags stay where another post type uses them. A plugin's own feeds and searches are not affected.

## Costs

WordPress keeps the `post` type registered, because core and plugins expect it, so a plugin's own SQL can still find
hidden posts. A site installed in another language may not be recognized as untouched and then keeps posts on. That is
the safe mistake: showing a sample does less harm than hiding someone's writing.

A rollback to 1.0 can't mark the answer, so posts written there are hidden after the next upgrade, and `spacepress doctor`
reports them. The same goes for a post written on a managed host after it prepared a build without posts and before that
build went live: it shows again after the next deploy of a new build. While posts are off, a Categories block still links to archives that answer 404, and core's REST API refuses
a visitor files attached to a hidden post.
