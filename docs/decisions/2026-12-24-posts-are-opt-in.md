# WordPress posts are opt-in on new sites

WordPress installs with a published "Hello world!" post, so an app that only declared Notes still had a public post, a
posts feed and a Posts screen.

On the app's first deploy to a site without posts of its own, SpacePress makes that post a draft and records in one
option that posts are opt-in there. While the app doesn't use posts, the `post` type is registered with
`public => false`. WordPress then leaves it out of its screens, REST API, search and sitemaps. It still answers a
post's address and the posts feed, so the main query drops posts too.

Existing sites are left alone. Switching posts off there needs a special case for each surface, host and upgrade path.

A site whose "Hello world!" isn't WordPress's single-site English text, such as a new site of a network, keeps posts on.

Categories, tags, users and menus are unchanged. `/openapi.json` still describes `/posts` on a site that has them off.
