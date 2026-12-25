import {
  KeyObject, createPrivateKey, createPublicKey, createSecretKey,
  generateKeyPair, generateKeyPairSync, createSign, createVerify, sign, verify,
  publicEncrypt, privateDecrypt, privateEncrypt, publicDecrypt, constants,
} from "node:crypto";
import {
  rsaPrivate, rsaPublic, rsaPrivatePkcs1, rsaPublicPkcs1,
  ecPrivate, ecPublic, ec384Private, ec384Public, edPrivate, edPublic,
} from "./keys/fixtures.mjs";

const note = "SpacePress crypto parity \u{1F510}";
const caught = (operation) => {
  try {
    return operation();
  } catch (error) {
    return { name: error.name, code: error.code };
  }
};
const pem = (type) => ({ format: "pem", type });
const der = (type) => ({ format: "der", type });
const jwk = { format: "jwk" };

function exportsFor(key, types) {
  const formats = types.map((type) => [key.export(pem(type)), key.export(der(type)).toString("base64")]);
  formats.push(key.export(jwk));
  return formats;
}
function roundTrips(privatePem, publicPem, type) {
  const privateKey = createPrivateKey(privatePem);
  const publicKey = createPublicKey(publicPem);
  return [
    createPrivateKey({ key: privateKey.export(der(type)), ...der(type) }).equals(privateKey),
    createPublicKey({ key: publicKey.export(der("spki")), ...der("spki") }).equals(publicKey),
    createPrivateKey({ key: privateKey.export(jwk), ...jwk }).equals(privateKey),
    createPublicKey({ key: publicKey.export(jwk), ...jwk }).equals(publicKey),
    createPublicKey({ key: privateKey.export(jwk), ...jwk }).equals(publicKey),
    createPublicKey(privateKey).equals(publicKey),
    createPublicKey({ key: privateKey }).equals(publicKey),
    createPublicKey(privatePem).equals(publicKey),
    privateKey.equals(publicKey),
  ];
}

export function encodedKeys() {
  return [
    exportsFor(createPrivateKey(rsaPrivate), ["pkcs1", "pkcs8"]),
    exportsFor(createPrivateKey(rsaPrivatePkcs1), ["pkcs1", "pkcs8"]),
    exportsFor(createPublicKey(rsaPublic), ["pkcs1", "spki"]),
    exportsFor(createPublicKey(rsaPublicPkcs1), ["spki"]),
    exportsFor(createPrivateKey(ecPrivate), ["sec1", "pkcs8"]),
    exportsFor(createPublicKey(ecPublic), ["spki"]),
    exportsFor(createPrivateKey(ec384Private), ["sec1", "pkcs8"]),
    exportsFor(createPublicKey(ec384Public), ["spki"]),
    exportsFor(createPrivateKey(edPrivate), ["pkcs8"]),
    exportsFor(createPublicKey(edPublic), ["spki"]),
    roundTrips(rsaPrivate, rsaPublic, "pkcs1"),
    roundTrips(ecPrivate, ecPublic, "sec1"),
    roundTrips(ec384Private, ec384Public, "pkcs8"),
    roundTrips(edPrivate, edPublic, "pkcs8"),
    createPublicKey({ key: createPublicKey(rsaPublic).export(der("pkcs1")), ...der("pkcs1") }).equals(createPublicKey(rsaPublic)),
  ];
}

