/**
 * Generates the state key for an entity's field collections and view configs.
 *
 * @param kind    Entity kind (e.g., 'root', 'postType', 'taxonomy').
 * @param name    Entity name (e.g., 'user', 'post', 'category').
 * @param variant Optional. View config identifier.
 * @return State key string.
 */
export function getEntityStateKey(
	kind: string,
	name: string,
	variant?: string | null
): string {
	return variant ? `${ kind }-${ name }-${ variant }` : `${ kind }-${ name }`;
}
