import assert from "node:assert/strict";

// The cases where PHP deliberately differs from Node: each one's [Node result, compiled result].
const phpOnly = {
  phpOnlyPbkdf2WorkCap: ["accepted", "RangeError:ERR_OUT_OF_RANGE"],
  phpOnlyZlibOutputCap: ["no error", "RangeError:ERR_BUFFER_TOO_LARGE"],
  phpOnlyGcmCipherReturnsCiphertextAtFinal: [[8, 0], [0, 8]],
  phpOnlyCipherDoesNotReleaseUnauthenticatedBytes: [[64, "Error:undefined"], [0, "Error:undefined"]],
};

// Byte 9 of a gzip header names the system zlib was built for. Node's zlib says 19 on macOS and 3 (Unix) on Linux,
// and compiled PHP writes 3 everywhere. Which results are gzip, and how each is written as text.
const UNIX = 3;
const gzipped = { zlibFinishFlushModes: ["hex", [3, 7]], zlibRoundTrips: ["base64", [0, 1, 2]] };

/** Node's own results as Node on Unix gives them. What PHP gave is never changed. */
function onUnix(name, expected) {
  if (!Object.hasOwn(gzipped, name)) return expected;
  const [encoding, places] = gzipped[name];
  return expected.map((result, at) => {
    if (!places.includes(at)) return result;
    const bytes = Buffer.from(result, encoding);
    assert.equal(bytes.toString("hex", 0, 3), "1f8b08", `${name}[${at}] is gzip`);
    assert.equal(bytes[9], process.platform === "darwin" ? 19 : UNIX, `the system in Node's ${name}[${at}]`);
    bytes[9] = UNIX;
    return bytes.toString(encoding);
  });
}

export function inputFor() {
  return {};
}

export function check(name, _input, expected, actual) {
  if (Object.hasOwn(phpOnly, name)) {
    assert.deepEqual([expected, actual], phpOnly[name]);
    return;
  }
  assert.deepEqual(actual, onUnix(name, expected));
}
