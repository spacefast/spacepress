import { useCallback, useEffect, useState } from 'react';
import apiFetch from '@wordpress/api-fetch';
import { Button, Spinner } from '@wordpress/components';
import { chartBar, listView, postList, table as tableIcon } from '@wordpress/icons';
import { RouterLink } from '@spacepress-admin/admin-toolkit';
import type {
	DeclarativeWidgetDefinition,
	DeclarativeWidgetField,
} from '@spacepress-admin/boot';
import type { DashboardWidgetType, WidgetRenderProps } from '@spacepress-admin/dashboard';

function atPath(value: unknown, path?: string): unknown {
	if (!path) return value;
	return path.split('.').reduce<unknown>(
		(acc, key) =>
			acc !== null && typeof acc === 'object'
				? (acc as Record<string, unknown>)[key]
				: undefined,
		value
	);
}

function buildAbilityPath(ability: string, input?: Record<string, unknown>): string {
	const base = `/wp-abilities/v1/abilities/${ability}/run`;
	if (!input || Object.keys(input).length === 0) return base;
	const query = new URLSearchParams();
	const append = (prefix: string, val: unknown) => {
		if (val === null || val === undefined) return;
		if (typeof val === 'object') {
			for (const [k, v] of Object.entries(val as Record<string, unknown>)) {
				append(`${prefix}[${k}]`, v);
			}
		} else {
			query.append(prefix, String(val));
		}
	};
	for (const [k, v] of Object.entries(input)) {
		append(`input[${k}]`, v);
	}
	return `${base}?${query.toString()}`;
}

function formatMetricValue(value: unknown, format?: string): string {
	if (value === null || value === undefined) return '—';
	if (typeof value === 'number') {
		if (format === 'currency') {
			return new Intl.NumberFormat(undefined, {
				style: 'currency',
				currency: 'USD',
				maximumFractionDigits: 2,
			}).format(value);
		}
		if (format === 'percent') {
			return `${value}%`;
		}
		return new Intl.NumberFormat().format(value);
	}
	return String(value);
}

function fieldKey(f: DeclarativeWidgetField): string {
	return f.id ?? f.key ?? '';
}

function fieldLabel(f: DeclarativeWidgetField): string {
	return f.label ?? f.id ?? f.key ?? '';
}

function fieldFormat(f: DeclarativeWidgetField): string | undefined {
	if (f.format) return f.format;
	if (f.type === 'datetime') return 'date';
	if (f.type === 'number' || f.type === 'integer') return 'number';
	return undefined;
}

function formatFieldValue(value: unknown, format?: string): string {
	if (value === null || value === undefined || value === '') return '—';
	if (typeof value === 'boolean') return value ? 'Yes' : 'No';
	if (format === 'date' && typeof value === 'string') {
		const d = new Date(value);
		if (!Number.isNaN(d.getTime())) {
			return new Intl.DateTimeFormat(undefined, {
				month: 'short',
				day: 'numeric',
			}).format(d);
		}
	}
	if (format === 'number' && typeof value === 'number') {
		return new Intl.NumberFormat().format(value);
	}
	if (typeof value === 'object') return JSON.stringify(value);
	return String(value);
}

