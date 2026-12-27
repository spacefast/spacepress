// Generated from runtime/client/index.ts by packages/client/scripts/sync.mjs.
// @spacepress/client: zero-dependency fetch client supporting WordPress Abilities and SpacePress REST.

const MIB = 1_048_576;
const WHOLE = MIB;
const SMALLEST_PART = MIB / 4;
const ATTEMPTS = 8;
const TIMEOUT_MS = 180_000;
export function uploadRequests(url, send = (input, init)=>globalThis.fetch(input, init)) {
    return async ({ path, method, headers, body, signal })=>{
        const address = url.replace(/^(?:[^?#]*\?(?:[^#]*&)?rest_route=[^&#]*|[^?#]*)/, (route)=>route + path);
        const res = await send(address, {
            method,
            headers: {
                accept: "application/json",
                ...headers
            },
            body,
            signal
        });
        const text = await res.text();
        let answer;
        try {
            answer = text === "" ? undefined : JSON.parse(text);
        } catch  {}
        if (res.ok && (text === "" || answer !== undefined)) return answer?.data;
        throw Object.assign(new Error(String(answer?.detail ?? answer?.message ?? `HTTP ${res.status}`)), {
            status: res.ok ? 0 : res.status,
            code: typeof answer?.code === "string" ? answer.code : "http_error"
        });
    };
}
const statusOf = (e)=>{
    const { status, cause } = e ?? {};
    if (typeof status === "number" && status !== 0) return status;
    return typeof cause === "object" && cause !== null && "status" in cause && typeof cause.status === "number" ? cause.status : 0;
};
const codeOf = (e)=>e?.code;
const unusable = (message)=>Object.assign(new Error(message), {
        status: 0,
        code: "network"
    });
function passing(e) {
    const status = statusOf(e);
    return [
        0,
        408,
        425,
        429,
        460
    ].includes(status) || status >= 500 || codeOf(e) === "upload_offset_mismatch" || status === 413 && codeOf(e) !== "payload_too_large" && codeOf(e) !== "quota_exceeded";
}
const refusal = (e)=>{
    const status = statusOf(e);
    return status >= 400 && status < 500 && status !== 408 && codeOf(e) !== "upload_offset_mismatch";
};
const unknownOutcome = ()=>Object.assign(new Error("The connection dropped, and this site can't say whether it stored the file. Choose the file again to send it again."), {
        status: 0,
        code: "outcome_unknown"
    });
const uploadMetadata = (entries)=>({
        "upload-metadata": Object.entries(entries).map(([name, value])=>`${name} ${base64(new TextEncoder().encode(value))}`).join(",")
    });
const TUS = {
    "tus-resumable": "1.0.0"
};
const nameOf = (file, given)=>given ?? ("name" in file && typeof file.name === "string" ? file.name : "upload");
export async function sendFile(send, file, options = {}, fields = {}) {
    return attemptFile(send, file, options, fields, {});
}
async function attemptFile(send, file, options, fields, trace) {
    const { signal, onProgress } = options;
    const id = options.uploadId ?? randomId();
    if (!/^[\w-]{22,64}$/.test(id)) throw new TypeError("uploadId takes 22 to 64 random letters, digits, - or _: crypto.randomUUID()");
    signal?.throwIfAborted();
    const filename = nameOf(file, options.filename);
    const total = file.size;
    const progress = (loaded)=>onProgress?.({
            loaded,
            total
        });
    const stored = (result)=>{
        if (result?.id === undefined) throw unusable("The answer to the upload names no stored file");
        progress(total);
        return result;
    };
    let failures = 0;
    const failed = async (e)=>{
        if (signal?.aborted) throw signal.reason;
        if (!passing(e) || ++failures > ATTEMPTS) throw e;
        await pause(Math.min(500 * 2 ** (failures - 1), 30_000) * (0.75 + Math.random() / 2), signal);
    };
    const whole = async (limited = signal)=>{
        const form = new FormData();
        form.append("file", file, filename);
        for (const [name, value] of Object.entries(fields))form.append(name, value);
        const sentBefore = trace.whole;
        trace.whole = true;
        try {
            return await send({
                path: "",
                method: "POST",
                headers: {
                    "idempotency-key": id
                },
                body: form,
                signal: limited
            });
        } catch (e) {
            if (refusal(e)) trace.whole = sentBefore && codeOf(e) !== "upload_deleted";
            throw e;
        }
    };
    let lost = trace.whole ? unknownOutcome() : undefined;
    if (total <= WHOLE && lost === undefined) {
        progress(0);
        try {
            return stored(await timed(signal, whole));
        } catch (e) {
            if (signal?.aborted || !passing(e)) throw e;
            lost = e;
        }
    }
    let limit;
    let once = false;
    while(limit === undefined){
        try {
            const answer = await timed(signal, (limited)=>send({
                    path: "/tus",
                    method: "GET",
                    signal: limited
                }));
            limit = Number.isSafeInteger(answer?.chunkBytes) ? answer?.chunkBytes : 0;
            once = answer?.chunkBytes === 0;
        } catch (e) {
            if (codeOf(e) === "session_changed") throw e;
            if (passing(e)) await failed(e);
            else limit = 0;
        }
    }
    if (limit <= 0) {
        try {
            if (lost !== undefined && !once) throw lost;
            progress(0);
            return stored(await whole());
        } catch (e) {
            throw trace.task && trace.whole && !once && !signal?.aborted ? unknownOutcome() : e;
        }
    }
    const digest = await digestOf(file, signal);
    const metadata = (more)=>uploadMetadata({
            filename,
            uploadId: id,
            ...digest === undefined ? {} : {
                digest
            },
            ...fields,
            ...more
        });
    let part = Math.min(WHOLE, limit);
    let misses = 0;
    let refusedSize = 0;
    let reached = 0;
    let restarts = 0;
    let offset;
    let patch = true;
    let through = false;
    let sentWhole = false;
    for(;;){
        signal?.throwIfAborted();
        const bytes = offset === undefined ? undefined : await file.slice(offset, offset + part).arrayBuffer();
        const checksum = bytes && globalThis.crypto?.subtle ? base64(await sha256(bytes)) : undefined;
        const started = Date.now();
        try {
            let state;
            if (offset === undefined || bytes === undefined) {
                const headers = {
                    ...TUS,
                    "upload-length": String(total),
                    ...metadata(trace.address !== undefined ? {
                        same: "1"
                    } : {})
                };
                trace.begun = true;
                state = await timed(signal, (limited)=>send({
                        path: "/tus",
                        method: "POST",
                        headers,
                        signal: limited
                    }));
                if (typeof state?.id !== "string") throw unusable("The site did not say where the upload is");
                trace.address = state.id;
                if (typeof state.offset === "number" && state.offset > reached) {
                    reached = state.offset;
                    failures = 0;
                }
            } else {
                const headers = {
                    ...TUS,
                    "content-type": "application/offset+octet-stream",
                    "upload-offset": String(offset),
                    "idempotency-key": id
                };
                if (checksum !== undefined) headers["upload-checksum"] = `sha256 ${checksum}`;
                if (!patch) headers["x-http-method-override"] = "PATCH";
                if (offset + bytes.byteLength === total) trace.last = true;
                state = await timed(signal, (limited)=>send({
                        path: `/tus/${trace.address}`,
                        method: patch ? "PATCH" : "POST",
                        headers,
                        body: bytes,
                        signal: limited
                    }));
                through = true;
                misses = 0;
                if (bytes.byteLength >= refusedSize) refusedSize = 0;
                state ??= {
                    offset: offset + bytes.byteLength
                };
                const took = Date.now() - started;
                if (took < 4_000) part = Math.min(part * 2, limit);
                else if (took > 15_000) part = Math.max(part / 2, Math.min(SMALLEST_PART, limit));
            }
            if (state?.file) return stored(state.file);
            if (typeof state?.offset !== "number" || state.offset >= total) throw unusable("The site did not say where the upload stands");
            offset = state.offset;
            trace.last = false;
            trace.whole = false;
            progress(offset);
        } catch (e) {
            if (signal?.aborted) throw signal.reason;
            if (bytes !== undefined && refusal(e)) trace.last = false;
            if (codeOf(e) === "upload_deleted") trace.last = trace.whole = false;
            offset = undefined;
            if (codeOf(e) === "too_many_uploads" && reached === 0 && !through) {
                if (sentWhole) throw e;
                sentWhole = true;
                progress(0);
                try {
                    return stored(await whole());
                } catch (answer) {
                    if (signal?.aborted) throw signal.reason;
                    if (statusOf(answer) === 413 && codeOf(answer) !== "quota_exceeded") throw e;
                    await failed(answer);
                    continue;
                }
            }
            if ((codeOf(e) === "upload_not_found" || codeOf(e) === "file_digest_mismatch") && restarts++ < 2) continue;
            if (bytes !== undefined && codeOf(e) !== "upload_offset_mismatch") {
                const size = part;
                const refused = statusOf(e) === 413;
                if (refused || ++misses > 1) part = Math.max(size / 2, Math.min(SMALLEST_PART, limit));
                if (refused || misses === 2 && refusedSize === size) limit = part;
                if (misses === 2) refusedSize = size;
                if (!through) {
                    patch = !patch;
                    if ([
                        403,
                        405,
                        501
                    ].includes(statusOf(e)) && (codeOf(e) === "http_error" || codeOf(e) === "network") && !patch) continue;
                }
            }
            await failed(e);
        }
    }
}
async function forgetFile(send, file, options, fields) {
    if (file.size === 0) throw unknownOutcome();
    const { uploadId = "", filename } = options;
    const metadata = uploadMetadata({
        filename: nameOf(file, filename),
        uploadId,
        ...fields
    });
    const state = await timed(undefined, (signal)=>send({
            path: "/tus",
            method: "POST",
            headers: {
                ...TUS,
                "upload-length": String(file.size),
                ...metadata
            },
            signal
        }));
    if (state?.file) return state.file;
    if (typeof state?.id !== "string") throw unusable("The site did not say where the upload is");
    const ended = await timed(undefined, (signal)=>send({
            path: `/tus/${state.id}`,
            method: "DELETE",
            headers: {
                ...TUS,
                "idempotency-key": uploadId,
                prefer: "return=representation"
            },
            signal
        }));
    const receipt = ended;
    if (receipt?.file) return receipt.file;
    if (receipt?.cancelled !== true) throw unknownOutcome();
    return undefined;
}
export function uploadTask(send, file, options = {}, fields = {}) {
    return steeredUpload(send, file, options, fields, (attempt)=>attempt());
}
export function steeredUpload(send, file, given, fields, around) {
    const uploadId = given.uploadId ?? randomId();
    const options = {
        filename: given.filename,
        uploadId
    };
    const restored = given.uploadId !== undefined;
    const trace = {
        task: true
    };
    const changes = listeners();
    let state = {
        uploadId,
        name: nameOf(file, given.filename),
        type: file.type,
        phase: "uploading",
        loaded: 0,
        total: file.size,
        file: undefined,
        error: undefined
    };
    const set = (next)=>{
        state = {
            ...state,
            ...next
        };
        changes.tell();
    };
    let running;
    const halt = ()=>{
        running?.abort(new DOMException("The upload was stopped", "AbortError"));
        running = undefined;
    };
    const stored = (result)=>{
        if (state.phase === "stored") return;
        halt();
        set({
            phase: "stored",
            loaded: state.total,
            file: result,
            error: undefined
        });
    };
    const run = ()=>{
        const attempt = new AbortController();
        const { signal } = attempt;
        running = attempt;
        const onProgress = ({ loaded })=>{
            if (running === attempt && loaded !== state.loaded) set({
                loaded
            });
        };
        around(()=>attemptFile(send, file, {
                ...options,
                signal,
                onProgress
            }, fields, trace), signal).then(stored, (error)=>{
            if (running !== attempt) return;
            running = undefined;
            set({
                phase: "failed",
                error
            });
        });
    };
    const continues = (from)=>()=>{
            if (state.phase !== from) return;
            set({
                phase: "uploading",
                error: undefined
            });
            if (state.phase === "uploading" && running === undefined) run();
        };
    let cancelled;
    const end = async ()=>{
        halt();
        const uncertain = restored || trace.whole || trace.last;
        set({
            phase: uncertain ? "cancelling" : "cancelled",
            error: undefined
        });
        if (!uncertain && !trace.begun) return;
        try {
            const kept = await forgetFile(send, file, options, fields);
            if (kept !== undefined) stored(kept);
            else if (state.phase === "cancelling") set({
                phase: "cancelled"
            });
        } catch (e) {
            if (state.phase === "cancelling") set({
                phase: "cancelled",
                error: codeOf(e) === "upload_deleted" ? undefined : unknownOutcome()
            });
        }
    };
    run();
    const task = {
        uploadId,
        getSnapshot: ()=>state,
        subscribe: changes.add,
        pause () {
            if (state.phase !== "uploading") return;
            halt();
            set({
                phase: "paused"
            });
        },
        resume: continues("paused"),
        retry: continues("failed"),
        cancel () {
            if (state.phase === "stored") return Promise.resolve();
            if (cancelled === undefined) {
                let done = ()=>{};
                cancelled = new Promise((resolve)=>done = resolve);
                void end().finally(done);
            }
            return cancelled;
        },
        get result () {
            return new Promise((resolve, reject)=>{
                const settle = ()=>{
                    if (state.phase === "stored") resolve(state.file);
                    else if (state.phase === "failed") reject(state.error);
                    else if (state.phase === "cancelled") reject(state.error ?? Object.assign(new Error("The upload was cancelled"), {
                        name: "AbortError",
                        code: "upload_cancelled"
                    }));
                    else return false;
                    return true;
                };
                if (settle()) return;
                const stop = changes.add(()=>{
                    if (settle()) stop();
                });
            });
        }
    };
    traces.set(task, trace);
    return task;
}
const traces = new WeakMap();
export function uploadList(begin = ()=>{
    throw new TypeError("These are the uploads of an action: pass the file in its input");
}) {
    const changes = listeners();
    let tasks = [];
    let state = {
        files: [],
        loaded: 0,
        total: 0,
        pending: false
    };
    const update = ()=>{
        const files = tasks.map(({ task })=>task.getSnapshot());
        const counted = files.filter((file)=>file.phase !== "cancelled");
        const sum = (key)=>counted.reduce((all, file)=>all + file[key], 0);
        state = {
            files,
            loaded: sum("loaded"),
            total: sum("total"),
            pending: files.some(({ phase })=>phase === "uploading" || phase === "cancelling")
        };
        changes.tell();
    };
    const add = (task)=>{
        if (tasks.some((one)=>one.task.uploadId === task.uploadId)) return;
        tasks.push({
            task,
            stop: task.subscribe(update)
        });
        update();
    };
    const drop = (gone)=>{
        const kept = tasks.filter(({ task })=>!gone(task));
        if (kept.length === tasks.length) return;
        for (const one of tasks)if (!kept.includes(one)) one.stop();
        tasks = kept;
        update();
    };
    const each = (uploadId, act)=>{
        for (const { task } of [
            ...tasks
        ])if (uploadId === undefined || task.uploadId === uploadId) act(task);
    };
    return {
        getSnapshot: ()=>state,
        subscribe: changes.add,
        start (files) {
            const started = (files instanceof Blob ? [
                files
            ] : Array.from(files ?? [])).map(begin);
            started.forEach(add);
            const all = Promise.all(started.map((task)=>task.result));
            all.catch(()=>undefined);
            return all;
        },
        add,
        pause: (uploadId)=>each(uploadId, (task)=>task.pause()),
        resume: (uploadId)=>each(uploadId, (task)=>task.resume()),
        retry: (uploadId)=>each(uploadId, (task)=>task.retry()),
        cancel: (uploadId)=>each(uploadId, (task)=>task.cancel()),
        remove (uploadId) {
            each(uploadId, (task)=>task.cancel());
            drop((task)=>uploadId === undefined || task.uploadId === uploadId);
        },
        clear: ()=>drop((task)=>[
                    "stored",
                    "failed",
                    "cancelled"
                ].includes(task.getSnapshot().phase))
    };
}
const shownIn = new WeakMap();
export function uploadsIn(held, make = uploadList) {
    const known = shownIn.get(held);
    if (known !== undefined) return known;
    const list = make();
    shownIn.set(held, list);
    list.subscribe(()=>{
        const { files, ...sums } = list.getSnapshot();
        Object.assign(held, sums, {
            files: files.map((file)=>({
                    ...file,
                    error: file.error && {
                        code: file.error.code ?? "error",
                        message: file.error.message
                    }
                }))
        });
    });
    return list;
}
const sentFor = new WeakMap();
export function uploadOnce(file, purpose, begin) {
    const tasks = sentFor.get(file) ?? new Map();
    sentFor.set(file, tasks);
    const known = tasks.get(purpose);
    const { phase, error } = known?.getSnapshot() ?? {};
    const trace = known && traces.get(known);
    const refused = phase === "failed" && !passing(error) && refusal(error) && !trace?.whole && !trace?.last;
    if (known !== undefined && phase !== "cancelled" && phase !== "cancelling" && !refused) {
        known.retry();
        known.resume();
        return known;
    }
    const task = begin();
    tasks.set(purpose, task);
    return task;
}
export const uploadSent = (file, purpose)=>sentFor.get(file)?.has(purpose) ?? false;
export function uploadUsed(file, purpose) {
    sentFor.get(file)?.delete(purpose);
}
function listeners() {
    const all = new Set();
    return {
        add (listener) {
            const own = ()=>listener();
            all.add(own);
            return ()=>void all.delete(own);
        },
        tell: ()=>[
                ...all
            ].forEach((listener)=>listener())
    };
}
export function turnstile(most) {
    let busy = 0;
    const waiting = [];
    const leave = ()=>{
        busy--;
        waiting.shift()?.();
    };
    return (signal)=>new Promise((resolve, reject)=>{
            const enter = ()=>{
                signal.removeEventListener("abort", give);
                busy++;
                resolve(leave);
            };
            const give = ()=>{
                const place = waiting.indexOf(enter);
                if (place >= 0) waiting.splice(place, 1);
                reject(signal.reason);
            };
            if (signal.aborted) return reject(signal.reason);
            if (busy < most) return enter();
            signal.addEventListener("abort", give, {
                once: true
            });
            waiting.push(enter);
        });
}
async function timed(signal, run) {
    signal?.throwIfAborted();
    const limited = new AbortController();
    const stop = ()=>limited.abort(signal?.reason);
    const timer = setTimeout(()=>limited.abort(new DOMException("The site did not answer in time", "TimeoutError")), TIMEOUT_MS);
    signal?.addEventListener("abort", stop, {
        once: true
    });
    try {
        return await run(limited.signal);
    } finally{
        clearTimeout(timer);
        signal?.removeEventListener("abort", stop);
    }
}
function pause(ms, signal) {
    const target = globalThis;
    return new Promise((resolve, reject)=>{
        const done = ()=>{
            clearTimeout(timer);
            target.removeEventListener?.("online", done);
            signal?.removeEventListener("abort", done);
            if (signal?.aborted) reject(signal.reason);
            else resolve();
        };
        const timer = setTimeout(done, ms);
        target.addEventListener?.("online", done);
        signal?.addEventListener("abort", done);
    });
}
const sha256 = async (bytes)=>new Uint8Array(await crypto.subtle.digest("SHA-256", bytes));
async function digestOf(file, signal) {
    if (!globalThis.crypto?.subtle) return undefined;
    const digests = new Uint8Array(Math.ceil(file.size / MIB) * 32);
    for(let block = 0; block * MIB < file.size; block++){
        signal?.throwIfAborted();
        digests.set(await sha256(await file.slice(block * MIB, (block + 1) * MIB).arrayBuffer()), block * 32);
    }
    return Array.from(await sha256(digests), (byte)=>byte.toString(16).padStart(2, "0")).join("");
}
function base64(bytes) {
    return btoa(Array.from(bytes, (byte)=>String.fromCharCode(byte)).join(""));
}
const randomId = ()=>Array.from(crypto.getRandomValues(new Uint8Array(16)), (byte)=>byte.toString(16).padStart(2, "0")).join("");
function pageData() {
    const doc = globalThis.document;
    return sessionData(doc?.querySelector?.('script[type="application/json"][id="wp-script-module-data-@spacepress/client"]')?.textContent);
}
function sessionData(text) {
    try {
        const data = JSON.parse(text ?? "");
        return typeof data === "object" && data !== null && !Array.isArray(data) ? data : null;
    } catch  {
        return null;
    }
}
function onPageOrigin(url) {
    const page = globalThis;
    const href = page.location?.href;
    if (url === undefined || href === undefined) return null;
    try {
        const origin = page.origin ?? new URL(href).origin;
        const base = page.document?.baseURI ?? href;
        const parsed = new URL(url, base.startsWith("blob:") ? origin : base);
        parsed.pathname = parsed.pathname.replace(/\/{2,}/g, "/");
        return parsed.origin !== "null" && parsed.origin === origin ? parsed : null;
    } catch  {
        return null;
    }
}
function siteOf(root) {
    const path = root.searchParams.has("rest_route") ? `${root.pathname}/` : root.pathname.replace(/\/+$/, "").replace(/[^/]*$/, "");
    return path.replace(/[^/]+\.php\/+$/, "").replace(/\/+$/, "") + "/";
}
function within(url, root) {
    if (root === null) return false;
    if (url.searchParams.has("rest_route")) return siteOf(url) === siteOf(root);
    const path = (u)=>`${u.pathname.replace(/\/index\.php(?=\/)/, "").replace(/\/+$/, "")}/`;
    return !root.searchParams.has("rest_route") && path(url).startsWith(path(root));
}
const unstored = (url)=>`${url}${url.includes("?") ? "&" : "?"}_=${crypto.randomUUID?.() ?? String(Math.random()).slice(2)}`;
let pageHasSession = false;
function sessionAge() {
    const clock = globalThis.performance;
    const elapsed = ()=>Math.max(clock.now(), Date.now() - clock.timeOrigin);
    const page = clock.getEntriesByType("navigation")[0];
    const since = pageHasSession ? elapsed() : page?.fetchStart ?? elapsed();
    pageHasSession = true;
    return ()=>(Math.max(0, elapsed() - since) / 1000).toFixed(3);
}
const SAME_ORIGIN = {
    credentials: "same-origin",
    mode: "same-origin",
    cache: "no-store"
};
function createSession(options) {
    const named = onPageOrigin(options.root);
    if (options.root !== undefined && named === null) return null;
    const applies = (data)=>data !== null && (named === null || within(named, onPageOrigin(data.root))) ? data : null;
    const send = options.fetch ?? ((input, init)=>globalThis.fetch(input, init));
    const own = applies(pageData());
    const at = named ?? onPageOrigin(own?.root);
    const known = own !== null && (own.user !== undefined || own.nonce !== undefined || at === null);
    const age = own !== null && !known ? sessionAge() : null;
    const question = `${at?.origin ?? ""}${own?.session ?? `${at === null ? "/" : siteOf(at)}wp-admin/admin-ajax.php?action=spacepress_client`}`;
    let asking = null;
    const unexpected = (status)=>options.error(0, "network_error", `WordPress session: unexpected answer (HTTP ${status})`);
    async function get(url) {
        try {
            const res = await send(unstored(url), {
                ...SAME_ORIGIN,
                redirect: "manual"
            });
            const text = await res.text();
            return {
                status: res.status,
                body: res.ok || res.status === 409 ? sessionData(text) : null
            };
        } catch (e) {
            throw options.error(0, "network_error", "WordPress session", e);
        }
    }
    async function ask() {
        const { status, body } = await get(age === null ? question : `${question}&age=${age()}`);
        if (status === 409) throw options.error(409, "session_changed", "The WordPress login session changed. Reload the page.");
        let data = null;
        if (typeof body?.root === "string") data = applies(body);
        else if (own?.session !== undefined || (at === null ? ![
            400,
            404,
            405
        ].includes(status) : [
            408,
            425,
            429
        ].includes(status) || status >= 500)) throw unexpected(status);
        if (data === null) data = await whoami();
        session.data = data ?? own;
        session.nonce = session.data?.nonce;
        session.known = true;
        options.onData?.(session.data);
    }
    async function whoami() {
        const { status, body } = await get(options.me());
        if ([
            400,
            404,
            405
        ].includes(status)) return null;
        if (body === null || !("data" in body)) throw unexpected(status);
        return {
            ...own,
            root: options.root ?? own?.root ?? "/wp-json/",
            user: body.data?.id ?? 0
        };
    }
    const session = {
        data: own,
        get credentials () {
            return session.known || session.data !== null ? "same-origin" : "omit";
        },
        get root () {
            return options.root ?? session.data?.root;
        },
        known,
        nonce: own?.nonce,
        ready (write, signal) {
            if (session.known || !write && session.data !== null) return Promise.resolve();
            asking ??= ask().finally(()=>{
                asking = null;
            });
            const answered = write || at === null ? asking : asking.catch(()=>undefined);
            if (!signal) return answered;
            return new Promise((resolve, reject)=>{
                const abort = ()=>reject(signal.reason);
                if (signal.aborted) abort();
                signal.addEventListener("abort", abort, {
                    once: true
                });
                answered.then(resolve, reject).finally(()=>signal.removeEventListener("abort", abort));
            });
        },
        async renew () {
            const { nonceEndpoint, nonceSession } = session.data ?? {};
            if (typeof nonceEndpoint !== "string" || typeof nonceSession !== "string") return false;
            let res;
            let text;
            try {
                res = await send(unstored(nonceEndpoint), {
                    ...SAME_ORIGIN,
                    headers: {
                        "x-spacepress-rest-session": nonceSession
                    }
                });
                text = res.ok ? (await res.text()).trim() : "";
            } catch  {
                return false;
            }
            if (res.status === 409) throw options.error(409, "session_changed", "The WordPress login session changed. Reload the page.");
            if (!/^[a-z0-9]{10}$/i.test(text)) return false;
            session.nonce = text;
            return true;
        }
    };
    return session;
}
function nonceExpired(res, body) {
    return res.status === 403 && (body?.code === "rest_cookie_invalid_nonce" || res.headers?.get("spacepress-reason") === "rest_cookie_invalid_nonce");
}
function bodyNow(body) {
    if (body instanceof FormData) {
        const copy = new FormData();
        for (const [name, value] of body){
            if (typeof value === "string") copy.append(name, value);
            else copy.append(name, value, value.name);
        }
        return copy;
    }
    if (body instanceof URLSearchParams) return new URLSearchParams(body);
    return body instanceof ArrayBuffer || ArrayBuffer.isView(body) ? new Blob([
        body
    ]) : body;
}
function sessionFetch(session, send = (input, init)=>globalThis.fetch(input, init)) {
    let preservesOmit;
    return async (input, given = {})=>{
        const request = input instanceof Request ? input : null;
        const address = request?.url ?? String(input);
        const init = {
            ...given,
            body: bodyNow(given.body)
        };
        const headers = new Headers(init.headers ?? request?.headers);
        const url = onPageOrigin(address);
        const elsewhere = ()=>url === null || session.root !== undefined && !within(url, onPageOrigin(session.root));
        if (headers.has("authorization") || headers.has("x-wp-nonce") || (init.credentials ?? request?.credentials) === "omit" || elsewhere()) return send(request ?? address, given);
        if (request && init.credentials !== "same-origin" && init.credentials !== "include") {
            preservesOmit ??= new Request(address, {
                credentials: "omit"
            }).credentials === "omit";
            if (!preservesOmit) return send(request, given);
        }
        const kept = request?.clone();
        const method = (init.method ?? request?.method ?? "GET").toUpperCase();
        const overridden = headers.has("x-http-method-override") || url?.searchParams.has("_method") === true;
        await session.ready(overridden || method !== "GET" && method !== "HEAD", init.signal ?? request?.signal);
        if (elsewhere()) return send(kept ?? address, {
            ...init,
            headers
        });
        const attempt = ()=>{
            if (session.nonce !== undefined) headers.set("x-wp-nonce", session.nonce);
            if (session.data?.user !== undefined) headers.set("x-spacepress-user", String(session.data.user));
            return send(kept?.clone() ?? address, {
                ...init,
                headers,
                credentials: session.credentials
            });
        };
        let res = await attempt();
        const sent = headers.get("x-wp-nonce");
        if (sent !== null && res.status === 403 && !(init.body instanceof ReadableStream) && nonceExpired(res, await res.clone().json().catch(()=>null)) && await session.renew()) res = await attempt();
        const renewed = sent === null ? null : res.headers.get("x-wp-nonce");
        if (renewed) session.nonce = renewed;
        return res;
    };
}
function registry() {
    const g = globalThis;
    return g.__spRealtime ??= {
        waiters: new Set()
    };
}
export function registerRealtimeTransport(transport) {
    const r = registry();
    r.transport = transport;
    for (const wake of [
        ...r.waiters
    ])wake();
}
export class SpacePressError extends Error {
    status;
    code;
    detail;
    title;
    type;
    pointer;
    constructor(problem){
        super(problem.detail);
        this.name = "SpacePressError";
        this.status = problem.status;
        this.code = problem.code;
        this.detail = problem.detail;
        this.title = problem.title;
        this.type = problem.type;
        this.pointer = problem.pointer;
    }
}
function networkError(detail) {
    return new SpacePressError({
        type: "about:blank",
        title: "Network error",
        status: 0,
        code: "network",
        detail
    });
}
const failure = (label, e)=>networkError(`${label}: ${e instanceof Error ? e.message : String(e)}`);
const asError = (e)=>e instanceof SpacePressError ? e : networkError(String(e));
const isObject = (v)=>typeof v === "object" && v !== null && !Array.isArray(v);
function parseObject(text) {
    if (!text) return null;
    try {
        const v = JSON.parse(text);
        return isObject(v) ? v : null;
    } catch  {
        return null;
    }
}
function orderParam(order) {
    if (typeof order === "string") return order;
    if (!isObject(order)) return "";
    return Object.entries(order).filter(([, dir])=>dir === "asc" || dir === "desc").map(([col, dir])=>dir === "desc" ? `-${col}` : col).join(",");
}
function orderObject(order) {
    if (typeof order !== "string") return order;
    const out = {};
    for (const part of order.split(",").map((s)=>s.trim()).filter(Boolean)){
        out[part.replace(/^[-+]/, "")] = part.startsWith("-") ? "desc" : "asc";
    }
    return out;
}
function withJson(w) {
    const out = {};
    for (const [name, v] of Object.entries(w)){
        if (v === true) out[name] = true;
        else if (isObject(v)) {
            out[name] = {
                ...v,
                ...v.orderBy !== undefined ? {
                    orderBy: orderObject(v.orderBy)
                } : {},
                ...isObject(v.with) ? {
                    with: withJson(v.with)
                } : {}
            };
        }
    }
    return out;
}
function withParam(w) {
    if (!isObject(w)) return "";
    const json = withJson(w);
    const names = Object.keys(json);
    if (names.length === 0) return "";
    return names.some((n)=>json[n] !== true) ? JSON.stringify(json) : names.join(",");
}
function listParams(q) {
    const p = new URLSearchParams();
    if (!q) return p;
    if (q.where !== undefined) p.set("where", JSON.stringify(q.where));
    if (typeof q.status === "string") p.set("status", q.status);
    if (typeof q.locale === "string") p.set("locale", q.locale);
    if (typeof q.deleted === "string") p.set("deleted", q.deleted);
    if (q.orderBy !== undefined) {
        const order = orderParam(q.orderBy);
        if (order) p.set("orderBy", order);
    }
    if (typeof q.limit === "number") p.set("limit", String(q.limit));
    if (typeof q.offset === "number") p.set("offset", String(q.offset));
    if (typeof q.search === "string" && q.search !== "") p.set("search", q.search);
    const w = withParam(q.with);
    if (w) p.set("with", w);
    return p;
}
function liveArgs(q) {
    const args = {};
    if (!q) return args;
    const where = typeof q.status !== "string" ? q.where : q.where === undefined ? {
        status: q.status
    } : {
        AND: [
            q.where,
            {
                status: q.status
            }
        ]
    };
    if (where !== undefined) args.where = where;
    const order = orderObject(q.orderBy);
    if (isObject(order) && Object.keys(order).length > 0) args.orderBy = order;
    if (typeof q.limit === "number") args.limit = q.limit;
    if (typeof q.offset === "number") args.offset = q.offset;
    if (q.keyset !== undefined) args.keyset = q.keyset;
    if (typeof q.cursor === "string") args.cursor = q.cursor;
    if (typeof q.search === "string" && q.search !== "") args.search = q.search;
    if (typeof q.locale === "string") args.locale = q.locale;
    if (typeof q.deleted === "string") args.deleted = q.deleted;
    if (isObject(q.with)) {
        const w = withJson(q.with);
        if (Object.keys(w).length > 0) args.with = w;
    }
    return args;
}
function stableStringify(value, preserveOrder = false, inWhere = false) {
    if (value === null || typeof value !== "object") return JSON.stringify(value);
    if (Array.isArray(value)) return `[${value.map((item)=>item === undefined ? "null" : stableStringify(item, preserveOrder, inWhere)).join(",")}]`;
    const entries = Object.entries(value).filter(([, v])=>v !== undefined);
    if (!preserveOrder) entries.sort(([a], [b])=>a < b ? -1 : a > b ? 1 : 0);
    return `{${entries.map(([k, v])=>`${JSON.stringify(k)}:${stableStringify(v, preserveOrder || !inWhere && k === "orderBy", inWhere || k === "where")}`).join(",")}}`;
}
function parseRevisionsHeader(header) {
    if (!header) return null;
    const out = {};
    let count = 0;
    for (const part of header.split(",")){
        const trimmed = part.trim();
        if (!trimmed) continue;
        const colon = trimmed.lastIndexOf(":");
        if (colon <= 0) continue;
        const topic = trimmed.slice(0, colon).trim();
        const rev = Number(trimmed.slice(colon + 1).trim());
        if (topic && Number.isInteger(rev) && rev >= 0) {
            out[topic] = rev;
            count++;
        }
    }
    return count > 0 ? out : null;
}
const seg = (v)=>encodeURIComponent(String(v));
function inputQuery(input) {
    return Object.keys(input).length === 0 ? undefined : new URLSearchParams({
        input: JSON.stringify(input)
    });
}
function encodeCursor(offset) {
    return base64url(new TextEncoder().encode(JSON.stringify({
        offset
    })));
}
function decodeCursor(cursor) {
    try {
        const text = atob(cursor.replace(/-/g, "+").replace(/_/g, "/"));
        const m = /^\{"offset":([1-9][0-9]{0,14})\}$/.exec(text);
        if (m) return Number(m[1]);
    } catch  {}
    throw invalidQuery("cursor is not one paginate() returned", "/cursor");
}
function keysetError(q) {
    if (q.keyset !== "asc" && q.keyset !== "desc") return invalidQuery("keyset must be asc or desc", "/keyset");
    for (const option of [
        "orderBy",
        "offset",
        "deleted"
    ]){
        if (q[option] !== undefined) return invalidQuery(`${option} cannot be combined with keyset`, `/${option}`);
    }
    if (q.cursor != null && typeof q.cursor !== "string") return invalidQuery("cursor must be a string", "/cursor");
    if (q.limit !== undefined && !(Number.isInteger(q.limit) && q.limit >= 1)) return invalidQuery("limit must be a positive integer", "/limit");
}
function invalidInput(detail, pointer) {
    return new SpacePressError({
        type: "about:blank",
        title: "Invalid input",
        status: 422,
        code: "invalid_input",
        detail,
        pointer
    });
}
function writeConditions(options, patch, hasRev) {
    const given = isObject(options) ? options : {};
    const inPatch = isObject(patch) ? patch : {};
    if (given.ifUnmodifiedSince !== undefined) {
        throw invalidInput("ifUnmodifiedSince can't be checked: SpacePress compares revisions, not dates. Send the row's _rev as ifMatch", "/ifUnmodifiedSince");
    }
    const revs = new Set([
        inPatch._rev,
        given._rev,
        given.ifMatch
    ].filter((rev)=>rev !== undefined));
    if (revs.size > 1) throw invalidInput("The write names two different revisions", "/ifMatch");
    const [rev] = revs;
    if (rev !== undefined && (typeof rev !== "string" || rev === "")) throw invalidInput("Send the _rev a read returned", "/ifMatch");
    if (rev !== undefined && !hasRev) throw invalidInput("Rows of this kind have no _rev, so the write can't be conditional", "/ifMatch");
    return {
        ...rev !== undefined ? {
            _rev: rev
        } : {},
        ...inPatch.takeover || given.takeover ? {
            takeover: true
        } : {}
    };
}
function invalidQuery(detail, pointer) {
    return new SpacePressError({
        type: "about:blank",
        title: "Invalid query",
        status: 400,
        code: "invalid_query",
        detail,
        pointer
    });
}
const DEFAULT_API = "/spacepress/v1";
const MAX_SYNC_TOPICS = 32;
const SYNC_TRUST_MS = 300_000;
function endpoints(url) {
    const [path, search = ""] = url.split(/\?(.*)/s, 2);
    const trimmed = path.replace(/\/+$/, "");
    const suffix = search ? `?${search}` : "";
    const params = new URLSearchParams(search);
    const restRoute = params.get("rest_route");
    if (restRoute !== null) {
        const route = restRoute.replace(/^\/*/, "/").replace(/\/+$/, "");
        params.set("rest_route", "");
        return {
            root: `${path}?${params}`,
            api: route || DEFAULT_API
        };
    }
    const prefix = /\/wp-json(?=\/|$)/.exec(trimmed);
    if (prefix) {
        const split = prefix.index + "/wp-json".length;
        const route = trimmed.slice(split).replace(/^\/*/, "/").replace(/\/+$/, "");
        return {
            root: trimmed.slice(0, split) + suffix,
            api: route || DEFAULT_API
        };
    }
    if (trimmed.endsWith(DEFAULT_API)) return {
        root: trimmed.slice(0, -DEFAULT_API.length) + suffix,
        api: DEFAULT_API
    };
    return {
        root: `${trimmed}/wp-json` + suffix,
        api: DEFAULT_API
    };
}
function restUrl(root, route, query) {
    const [path, search = ""] = root.split(/\?(.*)/s, 2);
    const params = new URLSearchParams(search);
    const restRoute = params.get("rest_route");
    if (restRoute !== null) {
        params.set("rest_route", restRoute.replace(/\/+$/, "") + route);
        return `${path}?${params}${query ? `&${query}` : ""}`;
    }
    const suffix = [
        search,
        query
    ].filter(Boolean).join("&");
    return path.replace(/\/+$/, "") + route + (suffix ? `?${suffix}` : "");
}
const API = "app:";
const browser = ()=>globalThis;
const PKCE_KEY = "spacepress.auth.pkce";
const SCOPES = [
    "openid",
    "profile",
    "email"
];
function base64url(bytes) {
    let bin = "";
    for (const b of bytes)bin += String.fromCharCode(b);
    return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
function randomString(bytes) {
    return base64url(crypto.getRandomValues(new Uint8Array(bytes)));
}
async function s256(verifier) {
    return base64url(new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(verifier))));
}
function authError(status, code, detail) {
    return new SpacePressError({
        type: "about:blank",
        title: code,
        status,
        code,
        detail
    });
}
const refreshes = new Map();
export function bind(schema) {
    return (options = {})=>createClient(schema, options);
}
export function createClient(SCHEMA, options = {}) {
    if (!SCHEMA || typeof SCHEMA !== "object" || !SCHEMA.collections) {
        throw new TypeError("createClient(schema, options?) requires a SpacePress SCHEMA descriptor (or use bind(SCHEMA))");
    }
    const givenApi = options.api === undefined ? undefined : "/" + options.api.replace(/^\/+|\/+$/g, "");
    const given = givenApi !== undefined && options.url !== undefined ? {
        root: options.url,
        api: givenApi
    } : null;
    let { root, api } = given ?? endpoints(options.url ?? "/wp-json");
    const session = options.wordpress === true || options.wordpress !== false && options.fetch === undefined && options.headers === undefined && options.nonce === undefined && options.auth === undefined ? createSession({
        root: options.url === undefined ? undefined : root,
        me: ()=>restUrl(root, `${api}/me`),
        fetch: (input, init)=>doFetch(input, init),
        error: (status, code, detail, cause)=>status !== 0 ? authError(status, code, detail) : cause === undefined ? networkError(detail) : failure(detail, cause),
        onData: (data)=>{
            asked = true;
            useSite(data);
            if (sseRestart !== null) syncTransport();
            else connect();
        }
    }) : null;
    let asked = session === null || session.data !== null;
    function useSite(data) {
        if (options.url !== undefined) return;
        if (typeof data?.root === "string" && data.root !== "") root = data.root;
        if (givenApi !== undefined) api = givenApi;
        else if (typeof data?.api === "string" && data.api.startsWith("/")) api = data.api;
    }
    const site = session?.data ?? (options.wordpress === false || options.url !== undefined ? null : pageData());
    useSite(site);
    const pageNonce = ()=>options.nonce === undefined || options.nonce === site?.nonce ? session?.nonce : undefined;
    const currentNonce = ()=>pageNonce() ?? options.nonce;
    const hasAuthHeader = Object.keys(options.headers ?? {}).some((k)=>k.toLowerCase() === "authorization");
    const base = (options.url ?? "/wp-json/spacepress/v1").replace(/\/+$/, "");
    const app = SCHEMA.app;
    const authOpts = options.auth ?? {};
    const guests = authOpts.guests ?? authOpts.autoGuest;
    const doFetch = (input, init)=>(options.fetch ?? globalThis.fetch)(input, init);
    const storageKey = `spacepress.auth:${base}`;
    let memory = {};
    function stored() {
        if (authOpts.storage !== "session") return memory;
        return parseObject(browser().sessionStorage?.getItem(storageKey)) ?? {};
    }
    function store(next) {
        if (authOpts.storage !== "session") {
            memory = next;
            return;
        }
        browser().sessionStorage?.setItem(storageKey, JSON.stringify(next));
    }
    function held() {
        const v = stored();
        return typeof v.accessToken === "string" && typeof v.refreshToken === "string" ? v : null;
    }
    const sidOf = (v)=>v?.sid ?? v?.accessToken ?? "";
    const currentSid = ()=>sidOf(stored());
    function switchTo(next, from) {
        if (currentSid() !== from) return false;
        store({
            ...next ?? {},
            sid: randomString(12)
        });
        identityChanged();
        return true;
    }
    function hold(next, sid) {
        store({
            ...next,
            sid
        });
    }
    const expiresAt = (expiresIn)=>Date.now() + expiresIn * 1000;
    async function call(url, init, label, early) {
        let res;
        let text;
        try {
            res = await doFetch(url, init);
            if (early?.(res)) return {
                res,
                parsed: undefined
            };
            text = await res.text();
        } catch (e) {
            if (init.signal?.aborted || e instanceof Error && e.name === "AbortError") throw e;
            throw failure(label, e);
        }
        try {
            return {
                res,
                parsed: text === "" ? undefined : JSON.parse(text)
            };
        } catch  {
            const error = networkError(`${label}: HTTP ${res.status} with a non-JSON body`);
            throw res.ok ? error : Object.assign(error, {
                cause: {
                    status: res.status
                }
            });
        }
    }
    const sendsNonce = (tokens)=>currentNonce() !== undefined && (options.nonce !== undefined || !tokens);
    const bearerExpired = (error)=>error.status === 401 && (error.code === "unauthenticated" || error.code === "invalid_token");
    const refreshFor = async (tokens, started)=>currentSid() === started && await renew(tokens) && currentSid() === started;
    const appRoute = (route)=>route.startsWith(API) ? api + route.slice(API.length) : route;
    async function exchange(method, route, send, retried, early) {
        const body = send.form ?? (send.json === undefined ? undefined : JSON.stringify(send.json));
        if (session && !session.known) await session.ready((send.account || method !== "GET" && route !== `${API}/_live`) && !send.anonymous && !held() && !hasAuthHeader, send.signal);
        const path = appRoute(route);
        const headers = {
            accept: "application/json"
        };
        const tokens = send.anonymous ? null : held();
        const started = currentSid();
        if (tokens) headers.authorization = `Bearer ${tokens.accessToken}`;
        const sendNonce = sendsNonce(tokens);
        const nonce = sendNonce ? currentNonce() : undefined;
        if (nonce !== undefined) headers["x-wp-nonce"] = nonce;
        if (typeof body === "string") headers["content-type"] = "application/json";
        for (const [k, v] of Object.entries({
            ...send.headers,
            ...options.headers
        }))headers[k.toLowerCase()] = v;
        if (session?.data?.user !== undefined && !headers.authorization) headers["x-spacepress-user"] = String(session.data.user);
        const init = {
            method,
            headers,
            body,
            ...send.signal ? {
                signal: send.signal
            } : {}
        };
        if (sendNonce) init.credentials = "same-origin";
        else if (tokens) init.credentials = "omit";
        else if (session && !headers.authorization) init.credentials = session.credentials;
        const sentPageNonce = nonce !== undefined && pageNonce() === nonce && headers["x-wp-nonce"] === nonce;
        const address = restUrl(root, path, send.query?.toString());
        const label = `${method} ${path}`;
        let { res, parsed } = await call(address, init, label, early);
        if (session && sentPageNonce && !retried && currentSid() === started && nonceExpired(res, parsed)) {
            if (await session.renew() && currentSid() === started) {
                headers["x-wp-nonce"] = session.nonce;
                ({ res, parsed } = await call(address, init, label, early));
                retried = true;
            }
        }
        const renewed = sentPageNonce ? res.headers?.get("x-wp-nonce") : null;
        if (session && renewed) session.nonce = renewed;
        const bearer = tokens !== null && headers.authorization === `Bearer ${tokens.accessToken}` ? tokens : null;
        return {
            res,
            parsed,
            label,
            tokens,
            bearer,
            started,
            retried,
            authorized: headers.authorization !== undefined
        };
    }
    async function request(method, path, send = {}, retried = false) {
        const answer = await exchange(method, path, send, retried);
        const { res, parsed, label, tokens, bearer, started } = answer;
        if (res.ok) {
            const revs = parseRevisionsHeader(res.headers?.get("x-spacepress-revisions"));
            if (revs) {
                const isRead = path === `${API}/_live` || path === `${API}/_sync`;
                applyTopicRevisions(revs, !isRead && send.onRevisions === undefined);
                send.onRevisions?.(revs);
            }
            return unwrapped(parsed, send, label);
        }
        const error = toError(res, parsed);
        if (bearerExpired(error) && !send.anonymous && !answer.retried) {
            if (bearer) {
                if (await refreshFor(bearer, started)) return request(method, path, send, true);
            } else if (!tokens && guests && method !== "GET" && !answer.authorized) {
                if (!held()) await startGuest(started).catch(()=>undefined);
                if (guestSid !== "" && currentSid() === guestSid && guestFromSid === started) return request(method, path, send, true);
            }
        }
        throw error;
    }
    function unwrapped(parsed, send, label) {
        if (send.raw) return parsed === undefined ? null : parsed;
        if (!isObject(parsed) || !("data" in parsed)) throw networkError(`${label}: response has no data`);
        return send.envelope ? {
            rows: parsed.data,
            cursor: parsed.cursor ?? null
        } : parsed.data;
    }
    async function ability(name, input, annotations = {}, onRevisions, signal, anonymous = false) {
        const full = `${app}/${name}`;
        const route = `/wp-abilities/v1/abilities/${full}/run`;
        const method = annotations.readonly ? "GET" : annotations.destructive && annotations.idempotent ? "DELETE" : "POST";
        if (method === "POST") return request("POST", route, {
            json: {
                input
            },
            raw: true,
            onRevisions,
            anonymous
        });
        return request(method, route, {
            query: inputQuery(input),
            raw: true,
            onRevisions,
            signal,
            anonymous
        });
    }
    function renew(sent) {
        const current = held();
        if (!current) return Promise.resolve(false);
        if (current.accessToken !== sent.accessToken) return Promise.resolve(true);
        const key = `${authOpts.storage === "session" ? storageKey : clientKey}#${currentSid()}`;
        const shared = refreshes.get(key);
        if (shared) return shared;
        const started = refresh(current).finally(()=>{
            if (refreshes.get(key) === started) refreshes.delete(key);
        });
        refreshes.set(key, started);
        return started;
    }
    const clientKey = `memory:${randomString(9)}`;
    async function refresh(current) {
        const started = currentSid();
        const keep = (next)=>{
            if (currentSid() !== started) return false;
            hold(next, started);
            return true;
        };
        try {
            const clientId = current.clientId ?? authOpts.clientId ?? "";
            const out = await issuerPost("/token", {
                grant_type: "refresh_token",
                refresh_token: current.refreshToken,
                client_id: clientId
            });
            return keep({
                accessToken: out.access_token,
                refreshToken: out.refresh_token,
                expiresAt: expiresAt(out.expires_in),
                ...current.clientId !== undefined ? {
                    clientId: current.clientId
                } : {},
                ...(out.id_token ?? current.idToken) !== undefined ? {
                    idToken: out.id_token ?? current.idToken
                } : {}
            });
        } catch (e) {
            if (!(e instanceof SpacePressError) || e.status !== 0) switchTo(null, started);
            return false;
        }
    }
    function adopt(out, from) {
        const adopted = switchTo({
            accessToken: out.accessToken,
            refreshToken: out.refreshToken,
            expiresAt: expiresAt(out.expiresIn),
            ...typeof out.clientId === "string" ? {
                clientId: out.clientId
            } : {}
        }, from);
        if (!adopted) throw authError(409, "session_changed", "Another sign-in or sign-out happened first");
        return out.user;
    }
    let guestSid = "";
    let guestFromSid = "";
    let guestFromNobody = false;
    const guestings = new Map();
    function startGuest(from) {
        const existing = guestings.get(from);
        if (existing) return existing;
        const nobody = !held();
        const started = request("POST", `${API}/auth/guest`, {
            json: {},
            anonymous: true
        }).then((out)=>{
            const user = adopt(out, from);
            guestFromSid = from;
            guestFromNobody = nobody;
            guestSid = currentSid();
            return user;
        }).finally(()=>{
            if (guestings.get(from) === started) guestings.delete(from);
        });
        guestings.set(from, started);
        return started;
    }
    let issuerUrl = authOpts.issuer?.replace(/\/+$/, "");
    async function issuer() {
        if (issuerUrl === undefined) {
            const config = await request("GET", `${API}/auth/config`, {
                anonymous: true
            });
            if (typeof config.issuer !== "string") throw authError(400, "not_supported", "This app has no sign-in issuer");
            issuerUrl = config.issuer.replace(/\/+$/, "");
        }
        return issuerUrl;
    }
    async function issuerPost(path, form, accessToken) {
        const url = await issuer() + path;
        const headers = {
            "content-type": "application/x-www-form-urlencoded"
        };
        if (accessToken !== undefined) headers.authorization = `Bearer ${accessToken}`;
        const { res, parsed } = await call(url, {
            method: "POST",
            headers,
            body: new URLSearchParams(form).toString()
        }, `POST ${url}`);
        if (res.ok) return parsed;
        const body = isObject(parsed) ? parsed : {};
        const code = typeof body.error === "string" ? body.error : "http_error";
        throw authError(res.status, code, typeof body.error_description === "string" ? body.error_description : `HTTP ${res.status}`);
    }
    function scope() {
        const asked = authOpts.scopes ?? SCOPES;
        const unknown = asked.filter((s)=>!SCOPES.includes(s));
        if (unknown.length > 0) console.warn(`SpacePress sign-in has no scope ${unknown.join(", ")}: only ${SCOPES.join(", ")}`);
        return SCOPES.filter((s)=>s === "openid" || asked.includes(s) || unknown.length === asked.length).join(" ");
    }
    async function offers(provider) {
        const config = await request("GET", `${API}/auth/config`, {
            anonymous: true
        }).catch(()=>null);
        return Array.isArray(config?.providers) && config.providers.includes(provider);
    }
    async function redirectToIssuer({ provider, redirectUri = authOpts.redirectUri, returnTo }, extra) {
        const { clientId } = authOpts;
        if (!clientId || !redirectUri) throw authError(400, "invalid_input", "auth.clientId and auth.redirectUri are required to sign in");
        const { sessionStorage, location } = browser();
        if (!sessionStorage || !location) throw authError(400, "not_supported", "Redirect sign-in needs a browser");
        const verifier = randomString(64);
        const state = randomString(32);
        const nonce = randomString(32);
        const params = new URLSearchParams({
            response_type: "code",
            client_id: clientId,
            redirect_uri: redirectUri,
            scope: scope(),
            state,
            nonce,
            code_challenge: await s256(verifier),
            code_challenge_method: "S256",
            ...extra
        });
        const authorize = `/authorize?${params}`;
        const url = await issuer() + (provider !== undefined && await offers(provider) ? `/provider/start?${new URLSearchParams({
            provider,
            return_to: authorize
        })}` : authorize);
        sessionStorage.setItem(PKCE_KEY, JSON.stringify({
            verifier,
            state,
            nonce,
            redirectUri,
            ...returnTo !== undefined ? {
                returnTo
            } : {}
        }));
        location.assign(url);
        return new Promise(()=>{});
    }
    const auth = {
        signIn (opts = {}) {
            return redirectToIssuer(opts, {});
        },
        async handleCallback (url) {
            const { sessionStorage, location } = browser();
            const given = typeof url === "string" ? new URLSearchParams(url.split("#")[0].split("?")[1] ?? "") : null;
            const params = given?.has("state") ? given : new URLSearchParams(location?.search ?? "");
            let pkce = {};
            try {
                pkce = parseObject(sessionStorage?.getItem(PKCE_KEY)) ?? {};
            } catch  {}
            const state = params.get("state");
            if (typeof pkce.state !== "string" || typeof pkce.verifier !== "string" || state !== pkce.state) {
                throw authError(400, "invalid_state", "This sign-in response does not match a sign-in started here");
            }
            sessionStorage?.removeItem(PKCE_KEY);
            const failed = params.get("error");
            if (failed) throw authError(400, failed, params.get("error_description") ?? failed);
            const code = params.get("code");
            if (!code) throw authError(400, "invalid_input", "The sign-in response has no code");
            const clientId = authOpts.clientId ?? "";
            const from = currentSid();
            const out = await issuerPost("/token", {
                grant_type: "authorization_code",
                code,
                redirect_uri: typeof pkce.redirectUri === "string" ? pkce.redirectUri : authOpts.redirectUri ?? "",
                client_id: clientId,
                code_verifier: pkce.verifier
            });
            if (!switchTo({
                accessToken: out.access_token,
                refreshToken: out.refresh_token,
                expiresAt: expiresAt(out.expires_in),
                clientId,
                ...out.id_token !== undefined ? {
                    idToken: out.id_token
                } : {}
            }, from)) throw authError(409, "session_changed", "Another sign-in or sign-out happened first");
            const user = await auth.me();
            if (!user) throw authError(401, "unauthenticated", "The issuer's tokens were not accepted");
            if (typeof pkce.returnTo === "string" && location && authOpts.storage === "session") {
                let to = null;
                try {
                    to = new URL(pkce.returnTo, location.href);
                } catch  {
                    to = null;
                }
                if (to && to.origin === new URL(location.href).origin) location.assign(to.href);
            }
            return user;
        },
        guest: ()=>startGuest(currentSid()),
        async upgrade () {
            const current = held();
            if (!current) throw authError(401, "unauthenticated", "Only a guest session can be upgraded");
            const { handoff } = await issuerPost("/handoff", {}, current.accessToken);
            return redirectToIssuer({}, {
                handoff
            });
        },
        me: ()=>request("GET", `${API}/me`, {
                account: true
            }),
        async signOut (opts = {}) {
            const current = held();
            const from = currentSid();
            if (!current) {
                switchTo(null, from);
                return;
            }
            try {
                await issuerPost("/revoke", {
                    token: current.refreshToken,
                    client_id: current.clientId ?? authOpts.clientId ?? ""
                });
            } catch (e) {
                if (!(e instanceof SpacePressError && e.status === 401)) throw e;
            } finally{
                switchTo(null, from);
            }
            if (opts.returnTo !== undefined && current.idToken !== undefined) {
                const params = new URLSearchParams({
                    id_token_hint: current.idToken,
                    post_logout_redirect_uri: opts.returnTo
                });
                browser().location?.assign(`${await issuer()}/logout?${params}`);
            }
        },
        session () {
            const current = held();
            return current ? {
                accessToken: current.accessToken,
                refreshToken: current.refreshToken,
                expiresAt: current.expiresAt
            } : null;
        },
        onChange (listener) {
            const entry = {
                listener
            };
            sessionListeners.add(entry);
            return ()=>void sessionListeners.delete(entry);
        }
    };
    const sessionListeners = new Set();
    let wasSignedIn = held() !== null;
    async function announceSession() {
        const tokens = held();
        const sid = currentSid();
        const signedOut = wasSignedIn && tokens === null;
        wasSignedIn = tokens !== null;
        if (sessionListeners.size === 0 || tokens === null && !signedOut) return;
        let session = null;
        if (tokens !== null) {
            const user = await auth.me().catch(()=>null);
            if (currentSid() !== sid) return;
            session = {
                user,
                authenticated: true,
                guest: user?.role === "guest",
                expiresAt: new Date((held() ?? tokens).expiresAt).toISOString()
            };
        }
        for (const { listener } of [
            ...sessionListeners
        ])guarded(()=>listener(session));
    }
    const rtOpts = options.realtime ?? {};
    const pollOpt = rtOpts.pollMs;
    const pollMs = pollOpt === false ? false : typeof pollOpt === "number" ? pollOpt : pollOpt?.max ?? 30_000;
    const livePollMs = rtOpts.livePollMs === undefined ? 60_000 : rtOpts.livePollMs;
    const listeners = new Set();
    const statusListeners = new Set();
    let disconnect = null;
    let live = false;
    let poller = null;
    let pollerLive = false;
    const dispatch = (notice)=>{
        for (const l of [
            ...listeners
        ]){
            if (notice === null ? l.poll : l.collections === null || notice.changes.some((c)=>l.collections?.has(c.collection))) l.onChange(notice);
        }
    };
    const syncPolling = ()=>{
        const every = live ? livePollMs : pollMs;
        const want = [
            ...listeners
        ].some((l)=>l.poll) && every !== false;
        if (poller !== null && (!want || pollerLive !== live)) {
            clearTimeout(poller);
            poller = null;
        }
        if (!want || poller !== null) return;
        pollerLive = live;
        const delay = live ? Math.round(every * (0.8 + Math.random() * 0.4)) : every;
        poller = setTimeout(()=>{
            poller = null;
            dispatch(null);
            syncPolling();
        }, delay);
    };
    const EventSourceCtor = rtOpts.EventSource ?? globalThis.EventSource;
    let sseDisabled = false;
    let sseReconnects = 0;
    let sseRestart = null;
    const sseWanted = ()=>asked && !sseDisabled && !held() && !hasAuthHeader && rtOpts.transport === undefined && !registry().transport && typeof EventSourceCtor === "function" && (rtOpts.sse === true || rtOpts.sse !== false && (session?.data ?? site)?.sse === true);
    const createSseTransport = ()=>({
            connect (deliverNotice, setStatus) {
                let source = null;
                let closed = false;
                let currentTopicNames = "";
                const drop = ()=>{
                    source?.close();
                    source = null;
                    currentTopicNames = "";
                };
                const frame = (data)=>{
                    const payload = JSON.parse(data);
                    if (isObject(payload?.revisions)) applyTopicRevisions(payload.revisions, false);
                    return payload;
                };
                const open = ()=>{
                    if (closed || sseDisabled || typeof EventSourceCtor !== "function" || held() || hasAuthHeader) {
                        drop();
                        if (!closed) setStatus("down");
                        return;
                    }
                    const map = subscribedTopics();
                    const names = Object.keys(map).sort();
                    if (names.length === 0 || names.length > MAX_SYNC_TOPICS) {
                        drop();
                        setStatus("down");
                        return;
                    }
                    const topicNamesKey = names.join(",");
                    if (source && topicNamesKey === currentTopicNames) return;
                    source?.close();
                    currentTopicNames = topicNamesKey;
                    const topicsParam = names.map((t)=>`${t}:${map[t] ?? 0}`).join(",");
                    const params = new URLSearchParams({
                        topics: topicsParam
                    });
                    const sendCreds = sendsNonce(held());
                    const nonce = currentNonce();
                    if (sendCreds && nonce !== undefined) params.set("_wpnonce", nonce);
                    const url = restUrl(root, appRoute(`${API}/_events`), params.toString());
                    source = new EventSourceCtor(url, sendCreds ? {
                        withCredentials: true
                    } : undefined);
                    source.addEventListener("open", ()=>{
                        if (closed) return;
                        sseReconnects = 0;
                        setStatus("live");
                    });
                    source.addEventListener("ready", (ev)=>{
                        if (closed || typeof ev.data !== "string") return;
                        try {
                            frame(ev.data);
                        } catch  {}
                        setStatus("live");
                    });
                    source.addEventListener("invalidate", (ev)=>{
                        if (closed || typeof ev.data !== "string") return;
                        try {
                            const payload = frame(ev.data);
                            const changed = Array.isArray(payload?.changed) ? payload.changed.filter((c)=>typeof c === "string") : [];
                            if (changed.length > 0) {
                                deliverNotice({
                                    id: ev.lastEventId || randomString(8),
                                    at: new Date().toISOString(),
                                    changes: changed.map((collection)=>({
                                            collection,
                                            ops: [
                                                "update"
                                            ],
                                            ids: null
                                        }))
                                });
                            }
                        } catch  {}
                    });
                    source.addEventListener("error", ()=>{
                        if (closed) return;
                        setStatus("down");
                        sseReconnects++;
                        if (source?.readyState === 2 || sseReconnects >= 3) {
                            sseDisabled = true;
                            source?.close();
                            source = null;
                        }
                    });
                };
                sseRestart = open;
                open();
                return ()=>{
                    closed = true;
                    if (sseRestart === open) sseRestart = null;
                    source?.close();
                    source = null;
                };
            }
        });
    const connect = ()=>{
        if (disconnect !== null || listeners.size === 0 || rtOpts.transport === false) return;
        const transport = rtOpts.transport ?? registry().transport ?? (sseWanted() ? createSseTransport() : undefined);
        if (!transport || typeof transport.connect !== "function") return;
        registry().waiters.delete(connect);
        let current = true;
        const stop = transport.connect((notice)=>{
            if (current && isObject(notice) && Array.isArray(notice.changes)) dispatch(notice);
        }, (state)=>{
            if (!current) return;
            const was = live;
            live = state === "live";
            syncPolling();
            if (live && !was) dispatch(null);
            if (live !== was) for (const changed of [
                ...statusListeners
            ])changed();
        });
        disconnect = ()=>{
            current = false;
            live = false;
            stop();
        };
    };
    const realtime = {
        subscribe (collections, onChange) {
            const entry = {
                collections: collections === null ? null : new Set(collections),
                poll: collections !== null,
                onChange
            };
            listeners.add(entry);
            registry().waiters.add(connect);
            connect();
            syncPolling();
            return ()=>{
                listeners.delete(entry);
                if (listeners.size === 0) {
                    registry().waiters.delete(connect);
                    disconnect?.();
                    disconnect = null;
                }
                syncPolling();
            };
        }
    };
    const subscriptions = new Map();
    const overlaysByKey = new Map();
    const MAX_CACHE_ENTRIES = 200;
    const cacheEntries = new Map();
    const touchCache = (key, entry)=>{
        cacheEntries.delete(key);
        cacheEntries.set(key, entry);
        if (cacheEntries.size > MAX_CACHE_ENTRIES) {
            const oldest = cacheEntries.keys().next().value;
            if (oldest !== undefined) {
                cacheEntries.delete(oldest);
                if (!subscriptions.has(oldest)) overlaysByKey.delete(oldest);
            }
        }
    };
    const topicRevisions = new Map();
    const syncEnabled = rtOpts.sync !== false;
    let syncSupported = true;
    const inFlight = new Map();
    const abortUnsubscribed = (key)=>{
        for (const entry of inFlight.values()){
            entry.keys.delete(key);
            if (entry.keys.size === 0) entry.controller.abort();
        }
    };
    const subscribedTopics = ()=>{
        const out = {};
        for (const s of subscriptions.values()){
            for (const dep of s.deps)out[dep] = topicRevisions.get(dep) ?? 0;
        }
        return out;
    };
    const applyTopicRevisions = (revs, invalidateOnBump = true)=>{
        const bumped = [];
        for (const [topic, rev] of Object.entries(revs)){
            if (typeof rev !== "number" || !Number.isInteger(rev) || rev < 0) continue;
            const prev = topicRevisions.get(topic);
            if (prev === undefined || rev > prev) {
                topicRevisions.set(topic, rev);
                if (prev !== undefined || invalidateOnBump) bumped.push(topic);
            }
        }
        if (invalidateOnBump && bumped.length > 0 && subscriptions.size > 0) {
            markTopicsDue(bumped);
            if (!hidden()) kick();
        }
        return bumped;
    };
    let serverWindow = {
        min: 2_000,
        max: 30_000
    };
    const adoptPoll = (poll)=>{
        const { minMs, maxMs } = poll ?? {};
        if (typeof minMs === "number" && typeof maxMs === "number" && minMs > 0 && maxMs >= minMs) serverWindow = {
            min: minMs,
            max: maxMs
        };
    };
    const bounds = ()=>typeof pollOpt === "number" ? {
            min: pollOpt,
            max: pollOpt
        } : {
            min: (pollOpt || {}).min ?? serverWindow.min,
            max: (pollOpt || {}).max ?? serverWindow.max
        };
    let gap = bounds().min;
    let liveTimer = null;
    let liveAt = 0;
    let asking = false;
    let askAgain = false;
    let nonTimerKick = false;
    let kicked = false;
    let sent = 0;
    let writes = 0;
    let stopNotices = null;
    let askedAs = currentSid();
    const forget = ()=>{
        askedAs = currentSid();
        cacheEntries.clear();
        overlaysByKey.clear();
        topicRevisions.clear();
        for (const s of subscriptions.values()){
            s.sid = askedAs;
            s.due = true;
            s.pendingRetry = false;
            unconfirm(s, true);
            s.error = undefined;
        }
        gap = bounds().min;
        void announceSession();
    };
    const syncTransport = ()=>{
        if (subscriptions.size === 0) return;
        if (sseRestart !== null || disconnect === null && sseWanted()) {
            disconnect?.();
            disconnect = null;
            connect();
            if (disconnect === null && listeners.size > 0) registry().waiters.add(connect);
            syncPolling();
            reschedule(true);
        }
    };
    const syncIdentity = ()=>{
        if (currentSid() !== askedAs) {
            forget();
            syncTransport();
        }
    };
    const page = ()=>globalThis.document;
    const hidden = ()=>page()?.visibilityState === "hidden" || page()?.prerendering === true;
    const markDue = (which)=>{
        for (const s of subscriptions.values())if (which(s)) s.due = true;
    };
    const anyDep = (s, test)=>{
        for (const d of s.deps)if (test(d)) return true;
        return false;
    };
    const markTopicsDue = (topics)=>{
        const set = new Set(topics);
        markDue((s)=>anyDep(s, (d)=>set.has(d)));
    };
    const unconfirm = (s, dropData)=>{
        s.token = undefined;
        s.revisions.clear();
        s.lastFullAt = 0;
        if (dropData) {
            s.has = false;
            s.data = undefined;
        }
    };
    const guarded = (fn)=>{
        try {
            fn();
        } catch (e) {
            const report = globalThis.reportError;
            if (typeof report === "function") report(e);
            else console.error(e);
        }
    };
    const fail = (s, error)=>{
        s.failed = error !== s.error;
        for (const to of [
            ...s.subscribers
        ])guarded(()=>to.onError?.(error));
    };
    const notFoundError = (kind)=>new SpacePressError({
            type: "about:blank",
            title: "Not found",
            status: 404,
            code: "not_found",
            detail: `No ${kind} row`
        });
    const effectiveData = (confirmed, key)=>{
        const list = overlaysByKey.get(key);
        if (!list || list.length === 0) return confirmed;
        return list.reduce((current, overlay)=>overlay.sid === askedAs ? overlay.apply(current) : current, confirmed);
    };
    const deliver = (s, to)=>{
        syncIdentity();
        if (s.sid !== askedAs) return;
        if (s.error) return guarded(()=>to.onError?.(s.error));
        if (!s.has) return;
        if (s.descriptor.op === "get" && s.data === null) return guarded(()=>to.onError?.(notFoundError(s.descriptor.kind)));
        const data = effectiveData(s.data, s.key);
        guarded(()=>to.onData(data));
    };
    const emit = (s)=>{
        for (const to of [
            ...s.subscribers
        ])deliver(s, to);
    };
    const reschedule = (restart = false)=>{
        const every = live ? livePollMs : pollOpt === false ? false : [
            ...subscriptions.values()
        ].every((s)=>s.run) ? bounds().max : gap;
        const off = subscriptions.size === 0 || every === false || hidden();
        if (off) {
            if (liveTimer !== null) clearTimeout(liveTimer);
            liveTimer = null;
            return;
        }
        const jitter = !live && typeof pollOpt === "number" ? 1 : 0.8 + Math.random() * 0.4;
        const due = Date.now() + Math.round(every * jitter);
        if (liveTimer !== null && !restart && due >= liveAt) return;
        if (liveTimer !== null) clearTimeout(liveTimer);
        liveAt = due;
        liveTimer = setTimeout(()=>{
            liveTimer = null;
            markDue((s)=>!s.run || Date.now() - s.ranAt >= bounds().max * 0.8);
            void ask(true);
        }, due - Date.now());
    };
    async function syncProbeChunk(names, topicsMap, signal, retried = false) {
        const query = new URLSearchParams({
            topics: names.map((t)=>`${t}:${topicsMap[t] ?? 0}`).join(",")
        });
        const answer = await exchange("GET", `${API}/_sync`, {
            query,
            signal
        }, retried, (r)=>r.status === 304 || r.status === 404 || r.status === 405);
        const { res, parsed, bearer, started } = answer;
        if (res.status === 304) {
            const revs = parseRevisionsHeader(res.headers?.get("x-spacepress-revisions")) ?? Object.fromEntries(names.map((t)=>[
                    t,
                    topicsMap[t] ?? 0
                ]));
            if (currentSid() === started) applyTopicRevisions(revs, false);
            return {
                status: 304,
                revisions: revs,
                changed: []
            };
        }
        if (res.status === 404 || res.status === 405) {
            return {
                status: res.status,
                revisions: {},
                changed: names
            };
        }
        if (!res.ok) {
            const error = toError(res, parsed);
            if (bearerExpired(error) && !answer.retried && bearer && await refreshFor(bearer, started)) {
                return syncProbeChunk(names, topicsMap, signal, true);
            }
            throw error;
        }
        const data = isObject(parsed) && isObject(parsed.data) ? parsed.data : {};
        const revisions = isObject(data.revisions) ? data.revisions : {};
        const changed = Array.isArray(data.changed) ? data.changed.filter((c)=>typeof c === "string") : names;
        const poll = isObject(data.poll) ? data.poll : undefined;
        if (currentSid() === started) applyTopicRevisions(revisions, false);
        return {
            status: res.status,
            revisions,
            changed,
            poll
        };
    }
    async function syncProbe(topicsMap, signal) {
        const names = Object.keys(topicsMap).sort();
        if (names.length === 0) return {
            status: 304,
            revisions: {},
            changed: []
        };
        if (names.length <= MAX_SYNC_TOPICS) return syncProbeChunk(names, topicsMap, signal);
        const revisions = {};
        const changed = new Set();
        let poll;
        let status = 304;
        for(let i = 0; i < names.length; i += MAX_SYNC_TOPICS){
            const part = await syncProbeChunk(names.slice(i, i + MAX_SYNC_TOPICS), topicsMap, signal);
            if (part.status === 404 || part.status === 405) {
                return {
                    status: part.status,
                    revisions: {},
                    changed: names
                };
            }
            Object.assign(revisions, part.revisions);
            for (const topic of part.changed)changed.add(topic);
            if (part.poll) poll = part.poll;
            if (part.status !== 304) status = part.status;
        }
        return {
            status,
            revisions,
            changed: [
                ...changed
            ].sort(),
            ...poll ? {
                poll
            } : {}
        };
    }
    const settle = (key, s, result, request, batchRevisions)=>{
        if (!isObject(result)) {
            fail(s, networkError("POST /_live: the answer has no result for this read"));
            return false;
        }
        if (result.pending === true) {
            s.pendingRetry = true;
            s.due = askAgain = true;
            return false;
        }
        s.pendingRetry = false;
        if (isObject(result.error)) {
            unconfirm(s, false);
            const error = readError(result.error);
            if (error.status === 401 || error.status === 403 || error.status === 404) cacheEntries.delete(s.key);
            const same = s.error !== undefined && s.error.status === error.status && s.error.code === error.code && s.error.detail === error.detail;
            s.error = error;
            if (!same || s.failed) emit(s);
            s.failed = false;
            return false;
        }
        s.answered = Math.max(s.answered, request);
        const existing = overlaysByKey.get(key);
        const beforeOverlays = existing?.length ?? 0;
        if (existing) {
            const remaining = existing.filter((o)=>o.sid === s.sid && (o.after === null || request <= o.after));
            if (remaining.length === 0) overlaysByKey.delete(key);
            else overlaysByKey.set(key, remaining);
        }
        const dropped = (overlaysByKey.get(key)?.length ?? 0) !== beforeOverlays;
        if (typeof result.token === "string") s.token = result.token;
        const changed = result.changed === true;
        if (changed) {
            s.has = true;
            s.data = result.data;
        }
        if (batchRevisions) {
            for (const dep of s.deps){
                const rev = batchRevisions[dep];
                if (typeof rev === "number" && Number.isInteger(rev) && rev >= 0) s.revisions.set(dep, rev);
                else s.revisions.delete(dep);
            }
        } else {
            s.revisions.clear();
        }
        const now = Date.now();
        if (changed || s.lastFullAt === 0 || now - s.lastFullAt >= SYNC_TRUST_MS) s.lastFullAt = now;
        if (s.has) touchCache(key, {
            descriptor: s.descriptor,
            deps: s.deps,
            data: s.data,
            token: s.token,
            sid: s.sid
        });
        const recovered = s.error !== undefined || s.failed;
        s.error = undefined;
        s.failed = false;
        if (changed || dropped || recovered) emit(s);
        return changed;
    };
    async function runRead(key, s) {
        if (s.running) return;
        s.running = true;
        s.due = false;
        s.ranAt = Date.now();
        const number = s.sent = ++sent;
        const visitor = currentSid();
        const controller = new AbortController();
        inFlight.set(number, {
            controller,
            keys: new Set([
                key
            ])
        });
        const current = ()=>subscriptions.get(key) === s && currentSid() === visitor && !controller.signal.aborted;
        try {
            const data = await s.run(controller.signal);
            if (current()) settle(key, s, {
                changed: !s.has || JSON.stringify(data) !== JSON.stringify(s.data),
                data
            }, number);
        } catch (e) {
            const error = asError(e);
            if (!current()) return;
            if (error.status >= 400 && error.status < 500) settle(key, s, {
                error: {
                    ...error
                }
            }, number);
            else fail(s, error);
        } finally{
            inFlight.delete(number);
            s.running = false;
            if (s.due && subscriptions.get(key) === s && !hidden()) void runRead(key, s);
        }
    }
    async function ask(fromTimer = false) {
        if (!hidden()) {
            syncIdentity();
            for (const [key, s] of subscriptions)if (s.run && s.due) void runRead(key, s);
        }
        if (asking) {
            askAgain = true;
            if (!fromTimer) nonTimerKick = true;
            return;
        }
        asking = true;
        let timerPass = fromTimer;
        try {
            do {
                if (hidden()) return;
                askAgain = false;
                if (nonTimerKick) {
                    timerPass = false;
                    nonTimerKick = false;
                }
                syncIdentity();
                let due = [
                    ...subscriptions.entries()
                ].filter(([, s])=>s.due && !s.run);
                if (due.length === 0) break;
                let changed = false;
                let failed = false;
                if (timerPass && syncEnabled && syncSupported) {
                    const now = Date.now();
                    const probeDue = [];
                    const directDue = [];
                    for (const entry of due){
                        const s = entry[1];
                        const eligible = s.descriptor.op !== "page" && s.has && !s.pendingRetry && s.deps.size > 0 && s.lastFullAt > 0 && now - s.lastFullAt < SYNC_TRUST_MS && !anyDep(s, (d)=>!s.revisions.has(d) || topicRevisions.get(d) !== s.revisions.get(d));
                        if (eligible) probeDue.push(entry);
                        else directDue.push(entry);
                    }
                    if (probeDue.length > 0) {
                        const probeTopics = {};
                        for (const [, s] of probeDue){
                            s.due = false;
                            for (const dep of s.deps)probeTopics[dep] = s.revisions.get(dep);
                        }
                        const visitor = currentSid();
                        const controller = new AbortController();
                        const probeNum = ++sent;
                        inFlight.set(probeNum, {
                            controller,
                            keys: new Set(probeDue.map(([k])=>k))
                        });
                        try {
                            const probe = await syncProbe(probeTopics, controller.signal);
                            if (currentSid() !== visitor) {
                                due = [];
                                askAgain = true;
                            } else {
                                adoptPoll(probe.poll);
                                if (probe.status === 304 || probe.status === 200) {
                                    const bumped = new Set(probe.status === 200 ? probe.changed : []);
                                    const stillDue = probeDue.filter(([key, s])=>subscriptions.get(key) === s && (s.due || anyDep(s, (d)=>bumped.has(d) || s.revisions.get(d) !== probeTopics[d] || topicRevisions.get(d) !== probeTopics[d])));
                                    due = [
                                        ...directDue,
                                        ...stillDue
                                    ];
                                    for (const entry of probeDue){
                                        const [key, s] = entry;
                                        if (!s.failed || subscriptions.get(key) !== s || stillDue.includes(entry)) continue;
                                        s.failed = false;
                                        emit(s);
                                    }
                                } else if (probe.status === 404 || probe.status === 405) {
                                    syncSupported = false;
                                    due = [
                                        ...directDue,
                                        ...probeDue
                                    ];
                                }
                            }
                        } catch (e) {
                            if (controller.signal.aborted || currentSid() !== visitor) {
                                due = [];
                            } else if (e instanceof SpacePressError && (e.status === 401 || e.status === 403)) {
                                due = [
                                    ...directDue,
                                    ...probeDue
                                ];
                            } else {
                                failed = true;
                                const error = asError(e);
                                for (const [key, s] of probeDue)if (subscriptions.get(key) === s) fail(s, error);
                                due = directDue;
                            }
                        } finally{
                            inFlight.delete(probeNum);
                        }
                    } else {
                        due = directDue;
                    }
                }
                for (const batch of batches(due)){
                    if (hidden()) return;
                    const number = ++sent;
                    const visitor = currentSid();
                    const controller = new AbortController();
                    inFlight.set(number, {
                        controller,
                        keys: new Set(batch.map(([k])=>k))
                    });
                    for (const [, s] of batch){
                        s.due = false;
                        s.sent = number;
                    }
                    try {
                        const out = await request("POST", `${API}/_live`, {
                            json: {
                                queries: batch.map(([, s])=>s.token === undefined ? s.descriptor : {
                                        ...s.descriptor,
                                        token: s.token
                                    })
                            },
                            signal: controller.signal
                        });
                        if (currentSid() !== visitor) continue;
                        const batchRevisions = isObject(out.revisions) ? out.revisions : undefined;
                        if (batchRevisions) applyTopicRevisions(batchRevisions, false);
                        adoptPoll(out.poll);
                        batch.forEach(([key, s], j)=>{
                            if (subscriptions.get(key) !== s) return;
                            changed = settle(key, s, out.results?.[j], number, batchRevisions) || changed;
                        });
                    } catch (e) {
                        if (controller.signal.aborted || currentSid() !== visitor) continue;
                        failed = true;
                        const error = asError(e);
                        const refused = error.status === 401 || error.status === 403;
                        for (const [key, s] of batch){
                            if (refused) cacheEntries.delete(key);
                            if (subscriptions.get(key) !== s) continue;
                            if (refused) {
                                unconfirm(s, true);
                                s.error = error;
                            }
                            fail(s, error);
                        }
                    } finally{
                        inFlight.delete(number);
                    }
                }
                const { min, max } = bounds();
                gap = failed ? Math.min(300_000, Math.max(gap, min) * 2) : changed ? min : Math.min(max, Math.max(gap, min) * 1.5);
                timerPass = false;
            }while (askAgain)
        } finally{
            asking = false;
            reschedule(fromTimer);
        }
    }
    const utf8 = new TextEncoder();
    const batches = (due)=>{
        const out = [];
        let batch = [];
        let size = 0;
        for (const entry of due){
            const s = entry[1];
            const bytes = utf8.encode(JSON.stringify(s.token === undefined ? s.descriptor : {
                ...s.descriptor,
                token: s.token
            })).length + 1;
            if (batch.length > 0 && (batch.length === 20 || size + bytes > 30_000)) {
                out.push(batch);
                batch = [];
                size = 0;
            }
            batch.push(entry);
            size += bytes;
        }
        if (batch.length > 0) out.push(batch);
        return out;
    };
    const kick = ()=>{
        if (kicked) return;
        kicked = true;
        queueMicrotask(()=>{
            kicked = false;
            void ask();
        });
    };
    const readsAgain = (s, collection)=>s.descriptor.op === "action" || s.descriptor.op === "global" && (collection === undefined || collection === `global:${s.descriptor.id}`);
    const wrote = (run, collection)=>{
        let capturedRevs = null;
        return run((revs)=>{
            capturedRevs = capturedRevs === null ? {
                ...revs
            } : {
                ...capturedRevs,
                ...revs
            };
        }).then((result)=>{
            writes++;
            for (const s of subscriptions.values())s.sentAtWrite = s.sent;
            if (subscriptions.size > 0) {
                const bumped = capturedRevs ? Object.keys(capturedRevs) : null;
                if (bumped !== null && bumped.length > 0) {
                    const set = new Set(bumped);
                    markDue((s)=>readsAgain(s, collection) || anyDep(s, (d)=>set.has(d) || collection === undefined && !topicRevisions.has(d)) || collection !== undefined && s.deps.has(collection));
                } else {
                    markDue((s)=>readsAgain(s, collection) || collection === undefined || s.deps.has(collection));
                }
                kick();
            }
            return result;
        });
    };
    function identityChanged() {
        forget();
        if (subscriptions.size === 0) return;
        syncTransport();
        if (!hidden()) kick();
    }
    const shown = ()=>{
        if (hidden()) {
            for (const { controller } of inFlight.values())controller.abort();
            return reschedule(true);
        }
        gap = bounds().min;
        markDue(()=>true);
        kick();
    };
    const restored = (event)=>{
        if (event?.persisted === true) shown();
    };
    function subscribe(key, descriptor, deps, to, seed, run) {
        syncIdentity();
        let s = subscriptions.get(key);
        if (!s) {
            const entry = seed === undefined ? cacheEntries.get(key) : undefined;
            const cached = entry && entry.sid === askedAs ? entry : undefined;
            const hasInitial = seed !== undefined || cached !== undefined;
            s = {
                key,
                descriptor,
                deps: new Set(deps),
                has: hasInitial,
                data: seed !== undefined ? seed.data : cached?.data,
                token: seed !== undefined ? seed.token : cached?.token,
                due: true,
                pendingRetry: false,
                sid: askedAs,
                revisions: new Map(),
                lastFullAt: 0,
                subscribers: new Set(),
                sent: 0,
                answered: 0,
                sentAtWrite: 0,
                failed: false,
                run,
                running: false,
                ranAt: 0
            };
            if (seed !== undefined) touchCache(key, {
                descriptor,
                deps: s.deps,
                data: seed.data,
                token: seed.token,
                sid: askedAs
            });
            subscriptions.set(key, s);
            if (subscriptions.size === 1) {
                page()?.addEventListener?.("visibilitychange", shown);
                page()?.addEventListener?.("prerenderingchange", shown);
                globalThis.addEventListener?.("pageshow", restored);
                const onStatus = ()=>{
                    if (live) markDue(()=>true);
                    if (live && !hidden()) kick();
                    reschedule(true);
                };
                statusListeners.add(onStatus);
                const stop = realtime.subscribe(null, (notice)=>{
                    markDue((sub)=>notice === null || readsAgain(sub, "") || notice.changes.some((c)=>sub.deps.has(c.collection)));
                    if (!hidden()) kick();
                });
                stopNotices = ()=>{
                    statusListeners.delete(onStatus);
                    stop();
                };
            } else {
                sseRestart?.();
            }
        }
        const subscription = s;
        subscription.subscribers.add(to);
        if (subscription.has || subscription.error) queueMicrotask(()=>subscription.subscribers.has(to) && deliver(subscription, to));
        if (!hidden()) kick();
        return ()=>{
            subscription.subscribers.delete(to);
            if (subscription.subscribers.size > 0 || subscriptions.get(key) !== subscription) return;
            subscriptions.delete(key);
            if (!cacheEntries.has(key)) overlaysByKey.delete(key);
            abortUnsubscribed(key);
            if (subscriptions.size > 0) {
                sseRestart?.();
                return;
            }
            page()?.removeEventListener?.("visibilitychange", shown);
            page()?.removeEventListener?.("prerenderingchange", shown);
            globalThis.removeEventListener?.("pageshow", restored);
            stopNotices?.();
            stopNotices = null;
            gap = bounds().min;
            reschedule(true);
        };
    }
    function optimistic(key, update) {
        syncIdentity();
        const s = subscriptions.get(key);
        const cached = cacheEntries.get(key);
        const activeSid = askedAs;
        if (!(s && s.sid === activeSid) && !(cached && cached.sid === activeSid)) {
            return {
                settle () {},
                rollback () {}
            };
        }
        const overlay = {
            apply: update,
            after: null,
            sid: activeSid
        };
        const since = writes;
        let dropped = false;
        const list = overlaysByKey.get(key);
        if (list) list.push(overlay);
        else overlaysByKey.set(key, [
            overlay
        ]);
        const drop = ()=>{
            if (dropped) return;
            dropped = true;
            const cur = overlaysByKey.get(key);
            if (!cur || !cur.includes(overlay)) return;
            const next = cur.filter((o)=>o !== overlay);
            if (next.length === 0) overlaysByKey.delete(key);
            else overlaysByKey.set(key, next);
            const liveSub = subscriptions.get(key);
            if (liveSub && liveSub.sid === activeSid && currentSid() === activeSid) emit(liveSub);
        };
        if (s && s.sid === activeSid) {
            try {
                emit(s);
            } catch (e) {
                drop();
                throw e;
            }
        }
        return {
            settle () {
                const cur = overlaysByKey.get(key);
                if (!cur || !cur.includes(overlay)) return;
                const liveSub = subscriptions.get(key);
                if (!liveSub || liveSub.sid !== activeSid) {
                    overlay.after = 0;
                    return;
                }
                overlay.after = writes > since ? liveSub.sentAtWrite : liveSub.sent;
                if (liveSub.answered > overlay.after) return drop();
                if (liveSub.sent > overlay.after) return;
                liveSub.due = true;
                kick();
            },
            rollback: drop
        };
    }
    const resolveCacheKey = (target)=>{
        if (typeof target === "string") return target;
        if (!target || typeof target !== "object") return null;
        if ("key" in target && typeof target.key === "string") return target.key;
        if ("__sp" in target && target.__sp === "query") {
            const args = liveArgs(target.args);
            return stableStringify([
                target.kind,
                target.op,
                target.id ?? null,
                args
            ]);
        }
        return null;
    };
    const readCachedState = (key, descriptor)=>{
        syncIdentity();
        const s = subscriptions.get(key);
        const live = s && s.sid === askedAs ? s : undefined;
        if (live?.error) return {
            error: live.error
        };
        if (live && !live.has) return undefined;
        const entry = cacheEntries.get(key);
        const src = live ?? (entry && entry.sid === askedAs ? entry : undefined);
        if (!src) return undefined;
        const desc = descriptor ?? src.descriptor;
        if (desc.op === "get" && src.data === null) return {
            error: notFoundError(desc.kind)
        };
        return {
            has: true,
            data: effectiveData(src.data, key)
        };
    };
    const cache = {
        get (target) {
            const key = resolveCacheKey(target);
            if (key === null) return undefined;
            const state = readCachedState(key);
            return state && "has" in state ? state.data : undefined;
        },
        set (target, valueOrUpdater) {
            const key = resolveCacheKey(target);
            if (key === null) return {
                settle () {},
                rollback () {}
            };
            const updater = typeof valueOrUpdater === "function" ? valueOrUpdater : ()=>valueOrUpdater;
            return optimistic(key, updater);
        },
        optimistic (target, update) {
            const key = resolveCacheKey(target);
            if (key === null) return {
                settle () {},
                rollback () {}
            };
            return optimistic(key, update);
        },
        updateKind (kind, update) {
            syncIdentity();
            const handles = [];
            const rollback = ()=>{
                for(let i = handles.length - 1; i >= 0; i--)handles[i].rollback();
            };
            const seen = new Set();
            try {
                for (const [key, s] of subscriptions.entries()){
                    if (s.sid === askedAs && (s.descriptor.kind === kind || s.deps.has(kind))) {
                        seen.add(key);
                        handles.push(optimistic(key, (current)=>update(current, s.descriptor)));
                    }
                }
                for (const [key, entry] of cacheEntries.entries()){
                    if (!seen.has(key) && entry.sid === askedAs && (entry.descriptor.kind === kind || entry.deps.has(kind))) {
                        handles.push(optimistic(key, (current)=>update(current, entry.descriptor)));
                    }
                }
            } catch (e) {
                rollback();
                throw e;
            }
            return {
                settle () {
                    for (const h of handles)h.settle();
                },
                rollback
            };
        },
        invalidate (topics) {
            if (topics === undefined) {
                markDue(()=>true);
            } else {
                markTopicsDue(typeof topics === "string" ? [
                    topics
                ] : topics);
            }
            if (subscriptions.size > 0 && !hidden()) kick();
        },
        revisions () {
            syncIdentity();
            return Object.fromEntries(topicRevisions.entries());
        },
        applyRevisions (revs) {
            syncIdentity();
            return applyTopicRevisions(revs, true);
        },
        async sync (topics) {
            syncIdentity();
            const target = topics ?? subscribedTopics();
            const out = await syncProbe(target);
            if (out.status === 200 && out.changed.length > 0 && subscriptions.size > 0) {
                markTopicsDue(out.changed);
                if (!hidden()) kick();
            }
            return {
                status: out.status,
                revisions: out.revisions,
                changed: out.changed
            };
        },
        [CACHE_STATE] (target) {
            const key = resolveCacheKey(target);
            return key === null ? undefined : readCachedState(key);
        }
    };
    async function once(descriptor) {
        const out = await request("POST", `${API}/_live`, {
            json: {
                queries: [
                    descriptor
                ]
            }
        });
        const result = out.results?.[0];
        if (isObject(result) && isObject(result.error)) throw readError(result.error);
        if (!isObject(result) || !("data" in result)) throw networkError("POST /_live: the answer has no result");
        return result.data;
    }
    function query(descriptor, deps, run, refuse, keyed, own = false, started) {
        const key = stableStringify(descriptor.op === "page" ? [
            "page",
            descriptor.args.url,
            descriptor.args.region
        ] : [
            descriptor.kind,
            descriptor.op,
            descriptor.id ?? null,
            descriptor.args ?? {},
            ...keyed ? [
                keyed
            ] : []
        ]);
        started?.catch(()=>{});
        const promise = ()=>started ??= run();
        const read = {
            key,
            then: (onFulfilled, onRejected)=>promise().then(onFulfilled, onRejected),
            catch: (onRejected)=>promise().catch(onRejected),
            finally: (onFinally)=>promise().finally(onFinally),
            [Symbol.toStringTag]: "Query",
            subscribe: (onData, onError, seed)=>{
                if (refuse !== undefined) throw new TypeError(refuse);
                return subscribe(key, descriptor, deps, {
                    onData: onData,
                    onError
                }, seed, own ? run : undefined);
            },
            optimistic: (update)=>optimistic(key, update),
            [QUERY_CACHE]: cache,
            [QUERY_STATE]: ()=>readCachedState(key, descriptor)
        };
        return read;
    }
    const abilityQuery = (op, name, input, abilityName, annotations, now = false)=>{
        const run = (signal)=>ability(abilityName, input, annotations, undefined, signal);
        return query({
            op,
            id: name,
            args: input
        }, [], run, undefined, undefined, true, now ? run() : undefined);
    };
    function conditions(options) {
        const out = {};
        if (options?._rev !== undefined) out._rev = options._rev;
        if (options?.takeover) out.takeover = true;
        return out;
    }
    function patchInput(id, patch) {
        const { _rev, takeover, ...fields } = isObject(patch) ? patch : {};
        return {
            id,
            patch: fields,
            ...conditions({
                _rev,
                takeover
            })
        };
    }
    const readonly = {
        readonly: true,
        idempotent: true
    };
    const destructive = {
        destructive: true
    };
    function collection(key) {
        const desc = SCHEMA.collections[key];
        const hasRev = desc.rev ?? desc.revisions !== false;
        const path = `${API}/${seg(desc.path)}`;
        const one = (id)=>`${path}/${seg(id)}`;
        const kind = desc.ability;
        const op = (suffix)=>`${kind}-${suffix}`;
        const reads = (q)=>dependencies(SCHEMA, key, q?.with, q?.where);
        const rows = async (q)=>(await ability(op("list"), liveArgs(q), readonly)).rows;
        const capped = (q)=>typeof q?.limit === "number" && q.limit > 100 ? {
                ...q,
                limit: 100
            } : q;
        const list = (q)=>query({
                kind: key,
                op: "list",
                args: liveArgs(q)
            }, reads(q), ()=>kind === undefined ? request("GET", path, {
                    query: listParams(q)
                }) : rows(capped(q)));
        const paginate = (q)=>{
            if (q?.keyset !== undefined) {
                const descriptor = {
                    kind: key,
                    op: "paginate",
                    args: liveArgs(q)
                };
                const error = keysetError(q);
                return query(descriptor, reads(q), ()=>error ? Promise.reject(error) : once(descriptor), error?.detail);
            }
            const run = async ()=>{
                if (kind === undefined) {
                    const params = listParams(q);
                    if (typeof q?.cursor === "string") params.set("cursor", q.cursor);
                    return request("GET", path, {
                        query: params,
                        envelope: true
                    });
                }
                if (q?.limit !== undefined && !(Number.isInteger(q.limit) && q.limit >= 1)) throw invalidQuery("limit must be a positive integer", "/limit");
                if (q?.offset !== undefined && !(Number.isInteger(q.offset) && q.offset >= 0)) throw invalidQuery("offset must be a non-negative integer", "/offset");
                const limit = Math.min(typeof q?.limit === "number" ? q.limit : 50, 100);
                const offset = typeof q?.cursor === "string" ? decodeCursor(q.cursor) : typeof q?.offset === "number" ? q.offset : 0;
                const page = await rows({
                    ...q ?? {},
                    cursor: undefined,
                    offset,
                    limit: limit + 1
                });
                return {
                    rows: page.slice(0, limit),
                    cursor: page.length > limit ? encodeCursor(offset + limit) : null
                };
            };
            return query({
                kind: key,
                op: "paginate",
                args: liveArgs(q && {
                    ...q,
                    offset: undefined
                })
            }, reads(q), run, typeof q?.offset === "number" ? "paginate({ offset }) can be awaited but not subscribed to: page by cursor" : undefined, typeof q?.offset === "number" ? {
                offset: q.offset
            } : undefined);
        };
        const getQuery = (q)=>q ? {
                with: q.with,
                locale: q.locale
            } : undefined;
        const stage = (id, patch)=>ability(op("stage"), patchInput(id, patch));
        const staged = (id)=>ability(op("staged-get"), {
                id
            }, readonly);
        const compare = (id)=>ability(op("staged-compare"), {
                id
            }, readonly);
        const promote = (id, options)=>wrote((onRevisions)=>ability(op("staged-promote"), {
                    id,
                    ...options && "at" in options ? {
                        at: options.at
                    } : {},
                    ...conditions(options)
                }, {}, onRevisions), key);
        const discard = (id, options)=>ability(op("staged-discard"), {
                id,
                ...conditions(options)
            });
        const previewLink = (id, options)=>ability(op("staged-preview"), {
                id,
                ...options?.ttl !== undefined ? {
                    ttl: options.ttl
                } : {}
            });
        const preview = async (id, options)=>{
            const link = await previewLink(id, options);
            return {
                ...link,
                url: link.url ?? link.api
            };
        };
        return {
            list,
            paginate,
            watch: (q, onRows, onError)=>list(q).subscribe(onRows, onError),
            get: (id, q)=>{
                const args = liveArgs(getQuery(q));
                return query({
                    kind: key,
                    op: "get",
                    id,
                    args
                }, reads(q), ()=>kind === undefined ? request("GET", one(id), {
                        query: listParams(getQuery(q))
                    }) : ability(op("get"), {
                        id,
                        ...args
                    }, readonly));
            },
            count: (q)=>{
                const descriptor = {
                    kind: key,
                    op: "count",
                    args: liveArgs(q ? {
                        where: q.where,
                        search: q.search,
                        status: q.status,
                        locale: q.locale
                    } : undefined)
                };
                return query(descriptor, dependencies(SCHEMA, key, undefined, q?.where), ()=>once(descriptor));
            },
            create: (data)=>wrote((onRevisions)=>kind === undefined ? request("POST", path, {
                        json: data,
                        onRevisions
                    }) : ability(op("create"), isObject(data) ? data : {}, {}, onRevisions), key),
            update: async (id, patch, options)=>{
                const only = writeConditions(options, patch, hasRev);
                const { _rev, takeover, ...fields } = isObject(patch) ? patch : {};
                return wrote((onRevisions)=>kind === undefined ? request("PATCH", one(id), {
                        json: isObject(patch) ? {
                            ...patch,
                            ...only
                        } : patch,
                        onRevisions
                    }) : ability(op("update"), {
                        id,
                        patch: fields,
                        ...only
                    }, {}, onRevisions), key);
            },
            delete: async (id, options)=>{
                const only = writeConditions(options, undefined, hasRev);
                const params = new URLSearchParams({
                    ...only._rev !== undefined ? {
                        _rev: only._rev
                    } : {},
                    ...only.takeover ? {
                        takeover: "1"
                    } : {}
                });
                return wrote((onRevisions)=>kind === undefined ? request("DELETE", one(id), {
                        query: params,
                        onRevisions
                    }) : ability(op("delete"), {
                        id,
                        ...only
                    }, destructive, onRevisions), key);
            },
            restore: (id)=>wrote((onRevisions)=>request("POST", `${one(id)}/restore`, {
                        onRevisions
                    }), key),
            purge: (id)=>wrote((onRevisions)=>request("DELETE", `${one(id)}/purge`, {
                        onRevisions
                    }), key),
            revisions: {
                list: async (id)=>{
                    const all = [];
                    let cursor = null;
                    do {
                        const query = new URLSearchParams({
                            limit: "100"
                        });
                        if (cursor !== null) query.set("cursor", cursor);
                        const page = await request("GET", `${one(id)}/revisions`, {
                            query,
                            envelope: true
                        });
                        all.push(...page.rows);
                        cursor = page.cursor;
                    }while (cursor !== null)
                    return all;
                },
                get: (id, rid)=>request("GET", `${one(id)}/revisions/${seg(rid)}`),
                diff: (id, from, to)=>request("GET", `${one(id)}/revisions/diff`, {
                        query: new URLSearchParams({
                            from: String(from),
                            to: String(to)
                        })
                    }),
                restore: async (id, rid, options)=>{
                    const only = writeConditions(options, undefined, hasRev);
                    const json = only._rev !== undefined || only.takeover ? only : undefined;
                    return wrote((onRevisions)=>request("POST", `${one(id)}/revisions/${seg(rid)}/restore`, {
                            json,
                            onRevisions
                        }), key);
                },
                restoreFile: async (id, rid, field, options)=>{
                    const json = writeConditions(options, undefined, hasRev);
                    if (!json._rev) throw invalidInput("Send the current row revision to restore a file", "/_rev");
                    if (!field || field === "." || field === ".." || !desc.files?.includes(field)) throw invalidInput("Choose a file field on this row", "/field");
                    return wrote((onRevisions)=>request("POST", `${one(id)}/revisions/${seg(rid)}/restore/${seg(field)}`, {
                            json,
                            onRevisions
                        }), key);
                }
            },
            stage,
            staged: Object.assign(staged, {
                get: staged,
                save: stage,
                diff: compare,
                promote,
                discard,
                preview
            }),
            compare,
            promote,
            discard,
            previewLink
        };
    }
    const visitorUploads = (base, fields)=>{
        const route = fields?.for === undefined ? base : base + "/attachment";
        const from = currentSid();
        let visitor = !held();
        const anonymous = visitor;
        const guest = ()=>anonymous && currentSid() === guestSid && guestFromSid === from;
        const send = async ({ path, method, headers, body, signal })=>{
            if (currentSid() !== from && !guest()) throw authError(409, "session_changed", "Another sign-in or sign-out happened first");
            const answer = ()=>request(method, route + path, {
                    headers,
                    form: body,
                    signal,
                    raw: true,
                    anonymous: visitor
                }).then((a)=>a?.data);
            try {
                return await answer();
            } catch (e) {
                if (hasAuthHeader || !(e instanceof SpacePressError)) throw e;
                if (!visitor && currentSid() === from && e.code === "session_changed" && (await auth.me())?.role === "guest") {
                    visitor = true;
                    return answer();
                }
                if (!visitor || !guests || !bearerExpired(e)) throw e;
                if (!held()) await startGuest(from).catch(()=>undefined);
                if (!guest()) throw e;
                visitor = false;
                return answer();
            }
        };
        const run = async (attempt, signal)=>{
            if (session && !held() && !hasAuthHeader) await session.ready(true, signal);
            return attempt().catch((e)=>{
                throw e instanceof Error && !(e instanceof SpacePressError) && [
                    "network",
                    "outcome_unknown"
                ].includes(e.code ?? "") ? new SpacePressError({
                    type: "about:blank",
                    title: "Network error",
                    status: 0,
                    code: e.code,
                    detail: e.message
                }) : e;
            });
        };
        return {
            send,
            run
        };
    };
    const upload = async (route, file, given, fields)=>{
        const opts = {
            ...given
        };
        const { send, run } = visitorUploads(route, fields);
        return run(()=>sendFile(send, file, opts, fields), opts.signal);
    };
    const enter = turnstile(3);
    const uploadTask = (route, file, given, fields = {})=>{
        const { send, run } = visitorUploads(route, fields);
        return steeredUpload(send, file, given, fields, async (attempt, signal)=>{
            const leave = await enter(signal);
            try {
                return await run(attempt, signal);
            } finally{
                leave();
            }
        });
    };
    const mediaFields = ({ alt, title })=>({
            ...alt !== undefined ? {
                alt
            } : {},
            ...title !== undefined ? {
                title
            } : {}
        });
    const purposeFields = (opts)=>opts.for === undefined ? {} : {
            for: opts.for
        };
    const bucketRoute = (bucket)=>`${API}/files/${seg(bucket)}`;
    const withFiles = async (name, fields, input, options)=>{
        const copy = JSON.parse(JSON.stringify(input));
        const from = currentSid();
        let unowned = false;
        const sent = [];
        const waits = [];
        const attach = async (value, bucket, purpose)=>{
            let file = typeof value === "string" ? {
                ref: value
            } : value;
            if (value instanceof Blob) {
                const keys = (from === guestSid && guestFromNobody ? [
                    guestFromSid,
                    from
                ] : [
                    from
                ]).map((sid)=>`${clientKey} ${sid} ${purpose}`);
                const key = keys.find((one)=>uploadSent(value, one)) ?? `${clientKey} ${from} ${purpose}`;
                sent.push([
                    value,
                    key
                ]);
                const task = uploadOnce(value, key, ()=>uploadTask(bucketRoute(bucket), value, {}, {
                        for: purpose
                    }));
                options?.uploads?.add(task);
                file = await task.result;
            }
            if (typeof file?.ref !== "string" || !file.ref.trim()) throw authError(422, "invalid_file_ref", `Pass a File, or a file uploaded with { for: "${purpose}" }`);
            unowned ||= file.ownerId === null || /^[1-9]\d*\.0\./.test(file.ref);
            return file.ref;
        };
        const walk = (from, to, [key, ...rest], bucket, purpose, pointer)=>{
            if (Array.isArray(from) && Array.isArray(to)) return from.forEach((item, i)=>walk(item, to[i], [
                    key,
                    ...rest
                ], bucket, purpose, `${pointer}/${i}`));
            if (!isObject(from) || !isObject(to) || from[key] === undefined || from[key] === null) return;
            const at = `${pointer}/${key}`;
            const value = from[key];
            if (rest.length > 0) return walk(value, to[key], rest, bucket, purpose, at);
            waits.push(attach(value, bucket, purpose).then((ref)=>void (to[key] = ref), (e)=>{
                throw e instanceof SpacePressError ? new SpacePressError({
                    type: e.type,
                    title: e.title,
                    status: e.status,
                    code: e.code,
                    detail: e.detail,
                    pointer: at
                }) : e;
            }));
        };
        for (const [path, bucket] of Object.entries(fields))walk(input, copy, path.split("."), bucket, `${name}.${path}`, "");
        await Promise.all(waits);
        const anonymous = unowned && guestFromNobody && guestSid !== "" && currentSid() === guestSid && [
            guestSid,
            guestFromSid
        ].includes(from);
        return {
            input: copy,
            anonymous,
            used: ()=>sent.forEach(([file, key])=>uploadUsed(file, key))
        };
    };
    const client = {
        media: {
            list: async (q)=>{
                const query = listParams(q);
                const mime = typeof q?.mime === "string" ? q.mime : "";
                const family = /^(image|video|audio|text|application)(?:\/\*)?$/.exec(mime)?.[1];
                if (family !== undefined) query.set("media_type", family);
                else if (mime !== "") query.set("mime_type", mime);
                const rows = await request("GET", `${API}/media`, {
                    query
                });
                return family === undefined && mime !== "" ? rows.filter((row)=>row.mime === mime) : rows;
            },
            get: (id)=>request("GET", `${API}/media/${seg(id)}`),
            upload: (file, opts = {})=>upload(`${API}/media`, file, opts, mediaFields(opts)),
            uploadTask: (file, opts = {})=>uploadTask(`${API}/media`, file, opts, mediaFields(opts)),
            update: (id, patch)=>request("PATCH", `${API}/media/${seg(id)}`, {
                    json: patch
                }),
            delete: (id)=>request("DELETE", `${API}/media/${seg(id)}`)
        },
        files: Object.fromEntries(SCHEMA.buckets.map((bucket)=>[
                bucket,
                {
                    upload: (file, opts = {})=>upload(bucketRoute(bucket), file, opts, purposeFields(opts)),
                    uploadTask: (file, opts = {})=>uploadTask(bucketRoute(bucket), file, opts, purposeFields(opts)),
                    [UPLOADS]: {
                        route: JSON.stringify([
                            root,
                            api,
                            bucket,
                            options.url === undefined,
                            session !== null
                        ]),
                        transport: options.headers || options.auth || options.nonce !== undefined ? clientKey : options.fetch
                    },
                    uploads: (opts = {})=>uploadList((file)=>uploadTask(bucketRoute(bucket), file, {}, purposeFields(opts))),
                    get: (id)=>request("GET", `${bucketRoute(bucket)}/${seg(id)}`),
                    delete: (id)=>request("DELETE", `${bucketRoute(bucket)}/${seg(id)}`)
                }
            ])),
        actions: Object.fromEntries(SCHEMA.actions.map((name)=>{
            const meta = SCHEMA.abilities.actions[name];
            const { files } = meta;
            const send = (input, anonymous = false)=>wrote((onRevisions)=>ability(meta.ability, input, meta, onRevisions, undefined, anonymous));
            const run = async (input, options)=>{
                const given = isObject(input) ? input : {};
                if (files === undefined) return send(given);
                const ready = await withFiles(name, files, given, options);
                try {
                    const result = await send(ready.input, ready.anonymous);
                    ready.used();
                    return result;
                } catch (e) {
                    if (e instanceof SpacePressError && e.code === "invalid_file_ref") ready.used();
                    throw e;
                }
            };
            const read = (input)=>abilityQuery("action", name, isObject(input) ? input : {}, meta.ability, meta);
            return [
                name,
                Object.assign(run, meta.readonly ? {
                    [READ]: read
                } : {}, files !== undefined ? {
                    [UPLOADS]: ()=>uploadList()
                } : {})
            ];
        })),
        globals: Object.fromEntries(SCHEMA.globals.map((name)=>{
            const k = SCHEMA.abilities.globals[name];
            const get = (now)=>abilityQuery("global", name, {}, `global-${k}-get`, readonly, now);
            return [
                name,
                {
                    get: Object.assign(()=>get(true), {
                        [READ]: ()=>get(false)
                    }),
                    update: (patch)=>wrote((onRevisions)=>ability(`global-${k}-update`, isObject(patch) ? patch : {}, {}, onRevisions), `global:${name}`)
                }
            ];
        })),
        auth,
        cache,
        schema: ()=>request("GET", API)
    };
    for (const key of Object.keys(SCHEMA.collections))client[key] = collection(key);
    hubs.set(client, realtime);
    pageReads.set(client, (url, region, deps)=>query({
            op: "page",
            args: {
                url,
                region
            }
        }, deps, ()=>once({
                op: "page",
                args: {
                    url,
                    region
                }
            })));
    return client;
}
const hubs = new WeakMap();
const pageReads = new WeakMap();
const QUERY_CACHE = Symbol.for("sp/queryCache");
const QUERY_STATE = Symbol.for("sp/queryState");
const CACHE_STATE = Symbol.for("sp/cacheState");
const READ = Symbol.for("sp/read");
const UPLOADS = Symbol.for("sp/uploads");
export function pageRead(client, url, region, deps) {
    const read = pageReads.get(client) ?? (()=>{
        throw new TypeError("pageRead() needs a client from createClient()");
    })();
    return read(url, region, deps);
}
export function watch(client, collections, read, onResult, onError) {
    const hub = hubs.get(client) ?? (()=>{
        throw new TypeError("watch() needs a client from createClient()");
    })();
    return watchWith(hub, collections, read, onResult, onError);
}
function watchWith(hub, collections, read, onResult, onError) {
    let stopped = false;
    let running = false;
    let again = false;
    const refresh = async ()=>{
        if (running) {
            again = true;
            return;
        }
        running = true;
        try {
            do {
                again = false;
                try {
                    const value = await read();
                    if (!stopped) onResult(value);
                } catch (e) {
                    if (!stopped) onError?.(asError(e));
                }
            }while (again && !stopped)
        } finally{
            running = false;
        }
    };
    const unsubscribe = hub.subscribe(collections, ()=>void refresh());
    void refresh();
    return ()=>{
        stopped = true;
        unsubscribe();
    };
}
function dependencies(SCHEMA, key, w, where, seen = new Set()) {
    seen.add(key);
    const relations = SCHEMA.collections[key]?.relations ?? {};
    if (isObject(w)) {
        for (const [name, v] of Object.entries(w)){
            const target = relations[name]?.collection;
            if (!v || typeof target !== "string") continue;
            dependencies(SCHEMA, target, isObject(v) ? v.with : undefined, isObject(v) ? v.where : undefined, seen);
        }
    }
    const filter = (f)=>{
        if (Array.isArray(f)) return f.forEach(filter);
        if (!isObject(f)) return;
        for (const [name, v] of Object.entries(f)){
            if (name === "AND" || name === "OR" || name === "NOT") filter(v);
            else if (typeof relations[name]?.collection === "string" && (isObject(v) || Array.isArray(v) && v.length === 0)) dependencies(SCHEMA, relations[name].collection, undefined, isObject(v) ? v : undefined, seen);
        }
    };
    filter(where);
    return [
        ...seen
    ];
}
function wordPressError(wpCode, message, givenStatus, body, data) {
    let code = wpCode.startsWith("sp_") ? wpCode.slice(3) : wpCode;
    let status = givenStatus;
    switch(code){
        case "ability_permission_denied":
        case "ability_invalid_permissions":
        case "rest_ability_cannot_execute":
        case "rest_forbidden":
        case "rest_cannot_create":
        case "rest_cannot_edit":
        case "rest_cannot_delete":
        case "rest_cannot_read":
            code = status === 401 ? "unauthenticated" : "forbidden";
            status = code === "unauthenticated" ? 401 : 403;
            break;
        case "ability_invalid_input":
        case "rest_invalid_param":
        case "rest_missing_callback_param":
            code = "invalid_input";
            status = status && status !== 400 ? status : 422;
            break;
        case "rest_ability_not_found":
        case "rest_no_route":
        case "rest_post_invalid_id":
            code = "not_found";
            status = 404;
            break;
        case "rest_ability_invalid_method":
        case "rest_no_route_method":
            code = "method_not_allowed";
            status = 405;
            break;
        case "rest_cookie_invalid_nonce":
            code = "forbidden";
            status = 403;
            break;
        default:
            if (code === "") code = status ? "http_error" : "error";
    }
    const pointer = typeof data.pointer === "string" ? data.pointer : typeof body.pointer === "string" ? body.pointer : undefined;
    let title = typeof body.title === "string" ? body.title : typeof data.title === "string" ? data.title : undefined;
    if (title === undefined && Array.isArray(body.additional_data)) {
        title = body.additional_data.find((entry)=>isObject(entry) && typeof entry.title === "string")?.title;
    }
    return new SpacePressError({
        type: typeof body.type === "string" ? body.type : "about:blank",
        title: title ?? code,
        status: status || 500,
        code,
        detail: message,
        ...pointer !== undefined ? {
            pointer
        } : {}
    });
}
function readError(error) {
    return toError(new Response(null, {
        status: typeof error.status === "number" && error.status >= 400 ? error.status : 500
    }), error);
}
function toError(res, body) {
    if (isObject(body) && typeof body.code === "string" && typeof body.detail !== "string" && typeof body.message === "string") {
        const data = isObject(body.data) ? body.data : {};
        return wordPressError(body.code, body.message, typeof data.status === "number" ? data.status : res.status, body, data);
    }
    if (isObject(body) && typeof body.code === "string") {
        const detail = typeof body.detail === "string" ? body.detail : typeof body.message === "string" ? body.message : res.statusText;
        return new SpacePressError({
            type: typeof body.type === "string" ? body.type : "about:blank",
            title: typeof body.title === "string" ? body.title : res.statusText || `HTTP ${res.status}`,
            status: typeof body.status === "number" ? body.status : res.status,
            code: body.code,
            detail,
            ...typeof body.pointer === "string" ? {
                pointer: body.pointer
            } : {}
        });
    }
    return new SpacePressError({
        type: "about:blank",
        title: res.statusText || `HTTP ${res.status}`,
        status: res.status,
        code: "http_error",
        detail: `HTTP ${res.status}`
    });
}