export function keyProperties() {
  const privateKey = createPrivateKey(rsaPrivate);
  const publicKey = createPublicKey(edPublic);
  const secret = createSecretKey("bGl0dGxl", "base64");
  const ec = createPrivateKey(ec384Private);
  const rsa = privateKey.asymmetricKeyDetails;
  return {
    privateType: privateKey.type,
    publicType: publicKey.type,
    secretType: secret.type,
    privateAlgorithm: privateKey.asymmetricKeyType,
    publicAlgorithm: publicKey.asymmetricKeyType,
    publicDetails: Object.keys(publicKey.asymmetricKeyDetails),
    modulusLength: rsa.modulusLength,
    exponent: rsa.publicExponent.toString(),
    exponentType: typeof rsa.publicExponent,
    namedCurve: ec.asymmetricKeyDetails.namedCurve,
    isKey: secret instanceof KeyObject,
    size: secret.symmetricKeySize,
    raw: secret.export().toString(),
    jwk: secret.export(jwk),
    tags: [privateKey[Symbol.toStringTag], publicKey[Symbol.toStringTag], secret[Symbol.toStringTag]],
    hasTag: Symbol.toStringTag in secret,
    distinctSymbol: secret[Symbol("Symbol.toStringTag")] === undefined,
    equal: secret.equals(createSecretKey(Buffer.from("little"))),
    unequal: secret.equals(createSecretKey(Buffer.from("other"))),
    empty: createSecretKey(Buffer.alloc(0)).export(jwk),
    printed: String(secret),
    keys: Object.keys(secret),
    hidden: secret.material === undefined && privateKey.material === undefined,
  };
}

export function deterministicSignatures() {
  const data = Buffer.from(note);
  const rsaSignature = sign("RSA-SHA256", data, rsaPrivate);
  const signer = createSign("sha256");
  const verifier = createVerify("RSA-SHA256");
  const chunkSignature = signer.update(data.subarray(0, 7)).update(data.subarray(7)).sign(rsaPrivate, "base64");
  const edSignature = sign(null, data, edPrivate);
  const privateCiphertext = privateEncrypt(rsaPrivate, data);
  return [
    rsaSignature.toString("base64"), chunkSignature, edSignature.toString("base64"),
    verifier.update(data).verify(rsaPublic, chunkSignature, "base64"),
    createSign("sha256").update(note, null).sign(rsaPrivate, "buffer").equals(rsaSignature),
    verify("sha256", data, createPrivateKey(rsaPrivate), rsaSignature),
    verify(null, data, edPublic, edSignature),
    verify(null, data, createPrivateKey(edPrivate), edSignature),
    verify(null, data, edPublic, edSignature.subarray(1)),
    privateCiphertext.toString("base64"), publicDecrypt(rsaPublic, privateCiphertext).toString(),
    caught(() => createPrivateKey("nope")),
    caught(() => sign("sha256", data, rsaPublic)),
    caught(() => sign("sha256", data, createPublicKey(rsaPublic))),
  ];
}

export async function generatedKeyCallback() {
  const received = await new Promise((resolve, reject) => {
    generateKeyPair("ed25519", {
      publicKeyEncoding: der("spki"), privateKeyEncoding: pem("pkcs8"),
    }, (error, publicKey, privateKey) => {
      if (error) reject(error);
      else resolve([publicKey, privateKey]);
    });
  });
  const [publicKey, privateKey] = received;
  return [
    Buffer.isBuffer(publicKey), typeof privateKey, publicKey.length,
    verify(null, Buffer.from(note), { key: publicKey, ...der("spki") }, sign(null, Buffer.from(note), privateKey)),
  ];
}

export function rsaCross(input) {
  const data = Buffer.from(note);
  const generated = generateKeyPairSync("rsa", { modulusLength: 2048, publicExponent: 65537 });
  return {
    publicKey: generated.publicKey.export(pem("spki")),
    privateKey: generated.privateKey.export(pem("pkcs8")),
    signature: sign("sha256", data, generated.privateKey).toString("base64"),
    oracleSignatureValid: verify("sha256", data, rsaPublic, Buffer.from(input.signature, "base64")),
  };
}

export function ecCross(input) {
  const data = Buffer.from(note);
  const output = [];
  for (const [curve, hash, publicPem, derSig, rawSig] of [
    ["P-256", "sha256", ecPublic, input.der256, input.raw256],
    ["P-384", "sha384", ec384Public, input.der384, input.raw384],
  ]) {
    const generated = generateKeyPairSync("ec", { namedCurve: curve });
    output.push({
      publicKey: generated.publicKey.export(pem("spki")),
      der: sign(hash, data, generated.privateKey).toString("base64"),
      raw: sign(hash, data, { key: generated.privateKey, dsaEncoding: "ieee-p1363" }).toString("base64"),
      oracleDerValid: verify(hash, data, publicPem, Buffer.from(derSig, "base64")),
      oracleRawValid: verify(hash, data, { key: publicPem, dsaEncoding: "ieee-p1363" }, Buffer.from(rawSig, "base64")),
    });
  }
  return output;
}

