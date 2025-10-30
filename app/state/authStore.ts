import { User, UserRole } from './types';

export interface SessionState { user?: User; token?: string }

let state: SessionState = {};

export function setSession(next: SessionState) { state = next }
export function getSession(): SessionState { return state }
export function isAuthenticated(): boolean { return !!state.token }
export function hasRole(role: UserRole): boolean { return !!state.user?.roles.includes(role) }

export function requireAuth() {
  if (!isAuthenticated()) throw new Error('Not authenticated');
}
