import assert from "node:assert/strict";
import { createPrivateKey, createPublicKey, sign, verify, publicEncrypt, privateDecrypt, constants } from "node:crypto";
import { rsaPrivate, rsaPublic, ecPrivate, ec384Private, edPrivate } from "./fixtures.mjs";

const note = "SpacePress crypto parity \u{1F510}";
const data = Buffer.from(note);
const from64 = (data) => Buffer.from(data, "base64");
const pss = { key: rsaPrivate, padding: constants.RSA_PKCS1_PSS_PADDING };
const unsupported = { name: "Error", code: "ERR_OSSL_UNSUPPORTED" };

function encrypted(pem) {
  const write = (format, passphrase) => createPrivateKey(pem).export({ type: "pkcs8", cipher: "aes-256-cbc", format, passphrase });
  return { pem: write("pem", "secret"), der: write("der", "secret").toString("base64"), long: write("pem", "p".repeat(1024)), empty: write("pem", "") };
}

export function inputFor(name) {
  switch (name) {
    case "rsaCross":
      return { signature: sign("sha256", data, rsaPrivate).toString("base64") };
    case "ecCross":
      return {
        der256: sign("sha256", data, ecPrivate).toString("base64"),
        raw256: sign("sha256", data, { key: ecPrivate, dsaEncoding: "ieee-p1363" }).toString("base64"),
        der384: sign("sha384", data, ec384Private).toString("base64"),
        raw384: sign("sha384", data, { key: ec384Private, dsaEncoding: "ieee-p1363" }).toString("base64"),
      };
    case "pssCross":
      return { signature: sign("sha256", data, { ...pss, saltLength: 17 }).toString("base64") };
    case "oaepCross":
      return {
        sha1: publicEncrypt(rsaPublic, data).toString("base64"),
        sha256: publicEncrypt({ key: rsaPublic, oaepHash: "sha256" }, data).toString("base64"),
      };
    case "encryptedKeys":
      return { rsa: encrypted(rsaPrivate), ec: encrypted(ecPrivate), ed: encrypted(edPrivate) };
    case "legacyEncryptedKey":
      return { pem: createPrivateKey(rsaPrivate).export({ type: "pkcs1", format: "pem", cipher: "aes-256-cbc", passphrase: "secret" }) };
    default:
      return {};
  }
}

export function check(name, input, expected, actual) {
  switch (name) {
    case "rsaCross":
      assert.equal(actual.oracleSignatureValid, true);
      assert.equal(createPublicKey(actual.privateKey).equals(createPublicKey(actual.publicKey)), true);
      assert.equal(createPublicKey(actual.publicKey).asymmetricKeyDetails.modulusLength, 2048);
      assert.equal(verify("sha256", data, actual.publicKey, from64(actual.signature)), true);
      break;
    case "ecCross":
      for (const [index, digest, size] of [[0, "sha256", 64], [1, "sha384", 96]]) {
        const result = actual[index];
        assert.equal(result.oracleDerValid, true);
        assert.equal(result.oracleRawValid, true);
        assert.equal(verify(digest, data, result.publicKey, from64(result.der)), true);
        assert.equal(from64(result.raw).length, size);
        assert.equal(verify(digest, data, { key: result.publicKey, dsaEncoding: "ieee-p1363" }, from64(result.raw)), true);
      }
      break;
    case "pssCross":
      for (const [index, saltLength] of [0, 17, 32, 222].entries()) {
        const options = { ...pss, key: rsaPublic, saltLength };
        const signature = from64(actual.signatures[index]);
        assert.equal(verify("sha256", data, options, signature), true);
        assert.equal(verify("sha256", data, { ...options, saltLength: saltLength === 0 ? 1 : 0 }, signature), false);
      }
      assert.equal(actual.oracleSignatureValid, true);
      assert.equal(actual.wrongSalt, false);
      for (const [index, digest] of ["sha3-256", "ripemd160"].entries()) {
        assert.equal(verify(digest, data, { ...pss, key: rsaPublic }, from64(actual.otherDigests[index])), true);
      }
      break;
    case "oaepCross":
      assert.equal(actual[0], note);
      assert.equal(privateDecrypt(rsaPrivate, from64(actual[1])).toString(), note);
      assert.equal(actual[2][0], note);
      assert.equal(privateDecrypt({ key: rsaPrivate, oaepHash: "sha256" }, from64(actual[2][1])).toString(), note);
      break;
    case "legacyEncryptedKey":
      // SpacePress doesn't read the PEM format with Proc-Type and DEK-Info headers.
      assert.deepEqual([expected, actual], ["private", "refused"]);
      break;
    case "encryptedExports": {
      // The text differs each time, so Node opens what PHP wrote, and only with the passphrase.
      assert.equal(actual.written.flat().length, expected.written.flat().length);
      for (const [index, plain] of [rsaPrivate, ecPrivate, edPrivate].entries()) {
        for (const [text, passphrase] of actual.written[index]) {
          assert.match(text, /^-----BEGIN ENCRYPTED PRIVATE KEY-----\n/);
          assert.equal(createPrivateKey({ key: text, passphrase }).equals(createPrivateKey(plain)), true);
          assert.throws(() => createPrivateKey({ key: text, passphrase: "wrong" }));
        }
      }
      const [publicKey, der] = actual.pair;
      const key = createPrivateKey({ key: from64(der), format: "der", type: "pkcs8", passphrase: "secret" });
      assert.equal(createPublicKey(key).equals(createPublicKey(publicKey)), true);
      assert.equal(actual.opens, true);
      break;
    }
    default:
      assert.deepEqual(actual, expected);
  }
}
