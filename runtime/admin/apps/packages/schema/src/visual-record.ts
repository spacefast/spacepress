import { AdminApiError, unwrapEnvelope, type SpacepressAdminClient } from '@spacepress/admin-ui';
import { allowed, isRow, object, text, type Collection, type Row } from './model';

export type FieldRef = { collection: string; id: string; field: string; index?: number; layout?: string };
export type Selection = { ref: FieldRef; name: string; spec: Collection; row: Row; revision: string; staged: boolean };

export function fieldRef(value: unknown): FieldRef | undefined {
	if (!isRow(value)) return;
	const { collection, id, field, index, layout } = value;
	if (typeof collection !== 'string' || typeof field !== 'string' || typeof id !== 'string') return;
	if (![collection, field].every(key => /^[A-Za-z][A-Za-z0-9_]*$/.test(key) && !Object.hasOwn(Object.prototype, key))) return;
	if (!/^[1-9]\d*$/.test(id) || !Number.isSafeInteger(Number(id))) return;
	if (index !== undefined && (typeof index !== 'number' || !Number.isSafeInteger(index) || index < 0)) return;
	if (index !== undefined && (typeof layout !== 'string' || !layout)) return;
	return { collection, id, field, index, layout: typeof layout === 'string' ? layout : undefined };
}

// A preview selects a field. The WordPress origin resolves the schema, value and
// revision itself. No authority or save instructions ever come from the iframe.
export function visualRecord(client: SpacepressAdminClient, ref: FieldRef) {
	const path = `${client.apiPrefix}/${ref.collection}/${ref.id}`;
	const request = async (suffix: string, method: 'GET' | 'POST' = 'GET', body?: Row) =>
		object(unwrapEnvelope(await client.requestJson({ path: path + suffix, method, body })));
	return {
		async open(): Promise<Selection> {
			const spec = await client.collectionSpec(ref.collection);
			const name = ref.field === 'content' ? (spec.columns.emdashContent ? 'emdashContent' : spec.content ?? 'body') : ref.field;
			const column = spec.columns[name];
			if (spec.kindType !== 'post' || !column || !allowed(column.read, 'guest') || column.generated || column.system || !allowed(column.write, client.role) ||
				['slug', 'status', 'authorId', 'id', 'password'].includes(name) || name === spec.primaryKey) {
				throw new Error('This field is read-only.');
			}
			let staged;
			try {
				staged = await request('/staged');
			} catch (error) {
				if (!(error instanceof AdminApiError && error.status === 404)) throw error;
			}
			if (staged?.promoteAt) throw new Error('This record has a scheduled publication. Review it before editing.');
			const row = staged ? object(staged.row) : await request('');
			const revision = text((staged ?? row)._rev);
			if (!revision || String(row[spec.primaryKey]) !== ref.id) throw new Error('Reload the record before editing.');
			let selected = ref;
			if (ref.index !== undefined) {
				const rows = row[name];
				const section = Array.isArray(rows) && rows[ref.index];
				if (!isRow(section) || section.layout !== ref.layout) {
					if (!staged) throw new Error('The sections have changed. Reload the page before editing.');
					// When the draft has moved or removed a live section, show the full
					// list and let the editor select a section in the signed preview.
					selected = { collection: ref.collection, id: ref.id, field: ref.field };
				}
			}
			return { ref: selected, name, spec, row, revision, staged: Boolean(staged) };
		},
		async save(item: Selection, value: unknown): Promise<Selection> {
			const row = await client.propose(item.spec, ref.id, { [item.name]: value, _rev: item.revision });
			const revision = text(row._rev);
			if (!revision) throw new Error('Reload to check the saved draft.');
			return { ...item, revision, row, staged: true };
		},
		async preview() {
			const token = text((await request('/staged/preview', 'POST', {})).token);
			if (!token) throw new Error('Could not preview this draft.');
			return token;
		},
		async review(revision: string) {
			const result = await request('/staged/compare');
			if (result._rev !== revision) throw new Error('The draft changed. Reload to review it.');
			if (!Array.isArray(result.changes)) throw new Error('Unable to read the changes.');
			return result.changes.map(raw => {
				const change = object(raw);
				if (!text(change.field) || !('live' in change) || !('staged' in change)) {
					throw new Error('Unable to read the changes.');
				}
				return change;
			});
		},
		publish: (item: Selection) => client.decideProposal(item.spec, ref.id, item.revision, true),
	};
}
