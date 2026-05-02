import { authState } from '@/auth/authState.js';

export function requireAuth() {

	if (!authState.isInitialized()) {
		return null;
	}

	if (!authState.isAuthenticated()) {
		return { redirect: '/login' };
	}

	return null;
}

export function requireGuest() {

	if (!authState.isInitialized()) {
		return null;
	}

	if (authState.isAuthenticated()) {
		return { redirect: '/dashboard' };
	}

	return null;
}

export function requireRole(role, context = {}) {
    const auth = requireAuth(); 
    if (auth) return auth;

    const user = authState.getState().user;
    if (user.role !== role) {
        return { error: 401 };
    }

    if (!authState.hasPermission(context.action, context.resource)) {
        return { error: 403 };
    }

    return null;
}