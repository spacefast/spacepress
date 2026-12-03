// run.sh appends this to the frozen blog it copies to tests/wp/app/sp/blog/spacepress.config.ts: the
// WP suites' extra post hooks, declared in the file that declares `posts`, as `.on()` requires.
// Every post titled "Audit…" gets a comment naming the hook and the user that triggered it.
posts.on({
  async afterCreate({ row, user, db }) {
    if (row.title.startsWith("Audit")) {
      const who = user ? user.name : "nobody";
      await db.comments.create({ postId: row.id, name: "afterCreate", body: `by ${who}` });
    }
    if (row.title === "Explode") {
      throw new HttpError(500, "boom", "afterCreate exploded");
    }
  },
  async afterUpdate({ row, previous, db }) {
    if (row.title.startsWith("Audit")) {
      await db.comments.create({ postId: row.id, name: "afterUpdate", body: `${previous.title} -> ${row.title}` });
    }
  },
});
