import { lazy } from 'react';
import {
	AdminClientProvider,
	Fields as SharedFields,
	useFieldDrafts as useSharedFieldDrafts,
	type FieldDrafts,
	type FieldTree,
} from '@spacepress/admin-ui';
import type { Columns, EditingObjects, Row } from './model';
import { bootstrap, getAdminClient } from './api';

export type { FieldDrafts, FieldTree };

/** Loaded by the first form that has rich text. */
export const RichTextField = lazy(() => import('@spacepress-admin/rich-text'));

/** The document owns drafts, including while its field panel is collapsed. */
export function useFieldDrafts(tree?: FieldTree): FieldDrafts {
	return useSharedFieldDrafts(
		tree ? { ...tree, role: tree.role ?? bootstrap().role } : undefined
	);
}

export function Fields({
	fields,
	values,
	onChange,
	editing = true,
	disabled = false,
	omit = [],
	objects,
	jsonDrafts,
	path = '',
	role,
}: {
	fields: Columns;
	values: Row;
	onChange: (key: string, value: unknown) => void;
	editing?: boolean;
	disabled?: boolean;
	omit?: string[];
	objects?: EditingObjects;
	jsonDrafts?: FieldDrafts;
	path?: string;
	role?: string;
}) {
	const client = getAdminClient();
	const effectiveRole = role ?? bootstrap().role;
	return (
		<AdminClientProvider client={client} richText={RichTextField}>
			<div className="sp-ui-root">
				<SharedFields
					fields={fields}
					values={values}
					onChange={onChange}
					editing={editing}
					disabled={disabled}
					omit={omit}
					objects={objects}
					jsonDrafts={jsonDrafts}
					path={path}
					role={effectiveRole}
				/>
			</div>
		</AdminClientProvider>
	);
}
