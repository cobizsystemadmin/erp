import { getApiUrl } from '@/configs/apiConfig.js';
import { httpClient } from '@/utils/httpClient.js';

export const authService = {
    
    async loginUser({identifier, password, loginType}) {

        try {
            const url = getApiUrl('AUTH', 'LOGIN');
            
            const response = await httpClient.post(url, { identifier, password, loginType }, { skipSessionExpiredEvent: true });
            
            if (!response.ok) {
                if (response.status === 401) {
                    throw new Error('Invalid credentials. Please check your username/email and password and try again.')
                }
                if (response.status === 429) {
                    throw new Error('Too many login attempts. Please try again later.')
                }
                if (response.status === 404) {
                    throw new Error('Login failed. Please try again.')
                }
                throw new Error('Login failed. Please try again.')
            }

            const data = response.data
            return data
        }
        catch (error) {
            throw  new Error('Login failed. Please contact support. Error details: ' + error.message)
        }
    },
    
    async getProfile() {
        try {
            return await httpClient.get(getApiUrl('AUTH', 'ME'), { skipSessionExpiredEvent: true });
        } catch (err) {
            return null;
        }
    }
};