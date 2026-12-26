import { f, files, mutation, table } from "spacepress";
import { HttpError } from "spacepress/server";

export const clips = files({ accept: ["text/plain"], maxBytes: 20_000_000, access: { read: "anyone", create: "anyone", delete: "admin" } });

export const reports = table({ title: f.text(), attachment: f.file(clips).optional(), pages: f.integer() }, { access: { read: "anyone", create: "editor" } });

export const submitReport = mutation(
  { access: "anyone", rateLimit: false, input: { title: f.text().min(3), attachment: f.upload(clips).optional(), pages: f.repeater({ scan: f.upload(clips) }).optional() } },
  async ({ db }, { title, attachment, pages }) => {
    const report = await db.system.reports.create({ title, attachment, pages: pages?.length ?? 0 });
    // The upload is stored whatever happens here.
    if (title === "refused") throw new HttpError(409, "refused", "Choose another title.", "/title");
    return { id: report.id, attachment: attachment ?? null, pages: (pages ?? []).map((page) => page.scan) };
  },
);
