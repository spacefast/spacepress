"use client";
import { useState } from "react";
import { uploadFile } from "spacepress/react";

/** Its click loads the client, and changes the options while that loads. */
export function Attach() {
  const [name, setName] = useState("");
  const attach = async () => {
    const options = { filename: "as-called.txt" };
    const upload = uploadFile("clips", new Blob(["an island's file"], { type: "text/plain" }), options);
    options.filename = "changed-later.txt";
    const saved = await upload;
    setName(saved.filename);
  };
  return <button onClick={attach}>Attach {name}</button>;
}
