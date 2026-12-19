import type { Post } from '@wordpress/core-data';
import { renderedText } from '../../../packages/boot/src/rendered-text';

/** The visible text of a post's excerpt, whether it arrives raw or as `{ rendered }`. */
export function postExcerptText(item: Post): string {
	return renderedText(typeof item.excerpt === 'string' ? item.excerpt : (item.excerpt?.rendered ?? ''));
}
