import { Backend } from './types';
import { stubBackend } from './stub';

// Swap this for the real Supabase/RevenueCat-backed implementation once
// those accounts exist — everything else in the app depends only on the
// `Backend` interface, not on this line.
export const backend: Backend = stubBackend;

export type { Backend, EntitlementStatus } from './types';
