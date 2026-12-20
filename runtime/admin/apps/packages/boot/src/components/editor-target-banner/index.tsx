import clsx from 'clsx';
import { parseEditorTarget } from '../../editor-target';
import type { EditorTargetInput } from '../../store/types';
import './style.scss';

export interface EditorTargetBannerProps {
	target: EditorTargetInput | null | undefined;
}

/**
 * Native target-environment banner (preview, draft, or live) rendered inside the
 * admin shell when a host configures `editorTarget`.
 */
export function EditorTargetBanner( { target }: EditorTargetBannerProps ) {
	const resolved = parseEditorTarget( target );
	if ( ! resolved ) {
		return null;
	}

	return (
		<div
			className={ clsx(
				'spacepress-admin-editor-target',
				`is-${ resolved.kind }`
			) }
			role="status"
			data-editor-target={ resolved.kind }
		>
			<strong className="spacepress-admin-editor-target__label">
				{ resolved.label }
			</strong>
			{ resolved.detail && (
				<span className="spacepress-admin-editor-target__detail">
					{ resolved.detail }
				</span>
			) }
		</div>
	);
}

export default EditorTargetBanner;
