const API_CONFIG = Object.freeze({
	BASE_URL: 'http://localhost:5174',
	PREFIX: '/api',
	VERSION: '/v1',

	MODULES: {
		AUTH: {
		BASE: '/auth',
			ENDPOINTS: {
				LOGIN: '/sign-in',
				ME: '/profile',
				LOGOUT: '/sign-out',
			},
		},
		SALES: {
		BASE: '/sales',
			ENDPOINTS: {
				CREATE: '/new',
				ME: '/profile',
				LOGOUT: '/sign-out',
			},
		},
	},
})

export function getApiUrl(moduleName, endpointName) {
    const module = API_CONFIG.MODULES[moduleName];
    if (!module) throw new Error(`API module "${moduleName}" not found`);

    const endpoint = module.ENDPOINTS[endpointName];
    if (!endpoint) throw new Error(`Endpoint "${endpointName}" not found in module "${moduleName}"`);

    const pathParts = [
        API_CONFIG.PREFIX,
        API_CONFIG.VERSION,
        module.BASE,
        endpoint
    ];

    const fullPath = pathParts.join('/').replace(/\/+/g, '/');
    
    return `${API_CONFIG.BASE_URL}${fullPath}`;
}