export function pssCross(input) {
  return caught(() => {
    const data = Buffer.from(note);
    const signOptions = { key: rsaPrivate, padding: constants.RSA_PKCS1_PSS_PADDING };
    const verifyOptions = { key: rsaPublic, padding: constants.RSA_PKCS1_PSS_PADDING };
    return {
      signatures: [0, 17, constants.RSA_PSS_SALTLEN_DIGEST, constants.RSA_PSS_SALTLEN_AUTO]
        .map((saltLength) => sign("sha256", data, { ...signOptions, saltLength }).toString("base64")),
      oracleSignatureValid: verify("sha256", data, { ...verifyOptions, saltLength: 17 }, Buffer.from(input.signature, "base64")),
      wrongSalt: verify("sha256", data, { ...verifyOptions, saltLength: 18 }, Buffer.from(input.signature, "base64")),
      otherDigests: ["sha3-256", "ripemd160"].map((digest) => sign(digest, data, signOptions).toString("base64")),
    };
  });
}

export function oaepCross(input) {
  const data = Buffer.from(note);
  return [
    privateDecrypt(rsaPrivate, Buffer.from(input.sha1, "base64")).toString(),
    publicEncrypt(rsaPublic, data).toString("base64"),
    caught(() => [
      privateDecrypt({ key: rsaPrivate, oaepHash: "sha256" }, Buffer.from(input.sha256, "base64")).toString(),
      publicEncrypt({ key: rsaPublic, oaepHash: "sha256" }, data).toString("base64"),
    ]),
  ];
}

export function dashedDigestNames() {
  const data = Buffer.from(note);
  return ["SHA-256", "sha2-256", "RSA-SHA256"].map((digest) => [
    verify("sha256", data, rsaPublic, sign(digest, data, rsaPrivate)),
    privateDecrypt({ key: rsaPrivate, oaepHash: "sha256" }, publicEncrypt({ key: rsaPublic, oaepHash: digest }, data)).toString(),
  ]);
}

export function encryptedKeys(input) {
  return [[input.rsa, rsaPrivate], [input.ec, ecPrivate], [input.ed, edPrivate]].map(([encrypted, plain]) => {
    const key = createPrivateKey(plain);
    const opens = (options) => {
      try { return createPrivateKey(options).equals(key); } catch { return "refused"; }
    };
    return [
      opens({ key: encrypted.pem, passphrase: "secret" }),
      opens({ key: encrypted.pem, passphrase: Buffer.from("secret") }),
      opens({ key: Buffer.from(encrypted.der, "base64"), ...der("pkcs8"), passphrase: "secret" }),
      opens({ key: encrypted.der, encoding: "base64", ...der("pkcs8"), passphrase: Buffer.from("secret").toString("base64") }),
      createPublicKey({ key: encrypted.pem, passphrase: "secret" }).equals(createPublicKey(plain)),
      ...[undefined, "", "wrong", "secret\0x", 1, null].map((passphrase) => opens({ key: encrypted.pem, passphrase })),
      opens({ key: encrypted.long, passphrase: "p".repeat(1024) }),
      opens({ key: encrypted.long, passphrase: "p".repeat(1024) + "x" }),
      opens({ key: encrypted.empty, passphrase: "p".repeat(1025) }),
      opens({ key: plain, passphrase: "unused" }), opens({ key: plain, passphrase: "p".repeat(1025) }),
      createPublicKey({ key: createPublicKey(plain).export(pem("spki")), passphrase: "p".repeat(1025) }).equals(createPublicKey(plain)),
    ];
  });
}

