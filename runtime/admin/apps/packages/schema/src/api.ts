import apiFetch from '@wordpress/api-fetch';
import {
	SpacepressAdminClient,
	createApiFetchTransport,
	formatErrorMessage,
	useAsyncLoad,
	type ListOptions,
	type ListResult,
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

type Bootstrap = {
	native: NativeCollectionMap;
	api: string;
	readable: string[];
	role: string;
	contributions: Row;
};

let cachedBoot: Bootstrap | null = null;
let cachedBootSource: unknown;

/** `window.spAdmin`, parsed once for each bootstrap object (it is replaced, never mutated). */
export function bootstrap(): Bootstrap {
	if (cachedBoot && cachedBootSource === window.spAdmin) return cachedBoot;
	cachedBoot = parseBootstrap(window.spAdmin);
	cachedBootSource = window.spAdmin;
	return cachedBoot;
}

function parseBootstrap(value: unknown): Bootstrap {
	const b = object(value);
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
		contributions: map(b.contributions ?? {}),
	};
}

let cachedSpAdmin: unknown;
let cachedClient: SpacepressAdminClient | null = null;
let bypassInlineSchema = false;
let bypassedBootstrap: unknown = null;
let inlineScreenState: {
	bootstrap: unknown;
	initialKey: string;
	initialInstance: symbol;
	leftInitial: boolean;
} | null = null;

function readInlineSchema(): unknown {
	const currentBootstrap = window.spAdmin ?? null;
	if (bypassInlineSchema && currentBootstrap !== bypassedBootstrap) {
		bypassInlineSchema = false;
		bypassedBootstrap = null;
	}
	if (bypassInlineSchema) return undefined;
	const inlined =
		window.spAdmin && typeof window.spAdmin === 'object'
			? (window.spAdmin as Record<string, unknown>).schema
			: undefined;
	return inlined && typeof inlined === 'object' && !Array.isArray(inlined)
		? inlined
		: undefined;
}

/**
 * Shared SpacePress admin client backed by WordPress's `apiFetch` and `window.spAdmin`.
 * Automatically refreshes whenever `window.spAdmin` is replaced (e.g. between tests) and
 * seeds its schema cache from `window.spAdmin.schema` when present on initial page boot.
 */
export function getAdminClient(): SpacepressAdminClient {
	if (cachedClient && cachedSpAdmin === window.spAdmin) {
		return cachedClient;
	}
	const boot = bootstrap();
	const initialSchema = readInlineSchema();
	cachedSpAdmin = window.spAdmin;
	cachedClient = new SpacepressAdminClient({
		transport: createApiFetchTransport(apiFetch, { apiBaseUrl: boot.api }),
		role: boot.role,
		contributions: boot.contributions,
		native: boot.native,
		readable: boot.readable,
		initialSchema,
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

/** Stop serving the server-inlined schema for the current bootstrap; later reads fetch it. */
function leaveInlineSchema(): void {
	bypassInlineSchema = true;
	bypassedBootstrap = window.spAdmin ?? null;
	if (inlineScreenState) {
		inlineScreenState.leftInitial = true;
	}
}

export function resetSchemaCache(): void {
	leaveInlineSchema();
	inlineScreenState = null;
	cachedClient?.clearSchemaCache();
	cachedClient = null;
	cachedSpAdmin = undefined;
}

export function schema(options?: { force?: boolean }): Promise<Schema> {
	if (options?.force) leaveInlineSchema();
	return getAdminClient().schema(options);
}

export async function collectionSpec(
	name: string,
	options?: { force?: boolean }
): Promise<Collection> {
	if (options?.force) leaveInlineSchema();
	return getAdminClient().collectionSpec(name, options);
}

/**
 * Pure check for whether `screenKey` on `instanceToken` may still use the server-inlined
 * `window.spAdmin.schema` without a network fetch (true only for the initial page-load screen
 * instance, including React StrictMode's double-render/double-effect on that same mount).
 */
export function peekUseInitialInlineSchema(
	screenKey: string,
	instanceToken: symbol
): boolean {
	if (!readInlineSchema()) return false;
	const state = inlineScreenState;
	if (!state || state.bootstrap !== (window.spAdmin ?? null)) return true;
	return (
		!state.leftInitial &&
		state.initialKey === screenKey &&
		state.initialInstance === instanceToken
	);
}

/**
 * Record the screen key & mount instance that claimed or left the initial inline schema.
 * Returns `true` when this call stays on the initial inline-boot screen (0 fetches),
 * or `false` when it must fetch a fresh schema from the API.
 */
export function claimInitialInlineSchema(
	screenKey: string,
	instanceToken: symbol
): boolean {
	if (!readInlineSchema()) return false;
	const onInitialScreen = peekUseInitialInlineSchema(screenKey, instanceToken);
	const currentBootstrap = window.spAdmin ?? null;
	if (!inlineScreenState || inlineScreenState.bootstrap !== currentBootstrap) {
		inlineScreenState = {
			bootstrap: currentBootstrap,
			initialKey: screenKey,
			initialInstance: instanceToken,
			leftInitial: false,
		};
	} else if (!onInitialScreen) {
		inlineScreenState.leftInitial = true;
	}
	return onInitialScreen;
}

export function screenCollectionSpec(
	name: string,
	screenKey: string,
	instanceToken: symbol
): Promise<Collection> {
	const useInline = claimInitialInlineSchema(screenKey, instanceToken);
	return collectionSpec(name, { force: !useInline });
}

export function message(error: unknown): string {
	return formatErrorMessage(error);
}

export { useAsyncLoad as useLoad };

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
	row: Row | null,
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

export async function list(
	c: Collection,
	opts: ListOptions
): Promise<ListResult> {
	return getAdminClient().list(c, opts);
}

/** The admin route of one record in a SpacePress collection. */
export function recordPath(c: Collection, row: Row): string {
	return `/collections/${c.name}/${encodeURIComponent(String(row[c.primaryKey]))}`;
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
