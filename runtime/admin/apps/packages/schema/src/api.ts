import apiFetch from '@wordpress/api-fetch';
import {
	SpacepressAdminClient,
	createApiFetchTransport,
	formatErrorMessage,
	useAsyncLoad,
	type ListOptions,
	type ListResult,
	type LoadState,
	type NativeCollectionMap,
} from '@spacepress/admin-ui';
import {
	map,
	object,
	strings,
	text,
	type Collection,
	type Row,
	type Schema,
} from './model';

declare global {
	interface Window {
		spAdmin?: unknown;
	}
}

export function bootstrap() {
	const b = object(window.spAdmin);
	const native: NativeCollectionMap = Object.fromEntries(
		Object.entries(map(b.native)).map(([name, raw]) => {
			const n = object(raw),
				path = text(n.path),
				postType = text(n.postType);
			if (!path || !postType)
				throw new Error('Missing native collection transport.');
			return [
				name,
				{
					path,
					postType,
					terms: Object.fromEntries(
						Object.entries(map(n.terms ?? {})).map(([column, value]) => {
							const key = text(value);
							if (!key) throw new Error('Missing native taxonomy field.');
							return [column, key];
						})
					),
				},
			];
		})
	);
	return {
		native,
		api: (text(b.api) ?? '/wp-json/spacepress/v1').replace(/\/+$/, ''),
		readable: strings(b.readable),
		role: text(b.role) ?? 'subscriber',
	};
}

let cachedSpAdmin: unknown;
let cachedClient: SpacepressAdminClient | null = null;

/**
 * Shared SpacePress admin client backed by WordPress's `apiFetch` and `window.spAdmin`.
 * Automatically refreshes whenever `window.spAdmin` is replaced (e.g. between tests).
 */
export function getAdminClient(): SpacepressAdminClient {
	if (cachedClient && cachedSpAdmin === window.spAdmin) {
		return cachedClient;
	}
	const boot = bootstrap();
	cachedSpAdmin = window.spAdmin;
	cachedClient = new SpacepressAdminClient({
		transport: createApiFetchTransport(apiFetch, { apiBaseUrl: boot.api }),
		role: boot.role,
		native: boot.native,
		readable: boot.readable,
	});
	return cachedClient;
}

export function native(collection: string) {
	return bootstrap().native[collection];
}

/**
 * A request to SpacePress's API (`/wp-json/spacepress/v1`, from `window.spAdmin.api`): `url` instead of `path`, so
 * api-fetch sends the nonce and the cookie and parses problems as for any core route.
 */
export function api(path: string): { url: string } {
	return { url: bootstrap().api + path };
}

/** An api-fetch target for a collection: its core route when it has one, else SpacePress's API. */
export function target(
	collection: string,
	suffix = ''
): { path: string } | { url: string } {
	const n = native(collection);
	return n
		? { path: n.path + suffix }
		: api(`/${encodeURIComponent(collection)}${suffix}`);
}

export function unwrap(value: unknown): unknown {
	const r = object(value);
	return 'data' in r ? r.data : r;
}

export function resetSchemaCache(): void {
	cachedClient?.clearSchemaCache();
	cachedClient = null;
	cachedSpAdmin = undefined;
}

export async function schema(options?: { force?: boolean }): Promise<Schema> {
	return getAdminClient().schema({ force: options?.force ?? true });
}

export async function collectionSpec(
	name: string,
	options?: { force?: boolean }
): Promise<Collection> {
	return getAdminClient().collectionSpec(name, {
		force: options?.force ?? true,
	});
}

export function message(error: unknown): string {
	return formatErrorMessage(error);
}

export type Load<T> =
	| { kind: 'loading' }
	| { kind: 'error'; message: string; error?: unknown }
	| { kind: 'ready'; value: T };

export function useLoad<T>(
	load: () => Promise<T>,
	deps: readonly unknown[]
): LoadState<T> {
	return useAsyncLoad(load, deps);
}

export function collectionForPostType(postType: string): string {
	return getAdminClient().collectionForPostType(postType);
}

/** Native meta already has SpacePress's decoded field names and value shapes. */
export function fromNative(c: Collection, value: unknown): Row {
	return getAdminClient().fromNative(c, value);
}

export function toNative(c: Collection, values: Row): Row {
	return getAdminClient().toNative(c, values);
}

export async function read(
	c: Collection,
	id: string
): Promise<{ row: Row; editable: boolean }> {
	return getAdminClient().read(c, id);
}

/** Gutenberg writes core fields; use a partial form when one is masked or read-only. */
export function nativeEditor(
	c: Collection,
	row: Row,
	editable: boolean
): boolean {
	return getAdminClient().usesNativeEditor(c, row, editable);
}

export async function save(
	c: Collection,
	values: Row,
	id?: string
): Promise<Row> {
	return getAdminClient().save(c, values, id);
}

/** parse:false keeps pagination headers; parse the same problem body on failures. */
export async function response(
	to: { path: string } | { url: string }
): Promise<Response> {
	try {
		return await apiFetch({ ...to, parse: false });
	} catch (e: unknown) {
		if (e instanceof Response) {
			const problem: unknown = await e.json();
			throw problem;
		}
		throw e;
	}
}

export async function remove(c: Collection, id: string): Promise<void> {
	return getAdminClient().remove(c, id);
}

export async function list(
	c: Collection,
	opts: ListOptions
): Promise<ListResult> {
	return getAdminClient().list(c, opts);
}

/** Resolve editor navigation through the active SpacePress adapter or the native WordPress routes. */
export function entityEditorPath(postType: string, postId: string): string {
	const collection = Object.entries(bootstrap().native).find(
		([, value]) => value.postType === postType
	)?.[0];
	return collection
		? `/collections/${encodeURIComponent(collection)}/${encodeURIComponent(postId)}`
		: `/types/${encodeURIComponent(postType)}/edit/${encodeURIComponent(postId)}`;
}
