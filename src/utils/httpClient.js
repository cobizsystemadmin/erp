import { getApiUrl } from '@/configs/apiConfig.js';
import { SESSION_EXPIRED_EVENT } from "@/utils/events.js";

export class ApiError extends Error {
    constructor(message, status, details = null) {
        super(message);
        this.name = 'ApiError';
        this.status = status;
        this.details = details;
    }
}

async function safeJson(response) {
    try {
        return await response.json();
    } catch {
        return null;
    }
}

function extractMessage(body, fallback) {
    if (!body) return fallback;
    return body.message || body.error?.message || body.error || fallback;
}

async function request(endpoint, options = {}) {

    const url = endpoint.startsWith('http') ? endpoint : `${BASE_URL}${endpoint}`;

    const headers = {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        'X-Requested-With': 'XMLHttpRequest',
        ...options.headers,
    };

    let response;

    try {
        response = await fetch(url, {
            ...options,
            headers,
            credentials: 'include', 
        });
    } catch (networkError) {
        throw new ApiError(
            'Unable to reach the server. Please check your connection.',
            0,
            { originalError: networkError }
        );
    }

    const body = response.status === 204 ? null : await safeJson(response);

    if (!response.ok) {
        const message = extractMessage(body, `Request failed with status ${response.status}.`);

        if (response.status === 401 && !options.skipSessionExpiredEvent) {
            window.dispatchEvent(new CustomEvent(SESSION_EXPIRED_EVENT));
        }

        throw new ApiError(message, response.status, body);
    }

    return {
        ok: response.ok,
        status: response.status,
        data: body,
    };
}

/**
 * Centralized HTTP Client
 */
export const httpClient = {
    get(endpoint, options = {}) {
        return request(endpoint, {
            method: 'GET',
            ...options,
        });
    },

    post(endpoint, data, options = {}) {
        return request(endpoint, {
            method: 'POST',
            body: JSON.stringify(data),
            ...options,
        });
    },

    put(endpoint, data, options = {}) {
        return request(endpoint, {
            method: 'PUT',
            body: JSON.stringify(data),
            ...options,
        });
    },

    patch(endpoint, data, options = {}) {
        return request(endpoint, {
            method: 'PATCH',
            body: JSON.stringify(data),
            ...options,
        });
    },

    delete(endpoint, options = {}) {
        return request(endpoint, {
            method: 'DELETE',
            ...options,
        });
    },
};