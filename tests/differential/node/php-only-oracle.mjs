import assert from "node:assert/strict";

// The cases where PHP deliberately differs from Node: each one's [Node result, compiled result].
const phpOnly = {
  phpOnlyPbkdf2WorkCap: ["accepted", "RangeError:ERR_OUT_OF_RANGE"],
  phpOnlyZlibOutputCap: ["no error", "RangeError:ERR_BUFFER_TOO_LARGE"],
  phpOnlyGcmCipherReturnsCiphertextAtFinal: [[8, 0], [0, 8]],
  phpOnlyCipherDoesNotReleaseUnauthenticatedBytes: [[64, "Error:undefined"], [0, "Error:undefined"]],
};

export function inputFor() {
  return {};
}

export function check(name, _input, expected, actual) {
  if (Object.hasOwn(phpOnly, name)) {
    assert.deepEqual([expected, actual], phpOnly[name]);
    return;
  }
  assert.deepEqual(actual, expected);
}
