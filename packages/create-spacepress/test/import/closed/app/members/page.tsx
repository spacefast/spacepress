import { remember } from '../../lib/cache';

export default function Page() { return <p>{`beds ${remember(new Map(), 'a', 'kept')}`}</p>; }
