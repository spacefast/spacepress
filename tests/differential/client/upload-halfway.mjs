// An upload in parts that waits after its first part, while `meanwhile` runs in the same browser.
// Returns what became of it, and how many files of its name the site has.
export async function uploadHalfway(page, options, name, meanwhile = async () => {}) {
  const upload = page.evaluate(async ({ options, name }) => {
    const { createClient } = await import("/wp-content/plugins/spacepress-app-clients/sp/app/client/spacepress-client.js");
    const send = window.fetch;
    const goOn = new Promise((done) => (window.goOn = done));
    window.halfway = false;
    // Not by the test's own network hooks: a page behind a service worker sends nothing itself.
    window.fetch = async (input, init) => {
      if (Number(new Headers(init?.headers).get("upload-offset")) > 0) {
        window.halfway = true;
        await goOn;
      }
      return send(input, init);
    };
    try {
      return await createClient(options).files.clips.upload(new File([new Uint8Array(3 * 1024 * 1024).fill(97)], name))
        .then((file) => ({ size: file.size }), (e) => ({ status: e.status, code: e.code }));
    } finally {
      window.fetch = send;
    }
  }, { options, name });
  await Promise.race([page.waitForFunction(() => window.halfway), upload.then((early) => { throw new Error(`the upload never got halfway: ${JSON.stringify(early)}`); })]);
  await meanwhile();
  await page.evaluate(() => window.goOn());
  const result = await upload;
  const stored = await page.evaluate(async (name) => (await (await fetch(`/wp-json/test/v1/stored?${Math.random()}`)).json()).filter((file) => file.filename === name).length, name);
  return { ...result, stored };
}