function DeclarativeWidgetBody({
	definition,
	setError,
}: {
	definition: DeclarativeWidgetDefinition;
	setError?: WidgetRenderProps['setError'];
}) {
	const [data, setData] = useState<unknown>(null);
	const [loading, setLoading] = useState(true);
	const [tick, setTick] = useState(0);

	const ability = definition.ability || definition.action || '';

	const reload = useCallback(() => {
		setTick((n) => n + 1);
	}, []);

	useEffect(() => {
		let active = true;
		setLoading(true);
		setError?.(null);
		apiFetch({ path: buildAbilityPath(ability, definition.input) })
			.then((res) => {
				if (active) {
					setData(res);
					setLoading(false);
				}
			})
			.catch((err: unknown) => {
				if (!active) return;
				setLoading(false);
				const msg =
					err && typeof err === 'object' && 'message' in err
						? String((err as { message: unknown }).message)
						: 'Unable to load widget data.';
				setError?.({
					message: msg,
					action: {
						label: 'Retry',
						onClick: () => {
							setError?.(null);
							reload();
						},
					},
				});
			});
		return () => {
			active = false;
		};
	}, [ability, definition.input, tick, reload, setError]);

	if (loading) {
		return (
			<div className="sp-widget__loading">
				<Spinner />
				<span>Loading…</span>
			</div>
		);
	}

	const display = definition.display ?? 'summary';

	let body: React.ReactNode = null;

	if (display === 'metrics') {
		const metrics = definition.metrics ?? [];
		const record =
			data && typeof data === 'object' && !Array.isArray(data)
				? (data as Record<string, unknown>)
				: {};
		const entries =
			metrics.length > 0
				? metrics.map((m, idx) => {
						const path = m.path ?? m.key ?? m.id ?? '';
						return {
							key: m.id ?? m.key ?? m.path ?? `m${idx}`,
							label: m.label,
							value: formatMetricValue(atPath(record, path), m.format),
						};
					})
				: Object.entries(record).map(([key, val]) => ({
						key,
						label: key,
						value: formatMetricValue(val),
					}));
		body = entries.length ? (
			<div className="sp-widget__metrics">
				{entries.map((entry) => (
					<div key={entry.key} className="sp-widget__metric">
						<span className="sp-widget__metric-label">{entry.label}</span>
						<span className="sp-widget__metric-value">{entry.value}</span>
					</div>
				))}
			</div>
		) : (
			<div className="sp-widget__empty">No metrics available.</div>
		);
	} else if (display === 'list' || display === 'table') {
		const rawList = atPath(data, definition.items);
		const rows = Array.isArray(rawList)
			? rawList.filter(
					(r): r is Record<string, unknown> => r !== null && typeof r === 'object'
				)
			: [];
		const fields: DeclarativeWidgetField[] =
			definition.fields && definition.fields.length > 0
				? definition.fields
				: rows[0]
					? Object.keys(rows[0])
							.slice(0, 4)
							.map((id) => ({ id, label: id }))
					: [];

		if (rows.length === 0) {
			body = <div className="sp-widget__empty">No items to display.</div>;
		} else if (display === 'table') {
			body = (
				<div className="sp-widget__table-wrap">
					<table className="sp-widget__table">
						<thead>
							<tr>
								{fields.map((f) => (
									<th key={fieldKey(f)}>{fieldLabel(f)}</th>
								))}
							</tr>
						</thead>
						<tbody>
							{rows.slice(0, 10).map((row, idx) => (
								<tr key={String(row.id ?? idx)}>
									{fields.map((f) => (
										<td key={fieldKey(f)}>
											{f.format === 'badge' ? (
												<span className="sp-widget__pill">
													{formatFieldValue(atPath(row, fieldKey(f)))}
												</span>
											) : (
												formatFieldValue(
													atPath(row, fieldKey(f)),
													fieldFormat(f)
												)
											)}
										</td>
									))}
								</tr>
							))}
						</tbody>
					</table>
				</div>
			);
		} else {
			const [primary, ...secondary] = fields;
			body = (
				<ul className="sp-widget__list">
					{rows.slice(0, 8).map((row, idx) => (
						<li key={String(row.id ?? idx)} className="sp-widget__row">
							<div className="sp-widget__row-main">
								<span className="sp-widget__row-title">
									{primary
										? formatFieldValue(
												atPath(row, fieldKey(primary)),
												fieldFormat(primary)
											)
										: `#${idx + 1}`}
								</span>
								{secondary.length > 0 && (
									<span className="sp-widget__row-meta">
										{secondary
											.slice(0, 2)
											.map((f) =>
												formatFieldValue(
													atPath(row, fieldKey(f)),
													fieldFormat(f)
												)
											)
											.join(' · ')}
									</span>
								)}
							</div>
						</li>
					))}
				</ul>
			);
		}
	} else {
		const record =
			data && typeof data === 'object' && !Array.isArray(data)
				? (data as Record<string, unknown>)
				: { Value: data };
		const fields =
			definition.fields && definition.fields.length > 0
				? definition.fields.map((f) => ({
						key: fieldKey(f),
						label: fieldLabel(f),
						value: formatFieldValue(atPath(record, fieldKey(f)), fieldFormat(f)),
					}))
				: Object.entries(record)
						.slice(0, 8)
						.map(([key, val]) => ({
							key,
							label: key,
							value: formatFieldValue(val),
						}));
		body = (
			<dl className="sp-widget__summary">
				{fields.map((f) => (
					<div key={f.key} className="sp-widget__summary-row">
						<dt>{f.label}</dt>
						<dd>{f.value}</dd>
					</div>
				))}
			</dl>
		);
	}

	return (
		<div className="sp-widget">
			{body}
			<div className="sp-widget__footer">
				{definition.link ? (
					<RouterLink to={definition.link.to} className="sp-widget__link-chip">
						{definition.link.label}
					</RouterLink>
				) : (
					<span />
				)}
				<Button variant="tertiary" size="small" onClick={reload}>
					Refresh
				</Button>
			</div>
		</div>
	);
}

function widgetIcon(display?: string) {
	switch (display) {
		case 'metrics':
			return chartBar;
		case 'table':
			return tableIcon;
		case 'list':
			return listView;
		default:
			return postList;
	}
}

// One converted type per definition, so the render component keeps its identity across
// recomputes and React does not remount (and refetch) the widget.
const convertedTypes = new WeakMap<
	DeclarativeWidgetDefinition,
	DashboardWidgetType<unknown>
>();

export function toDashboardWidgetType(
	definition: DeclarativeWidgetDefinition
): DashboardWidgetType<unknown> {
	const cached = convertedTypes.get(definition);
	if (cached) return cached;
	const RenderComponent = (props: WidgetRenderProps<unknown>) => (
		<DeclarativeWidgetBody definition={definition} setError={props.setError} />
	);
	const type: DashboardWidgetType<unknown> = {
		name: definition.type || `sp-widget/${definition.id}`,
		title: definition.title,
		description: definition.description,
		info: definition.info,
		icon: widgetIcon(definition.display),
		example: {},
		defaults: {
			width: definition.width ?? 2,
			height: definition.height ?? 2,
		},
		render: RenderComponent,
	};
	convertedTypes.set(definition, type);
	return type;
}
