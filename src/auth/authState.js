const STATUSES = Object.freeze({
    LOADING:         'loading',
    AUTHENTICATED:   'authenticated',
    UNAUTHENTICATED: 'unauthenticated',
    ERROR:           'error',
});

let _state = {
	user:   null,
	status: STATUSES.LOADING,
};

let _initialized = false;
const _listeners = new Set();

function _notify() {

	const snapshot = Object.freeze({ ..._state });
	
	_listeners.forEach((fn) => {
		try { fn(snapshot); }
		catch (e) { console.error('[authState] listener error:', e); }
	});
}

export const authState = {
  	STATUSES,

	isAuthenticated() {
		return _state.status === STATUSES.AUTHENTICATED;
	},

	isLoading() {
		return _state.status === STATUSES.LOADING;
	},

	isInitialized() {
		return _initialized;
	},

	setUser(user) {
		_state = { user, status: STATUSES.AUTHENTICATED };
		_initialized = true;
		_notify();
	},

    getUser() {
        return _state.user;
    },

	clear() {
		_state = { user: null, status: STATUSES.UNAUTHENTICATED };
		_initialized = true;
		_notify();
	},

	markInitialized() {
		_initialized = true;
		_notify();
	},

	getState() {
		return Object.freeze({ ..._state });
	},

	subscribe(fn) {
		_listeners.add(fn);
		return () => _listeners.delete(fn);
	},

    setError(errorMessage) {
        _state = { ..._state, error: errorMessage, status: STATUSES.ERROR };
        _notify();
    },

    getError() {
        return _state.error;
    },

    setLoading() {
        _state = { ..._state, status: STATUSES.LOADING, error: null };
        _notify();
    },

    hasPermission(action, resource) {
        const user = this.getUser();
        if (!user || !user.permissions) return false;
        return user.permissions.some((p) => p.action === action && p.resource === resource);
    },

    getAttributes() {
        const user = this.getUser();
        return user ? user.attributes || {} : {};
    },
};
