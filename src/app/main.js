import { router } from '@/app/router.js';
import { authState } from '@/auth/authState.js';
import { authService } from '@/auth/authService.js';

async function boot() {
    try {
        authState.setLoading(); 
        const response = await authService.getProfile({ skipSessionExpiredEvent: true });
        const data = response.data;

        if (!data || !data.user) {
            authState.clear(); 
            return;
        }
        authState.setUser(data.user);

    } catch (error) {
        authState.clear(); 
    } finally {
        router.init();
    }
}

boot();