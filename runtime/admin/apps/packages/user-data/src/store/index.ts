import { createReduxStore, register } from '@wordpress/data';
import reducer from './reducer';
import * as actions from './actions';
import * as privateActions from './private-actions';
import * as selectors from './selectors';
import type { State } from './types';
import { unlock } from '../lock-unlock';

export const STORE_NAME: string = 'user-data';

export const store = createReduxStore<
	State,
	typeof actions,
	typeof selectors
>( STORE_NAME, { reducer, actions, selectors } );

// Register private actions for internal use by thunks.
// eslint-disable-next-line @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-member-access -- unlock() returns any by design
unlock( store ).registerPrivateActions( privateActions );

// A second registration of the same name (hot module reloading) only logs and
// returns the existing store; @wordpress/data does not throw for it.
register( store );
