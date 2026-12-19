import {
	Suspense,
	useMemo,
	useEffect,
	useRef,
	lazy,
	type ComponentType,
	type LazyExoticComponent,
} from 'react';
import { doAction } from '@wordpress/hooks';
import { WidgetLoadingOverlay } from '../widget-loading-overlay';
import { useDashboardWidgetContext } from '../widget-context';
import { hasDefaultExport } from '../../utils/has-default-export';
import type {
	DashboardWidgetType,
	DashboardWidget,
	DashboardWidgetBadge,
	WidgetRenderProps,
	WidgetErrorConfig,
} from '../../types';

type WidgetComponentType = ComponentType< WidgetRenderProps< unknown > >;

interface WidgetModule {
	default: WidgetComponentType;
}

function isValidWidgetModule( module: unknown ): module is WidgetModule {
	return hasDefaultExport( module ) && typeof module.default === 'function';
}

// One lazy component per render module, shared by every instance of the
// widget type, so a loaded module never suspends again.
const lazyWidgets = new Map<
	string,
	LazyExoticComponent< WidgetComponentType >
>();

function lazyWidget( renderModule: string ) {
	let component = lazyWidgets.get( renderModule );
	if ( ! component ) {
		component = lazy( async () => {
			try {
				const module: unknown = await import( renderModule );
				if ( ! isValidWidgetModule( module ) ) {
					throw new Error( `Invalid widget module: ${ renderModule }` );
				}
				return module;
			} catch ( error ) {
				// Let a later mount retry a failed load.
				lazyWidgets.delete( renderModule );
				throw error;
			}
		} );
		lazyWidgets.set( renderModule, component );
	}
	return component;
}

/**
 * Emits a `dashboard.widgetRendered` action via `@wordpress/hooks`
 * when the widget render module resolves and mounts.
 *
 * Placed inside the Suspense boundary so it only mounts
 * after the lazy component has loaded. Consumers subscribe
 * with `addAction( 'dashboard.widgetRendered', 'namespace', cb )`.
 *
 * The action receives the widget instance: `{ uid, name, position }`.
 */
function WidgetRenderedAction() {
	const widget = useDashboardWidgetContext();
	const hasFired = useRef( false );

	useEffect( () => {
		if ( ! widget || hasFired.current ) {
			return;
		}

		hasFired.current = true;
		// eslint-disable-next-line @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-call -- @wordpress/hooks is untyped
		doAction( 'dashboard.widgetRendered', widget );
	}, [ widget ] );

	return null;
}

export default function WidgetRender( {
	widget,
	widgetType,
	onRemove,
	setBadge,
	setError,
}: {
	widget: DashboardWidget< unknown >;
	widgetType: DashboardWidgetType< unknown >;
	onRemove?: () => void;
	setBadge?: ( badge: string | number | DashboardWidgetBadge | null ) => void;
	setError?: ( error: WidgetErrorConfig | true | null ) => void;
} ) {
	const InlineComponent = widgetType.render;
	const WidgetComponent = useMemo( () => {
		if ( InlineComponent ) {
			return InlineComponent;
		}
		const renderModule = widgetType.render_module;
		if ( renderModule ) {
			return lazyWidget( renderModule );
		}
		return lazy( async () => {
			throw new Error(
				`Widget "${ widgetType.name }" has neither render nor render_module.`
			);
		} );
	}, [ InlineComponent, widgetType.name, widgetType.render_module ] );

	if ( InlineComponent ) {
		return (
			<>
				<InlineComponent
					attributes={ widget.attributes }
					onRemove={ onRemove }
					setBadge={ setBadge }
					setError={ setError }
				/>
				<WidgetRenderedAction />
			</>
		);
	}

	return (
		<Suspense fallback={ <WidgetLoadingOverlay /> }>
			<WidgetComponent
				attributes={ widget.attributes }
				onRemove={ onRemove }
				setBadge={ setBadge }
				setError={ setError }
			/>

			<WidgetRenderedAction />
		</Suspense>
	);
}