export function exportPassphrase() {
  const refused = (key, options) => {
    try { key.export(options); return false; } catch { return true; }
  };
  const privateKey = createPrivateKey(rsaPrivate);
  return [
    refused(privateKey, { ...pem("pkcs8"), passphrase: "secret" }), refused(privateKey, { ...jwk, passphrase: "secret" }),
    refused(privateKey, { ...pem("pkcs8"), cipher: undefined, passphrase: undefined }),
    refused(createPublicKey(rsaPublic), { ...pem("spki"), passphrase: "secret" }),
  ];
}

export function legacyEncryptedKey(input) {
  try { return createPrivateKey({ key: input.pem, passphrase: "secret" }).type; } catch { return "refused"; }
}

export function encryptedExports() {
  const written = [rsaPrivate, ecPrivate, edPrivate].map((plain) => {
    const key = createPrivateKey(plain);
    return ["aes-128-cbc", "aes-192-cbc", "AES-256-CBC", "aes256", "des-ede3-cbc"].flatMap((cipher) => [
      [key.export({ ...pem("pkcs8"), cipher, passphrase: "secret" }), "secret"],
      [key.export({ ...pem("pkcs8"), cipher, passphrase: "" }), ""],
    ]).concat([
      [key.export({ ...pem("pkcs8"), cipher: "aes-256-cbc", passphrase: Buffer.from("a\0b") }), "a\0b"],
      [key.export({ ...pem("pkcs8"), cipher: "aes-256-cbc", passphrase: "736563726574", encoding: "hex" }), "secret"],
      [key.export({ ...pem("pkcs8"), cipher: "aes-256-cbc", passphrase: "p".repeat(1024) }), "p".repeat(1024)],
    ]);
  });
  const pair = generateKeyPairSync("ec", { namedCurve: "P-256", publicKeyEncoding: pem("spki"), privateKeyEncoding: { ...der("pkcs8"), cipher: "aes-256-cbc", passphrase: "secret" } });
  const opened = createPrivateKey({ key: pair.privateKey, ...der("pkcs8"), passphrase: "secret" });
  return { written, pair: [pair.publicKey, pair.privateKey.toString("base64")], opens: createPublicKey(opened).equals(createPublicKey(pair.publicKey)) };
}

export function encryptedExportErrors() {
  const key = createPrivateKey(rsaPrivate), ec = createPrivateKey(ecPrivate), both = { cipher: "aes-256-cbc", passphrase: "secret" };
  return [
    caught(() => key.export({ ...pem("pkcs8"), passphrase: "secret" })), caught(() => key.export({ ...pem("pkcs8"), cipher: "aes-256-cbc" })),
    caught(() => key.export({ ...pem("pkcs8"), cipher: null, passphrase: "secret" })), caught(() => key.export({ ...pem("pkcs8"), ...both, passphrase: null })),
    caught(() => key.export({ ...pem("pkcs8"), ...both, passphrase: 1 })), caught(() => key.export({ ...pem("pkcs8"), ...both, cipher: 1 })),
    caught(() => key.export({ ...pem("pkcs8"), ...both, cipher: "nope" })), caught(() => key.export({ ...jwk, ...both })),
    caught(() => key.export({ ...der("pkcs1"), ...both })), caught(() => ec.export({ ...der("sec1"), ...both })),
    ...[{ cipher: "aes-256-cbc" }, { cipher: 1 }].map((options) => caught(() => generateKeyPairSync("ed25519", { privateKeyEncoding: { ...jwk, ...options } }))),
    generateKeyPairSync("ed25519", { privateKeyEncoding: { ...jwk, cipher: null } }).privateKey.kty,
    key.export({ ...pem("pkcs8"), cipher: null }) === key.export(pem("pkcs8")), key.export({ ...jwk, cipher: "aes-256-cbc" }).kty,
    createPublicKey(rsaPublic).export({ ...pem("spki"), ...both }) === createPublicKey(rsaPublic).export(pem("spki")),
  ];
}
